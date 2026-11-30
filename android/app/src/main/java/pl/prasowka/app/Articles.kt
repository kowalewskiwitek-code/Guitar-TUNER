package pl.prasowka.app

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import net.dankito.readability4j.extended.Readability4JExtended
import org.jsoup.Jsoup
import org.jsoup.safety.Safelist
import java.io.File
import java.nio.charset.Charset
import java.security.MessageDigest

/** Gotowy artykuł do czytnika: oczyszczony HTML (bez skryptów i reklam) i tekst do czytania na głos. */
data class Article(val html: String, val speak: String, val length: Int)

object Articles {
    private val CLUTTER = Regex("(^|[\\s_-])(ad|ads|adv|advert|advertisement|reklama|reklamy|banner|baner|promo|sponsor|sponsored|cookie|cookies|consent|rodo|gdpr|newsletter|related|recommended|polecane|popular|share|social|outbrain|taboola|dfp|gpt)([\\s_-]|\\d|$)", RegexOption.IGNORE_CASE)

    private fun cacheFile(ctx: Context, link: String): File {
        val h = MessageDigest.getInstance("SHA-1").digest(link.toByteArray()).joinToString("") { "%02x".format(it) }
        return File(File(ctx.cacheDir, "articles").apply { mkdirs() }, "$h.html")
    }

    fun cached(ctx: Context, link: String): Article? {
        val f = cacheFile(ctx, link)
        if (!f.exists()) return null
        val raw = f.readText()
        val sep = raw.indexOf("\n<!--SPEAK-->\n")
        return if (sep < 0) null else Article(raw.substring(0, sep), raw.substring(sep + 14), raw.length)
    }

    private fun decode(bytes: ByteArray): String {
        val head = String(bytes, 0, minOf(bytes.size, 2048), Charsets.ISO_8859_1)
        val cs = Regex("charset=[\"']?([\\w-]+)", RegexOption.IGNORE_CASE).find(head)?.groupValues?.get(1)
        return runCatching { String(bytes, Charset.forName(cs ?: "UTF-8")) }.getOrElse { String(bytes, Charsets.UTF_8) }
    }

    suspend fun load(ctx: Context, link: String): Article = withContext(Dispatchers.IO) {
        cached(ctx, link)?.let { return@withContext it }
        val (bytes, finalUrl) = Net.get(link, 20000)
        val doc = Jsoup.parse(decode(bytes), finalUrl)
        doc.select("script, style, iframe, noscript, form, aside, nav, footer").remove()
        doc.select("[class], [id], [role]").forEach { el ->
            if (el.tagName() in setOf("body", "html", "article", "main")) return@forEach
            val sig = "${el.className()} ${el.id()} ${el.attr("role")}"
            if (CLUTTER.containsMatchIn(sig) || el.attr("role") in setOf("complementary", "banner", "dialog")) el.remove()
        }
        val art = Readability4JExtended(finalUrl, doc.outerHtml()).parse()
        val text = (art.textContent ?: "").replace(Regex("\\s+"), " ").trim()
        if (text.length < 300) error("za mało treści — artykuł płatny albo strona blokuje pobieranie")
        // Tylko bezpieczne znaczniki (bez skryptów i atrybutów zdarzeń), linki i obrazki jako adresy bezwzględne.
        val safe = Safelist.basicWithImages().addTags("h2", "h3", "h4", "figure", "figcaption").preserveRelativeLinks(false)
        val clean = Jsoup.clean(art.content ?: "", finalUrl, safe)
        val body = Jsoup.parseBodyFragment(clean, finalUrl)
        val speak = body.select("p, h2, h3, li, blockquote").joinToString("\n") { it.text() }.ifBlank { text }
        val a = Article(clean, speak, text.length)
        runCatching { cacheFile(ctx, link).writeText(a.html + "\n<!--SPEAK-->\n" + a.speak) }
        a
    }

    fun page(item: Item, a: Article?, note: String?): String {
        val esc = { s: String -> s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;") }
        val head = """<div class="meta">${esc(item.sourceName)}</div><h1>${esc(item.title)}</h1>"""
        val body = when {
            a != null -> a.html + (if (a.length < 1500) """<p class="note">To może być tylko początek artykułu (np. treść płatna). Całość: „Oryginał”.</p>""" else "")
            else -> (if (item.desc.isNotBlank()) "<p>${esc(item.desc)}</p>" else "") + """<p class="note">${esc(note ?: "")}</p>"""
        }
        return """<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
body{margin:0;padding:16px 18px 48px;background:#F7F3EA;color:#1c1b19;font:19px/1.6 Georgia,'Noto Serif',serif;overflow-wrap:anywhere}
@media (prefers-color-scheme:dark){body{background:#141311;color:#ece7dd}.meta,.note,figcaption{color:#a39c8f!important}}
.meta{font:700 12px/1.4 sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#B3261E}
h1{font-size:27px;line-height:1.2;margin:6px 0 16px}
h2,h3,h4{font-family:sans-serif;line-height:1.3}
img{max-width:100%;height:auto;border-radius:8px}
figure{margin:1em 0}figcaption{font:13px sans-serif;color:#6d675d}
a{color:#B3261E}
blockquote{margin:1em 0;padding-left:14px;border-left:3px solid #B3261E}
.note{font:14px/1.45 sans-serif;color:#6d675d;background:rgba(0,0,0,.05);border-radius:12px;padding:12px 14px}
</style></head><body>$head$body</body></html>"""
    }
}
