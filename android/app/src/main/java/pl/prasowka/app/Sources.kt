package pl.prasowka.app

/** Kanał RSS z katalogu (ten sam zestaw co w wersji WWW: newsy/sources.js). */
data class Source(val url: String, val name: String, val short: String)

object Catalog {
    val all = listOf(
        Source("https://tvn24.pl/najnowsze.xml", "TVN24 · Najnowsze", "TVN24"),
        Source("https://tvn24.pl/swiat.xml", "TVN24 · Świat", "TVN24"),
        Source("https://konkret24.tvn24.pl/najnowsze.xml", "Konkret24", "Konkret24"),
        Source("https://www.polsatnews.pl/rss/wszystkie.xml", "Polsat News · Wszystkie", "Polsat News"),
        Source("https://www.polsatnews.pl/rss/polska.xml", "Polsat News · Polska", "Polsat News"),
        Source("https://www.polsatnews.pl/rss/swiat.xml", "Polsat News · Świat", "Polsat News"),
        Source("https://oko.press/feed", "OKO.press", "OKO.press"),
        Source("https://www.batory.org.pl/feed/", "Fundacja Batorego", "Fundacja Batorego"),
        Source("https://panoptykon.org/rss.xml", "Fundacja Panoptykon", "Panoptykon"),
        Source("https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml", "Gazeta.pl · Wiadomości", "Gazeta.pl"),
        Source("https://rss.gazeta.pl/pub/rss/najnowsze_wyborcza.xml", "Wyborcza.pl · Najnowsze", "Wyborcza.pl"),
        Source("https://wyborcza.pl/pub/rss/gazetawyborcza_kultura.xml", "Wyborcza.pl · Kultura", "Wyborcza Kultura"),
        Source("https://wiadomosci.onet.pl/.feed", "Onet · Wiadomości", "Onet"),
        Source("https://wiadomosci.onet.pl/kraj.feed", "Onet · Wiadomości z kraju", "Onet"),
        Source("https://kultura.onet.pl/.feed", "Onet · Kultura", "Onet Kultura"),
        Source("https://www.polityka.pl/rss/articles.xml?list=517", "Polityka", "Polityka"),
        Source("https://www.polityka.pl/rss/articles.xml?list=72", "Polityka · Kultura", "Polityka"),
        Source("https://www.newsweek.pl/rss.xml", "Newsweek Polska", "Newsweek"),
        Source("https://krytykapolityczna.pl/feed/", "Krytyka Polityczna", "Krytyka Polityczna"),
        Source("https://kulturaliberalna.pl/feed/", "Kultura Liberalna", "Kultura Liberalna"),
        Source("https://liberte.pl/feed/", "Liberté!", "Liberté!"),
        Source("https://notesfrompoland.com/feed/", "Notes from Poland (EN)", "Notes from Poland"),
    )

    /** Włączone na start. */
    val defaultOn = setOf(
        "https://tvn24.pl/najnowsze.xml",
        "https://www.polsatnews.pl/rss/wszystkie.xml",
        "https://oko.press/feed",
        "https://www.batory.org.pl/feed/",
        "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml",
        "https://rss.gazeta.pl/pub/rss/najnowsze_wyborcza.xml",
        "https://wyborcza.pl/pub/rss/gazetawyborcza_kultura.xml",
        "https://wiadomosci.onet.pl/kraj.feed",
    )

    /** Powiadomienia o nowych artykułach na start (jak PUSH_SOURCES w wersji WWW). */
    val defaultNotify = defaultOn

    fun byUrl(url: String) = all.firstOrNull { it.url == url }
}
