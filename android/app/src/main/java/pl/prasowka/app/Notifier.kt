package pl.prasowka.app

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat

object Notifier {
    const val CHANNEL = "nowe-artykuly"
    const val EXTRA_LINK = "link"
    const val EXTRA_TITLE = "title"
    const val EXTRA_SOURCE = "source"
    private const val MAX_SINGLE = 8

    fun ensureChannel(ctx: Context) {
        if (Build.VERSION.SDK_INT >= 26) {
            val ch = NotificationChannel(CHANNEL, "Nowe artykuły", NotificationManager.IMPORTANCE_DEFAULT)
            ch.description = "Powiadomienia o nowych artykułach z wybranych źródeł"
            ctx.getSystemService(NotificationManager::class.java).createNotificationChannel(ch)
        }
    }

    private fun allowed(ctx: Context) = Build.VERSION.SDK_INT < 33 ||
        ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED

    private fun openIntent(ctx: Context, item: Item?, code: Int): PendingIntent {
        val i = Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP)
        if (item != null) i.putExtra(EXTRA_LINK, item.link).putExtra(EXTRA_TITLE, item.title).putExtra(EXTRA_SOURCE, item.sourceName)
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }

    fun notifyNew(ctx: Context, items: List<Item>) {
        if (items.isEmpty() || !allowed(ctx)) return
        ensureChannel(ctx)
        val nm = NotificationManagerCompat.from(ctx)
        try {
            if (items.size <= MAX_SINGLE) {
                items.sortedBy { it.time }.forEach { it ->
                    val code = it.link.hashCode()
                    val text = if (it.desc.isNotBlank() && it.desc != it.title) "${it.title}\n\n${it.desc}" else it.title
                    val n = NotificationCompat.Builder(ctx, CHANNEL)
                        .setSmallIcon(R.drawable.ic_stat_news)
                        .setContentTitle(it.sourceName)
                        .setContentText(it.title)
                        .setStyle(NotificationCompat.BigTextStyle().bigText(text))
                        .setContentIntent(openIntent(ctx, it, code))
                        .setAutoCancel(true)
                        .setGroup("prasowka")
                        .build()
                    nm.notify(code, n)
                }
            } else {
                val lines = items.take(20).joinToString("\n") { "• ${it.sourceName}: ${it.title}" }
                val n = NotificationCompat.Builder(ctx, CHANNEL)
                    .setSmallIcon(R.drawable.ic_stat_news)
                    .setContentTitle("Prasówka: ${items.size} nowych artykułów")
                    .setContentText(items.first().title)
                    .setStyle(NotificationCompat.BigTextStyle().bigText(lines))
                    .setContentIntent(openIntent(ctx, null, 1))
                    .setAutoCancel(true)
                    .build()
                nm.notify(1, n)
            }
        } catch (_: SecurityException) { }
    }
}
