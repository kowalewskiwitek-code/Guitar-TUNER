package pl.prasowka.app

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit
import kotlinx.coroutines.withContext
import org.jsoup.Jsoup
import org.jsoup.nodes.Element
import org.jsoup.parser.Parser
import java.net.HttpURLConnection
import java.net.URL
import java.time.Instant
import java.time.OffsetDateTime
import java.time.ZonedDateTime
import java.time.format.DateTimeFormatter

data class Item(
    val title: String,
    val link: String,
    val time: Long,
    val desc: String,
    val sourceUrl: String,
    val sourceName: String,
)

object Net {
    const val UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36 Prasowka/0.1"

    /** Pobiera adres (z przekierowaniami, także http↔https) i zwraca bajty oraz końcowy adres. */
    fun get(url: String, timeoutMs: Int = 15000): Pair<ByteArray, String> {
        var current = url
        repeat(6) {
            val c = URL(current).openConnection() as HttpURLConnection
            c.instanceFollowRedirects = false
            c.connectTimeout = timeoutMs
            c.readTimeout = timeoutMs
            c.setRequestProperty("User-Agent", UA)
            c.setRequestProperty("Accept", "*/*")
            c.setRequestProperty("Accept-Language", "pl-PL,pl;q=0.9")
            try {
                val code = c.responseCode
                if (code in 300..399) {
                    val loc = c.getHeaderField("Location") ?: error("HTTP $code bez adresu")
                    current = URL(URL(current), loc).toString()
                    return@repeat
                }
                if (code !in 200..299) error("HTTP $code")
                return c.inputStream.use { it.readBytes() } to current
            } finally {
                c.disconnect()
            }
        }
        error("zbyt wiele przekierowań")
    }
}

object Feeds {
    private fun text(e: Element?, vararg names: String): String {
        if (e == null) return ""
        for (n in names) {
            val el = e.getElementsByTag(n).firstOrNull() ?: continue
            val t = el.text().trim()
            if (t.isNotEmpty()) return t
        }
        return ""
    }

    private fun parseDate(s: String): Long {
        val t = s.trim()
        if (t.isEmpty()) return 0
        return runCatching { ZonedDateTime.parse(t, DateTimeFormatter.RFC_1123_DATE_TIME).toInstant().toEpochMilli() }
            .recoverCatching { OffsetDateTime.parse(t).toInstant().toEpochMilli() }
            .recoverCatching { Instant.parse(t).toEpochMilli() }
            .getOrDefault(0L)
    }

    private fun plain(html: String): String =
        Jsoup.parse(html).text().replace(Regex("\\s+"), " ").trim()

    fun parse(bytes: ByteArray, src: Source): List<Item> {
        val doc = Jsoup.parse(bytes.inputStream(), null, src.url, Parser.xmlParser())
        val nodes = doc.getElementsByTag("item").ifEmpty { doc.getElementsByTag("entry") }
        return nodes.take(30).mapNotNull { n ->
            val title = plain(text(n, "title"))
            if (title.isEmpty()) return@mapNotNull null
            var link = ""
            for (l in n.getElementsByTag("link")) {
                val href = l.attr("href")
                if (href.isNotEmpty() && (l.attr("rel").isEmpty() || l.attr("rel") == "alternate")) { link = href; break }
                if (href.isEmpty() && l.text().isNotBlank()) { link = l.text().trim(); break }
            }
            if (link.isEmpty()) link = text(n, "guid", "id")
            val time = parseDate(text(n, "pubDate", "published", "updated", "dc:date"))
            val desc = plain(text(n, "description", "summary", "content:encoded", "content")).take(300)
            Item(title, link.trim(), time, desc, src.url, src.name)
        }
    }

    suspend fun fetch(src: Source): List<Item> = withContext(Dispatchers.IO) {
        parse(Net.get(src.url).first, src)
    }

    /** Pobiera kilka kanałów równolegle; zwraca mapę url → wynik (lista albo błąd). */
    suspend fun fetchAll(sources: List<Source>): Map<String, Result<List<Item>>> = coroutineScope {
        val sem = Semaphore(5)
        sources.map { s -> async { s.url to sem.withPermit { runCatching { fetch(s) } } } }.awaitAll().toMap()
    }
}
