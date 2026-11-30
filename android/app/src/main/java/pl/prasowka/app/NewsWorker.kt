package pl.prasowka.app

import android.content.Context
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import java.util.concurrent.TimeUnit

/** Co ok. 15 minut w tle: pobiera kanały, zapisuje newsy i powiadamia o nowych artykułach. */
class NewsWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result {
        News.refresh(applicationContext, notify = true)
        return Result.success()
    }

    companion object {
        fun schedule(ctx: Context) {
            val req = PeriodicWorkRequestBuilder<NewsWorker>(15, TimeUnit.MINUTES)
                .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
                .build()
            WorkManager.getInstance(ctx).enqueueUniquePeriodicWork("newsy", ExistingPeriodicWorkPolicy.KEEP, req)
        }
    }
}

object News {
    /** Pobiera włączone kanały (i te z powiadomieniami), łączy z pamięcią, opcjonalnie powiadamia o nowych. */
    suspend fun refresh(ctx: Context, notify: Boolean): Pair<Int, Int> {
        val store = Store(ctx)
        val urls = store.enabled + store.notify
        val sources = urls.mapNotNull { Catalog.byUrl(it) }
        val results = Feeds.fetchAll(sources)
        val fresh = mutableListOf<Item>()
        val newOnes = mutableListOf<Item>()
        var ok = 0
        for ((url, res) in results) {
            val items = res.getOrNull() ?: continue
            ok++
            fresh += items
            val known = store.seen(url)
            if (known != null && url in store.notify) {
                newOnes += items.filter { it.link !in known && (it.time == 0L || System.currentTimeMillis() - it.time < 12 * 3600_000L) }
            }
            store.setSeen(url, (known.orEmpty() + items.map { it.link }))
        }
        if (fresh.isNotEmpty()) {
            val freshSources = fresh.map { it.sourceUrl }.toSet()
            store.items = (fresh + store.items.filter { it.sourceUrl !in freshSources }).distinctBy { it.link }
            store.lastFetch = System.currentTimeMillis()
        }
        if (notify) Notifier.notifyNew(ctx, newOnes.distinctBy { it.link })
        return ok to sources.size
    }
}
