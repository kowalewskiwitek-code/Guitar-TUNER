// Prasówka — katalog podpowiedzi dla „Dodaj treści”.
// type "rss": url kanału. type "x": handle konta na X (bez @).
// kw: dodatkowe słowa, po których działa podpowiadanie (bez polskich znaków nie trzeba — normalizujemy).
window.CATALOG = [
  // ——— TVN24 ———
  { type: "rss", name: "TVN24 · Najnowsze", url: "https://tvn24.pl/najnowsze.xml", kw: "tvn tvn24 telewizja" },
  { type: "rss", name: "TVN24 · Najważniejsze", url: "https://tvn24.pl/najwazniejsze.xml", kw: "tvn tvn24" },
  { type: "rss", name: "TVN24 · Polska", url: "https://tvn24.pl/polska.xml", kw: "tvn tvn24 kraj" },
  { type: "rss", name: "TVN24 · Świat", url: "https://tvn24.pl/swiat.xml", kw: "tvn tvn24 swiat" },
  { type: "rss", name: "TVN24 · Kultura i styl", url: "https://tvn24.pl/kultura-i-styl.xml", kw: "tvn tvn24 kultura" },
  { type: "rss", name: "Konkret24 · fact-checking", url: "https://konkret24.tvn24.pl/najnowsze.xml", kw: "konkret tvn fakty" },
  // ——— Polsat News ———
  { type: "rss", name: "Polsat News · Wszystkie", url: "https://www.polsatnews.pl/rss/wszystkie.xml", kw: "polsat news" },
  { type: "rss", name: "Polsat News · Polska", url: "https://www.polsatnews.pl/rss/polska.xml", kw: "polsat news kraj" },
  { type: "rss", name: "Polsat News · Świat", url: "https://www.polsatnews.pl/rss/swiat.xml", kw: "polsat news swiat" },
  // ——— OKO.press, Batory, organizacje ———
  { type: "rss", name: "OKO.press", url: "https://oko.press/feed", kw: "oko okopress oko.press" },
  { type: "rss", name: "Fundacja Batorego", url: "https://www.batory.org.pl/feed/", kw: "batory fundacja batorego" },
  { type: "rss", name: "Fundacja Panoptykon", url: "https://panoptykon.org/rss.xml", kw: "panoptykon prywatnosc fundacja" },
  { type: "rss", name: "Archiwum Osiatyńskiego", url: "https://archiwumosiatynskiego.pl/feed/", kw: "osiatynski prawo praworzadnosc" },
  // ——— Gazeta.pl / Wyborcza ———
  { type: "rss", name: "Gazeta.pl · Wiadomości z kraju", url: "https://rss.gazeta.pl/pub/rss/wiadomosci_kraj.htm", kw: "gazeta gazeta.pl kraj" },
  { type: "rss", name: "Gazeta.pl · Wiadomości ze świata", url: "https://rss.gazeta.pl/pub/rss/wiadomosci_swiat.htm", kw: "gazeta gazeta.pl swiat" },
  { type: "rss", name: "Wyborcza.pl · Najnowsze", url: "https://rss.gazeta.pl/pub/rss/najnowsze_wyborcza.xml", kw: "wyborcza gazeta wyborcza gw" },
  { type: "rss", name: "Wyborcza.pl · Kultura", url: "https://rss.gazeta.pl/pub/rss/wyborcza_kultura.xml", kw: "wyborcza kultura gw" },
  // ——— Onet ———
  { type: "rss", name: "Onet · Wiadomości", url: "https://wiadomosci.onet.pl/.feed", kw: "onet wiadomosci" },
  { type: "rss", name: "Onet · Wiadomości z kraju", url: "https://wiadomosci.onet.pl/kraj/.feed", kw: "onet kraj" },
  { type: "rss", name: "Onet · Kultura", url: "https://kultura.onet.pl/.feed", kw: "onet kultura" },
  // ——— Tygodniki i publicystyka z tej linii ———
  { type: "rss", name: "Polityka", url: "https://www.polityka.pl/rss", kw: "polityka tygodnik" },
  { type: "rss", name: "Newsweek Polska", url: "https://www.newsweek.pl/rss.xml", kw: "newsweek tygodnik" },
  { type: "rss", name: "Krytyka Polityczna", url: "https://krytykapolityczna.pl/feed/", kw: "krytyka polityczna kp" },
  { type: "rss", name: "Kultura Liberalna", url: "https://kulturaliberalna.pl/feed/", kw: "kultura liberalna" },
  { type: "rss", name: "Liberté!", url: "https://liberte.pl/feed/", kw: "liberte" },
  { type: "rss", name: "TOK FM · Polska", url: "https://www.tokfm.pl/pub/rss/tokfmpl_polska.xml", kw: "tok fm radio tokfm" },
  { type: "rss", name: "Dwutygodnik (kultura)", url: "https://www.dwutygodnik.com/rss.xml", kw: "dwutygodnik kultura" },
  { type: "rss", name: "Notes from Poland (EN)", url: "https://notesfrompoland.com/feed/", kw: "notes from poland english" },

  // ——— Konta na X ———
  { type: "x", name: "TVN24", handle: "tvn24", kw: "tvn tvn24" },
  { type: "x", name: "TVN24 BiS", handle: "tvn24bis", kw: "tvn biznes" },
  { type: "x", name: "Konkret24", handle: "konkret24", kw: "konkret tvn fakty" },
  { type: "x", name: "Polsat News", handle: "PolsatNewsPL", kw: "polsat news" },
  { type: "x", name: "OKO.press", handle: "oko_press", kw: "oko okopress" },
  { type: "x", name: "Fundacja Batorego", handle: "BatoryFoundation", kw: "batory fundacja" },
  { type: "x", name: "Gazeta Wyborcza", handle: "gazeta_wyborcza", kw: "wyborcza gazeta gw" },
  { type: "x", name: "Onet Wiadomości", handle: "OnetWiadomosci", kw: "onet wiadomosci" },
  { type: "x", name: "Polityka", handle: "Polityka_pl", kw: "polityka tygodnik" },
  { type: "x", name: "Newsweek Polska", handle: "NewsweekPolska", kw: "newsweek" },
  { type: "x", name: "Krytyka Polityczna", handle: "krytykapolitycz", kw: "krytyka polityczna" },
  { type: "x", name: "Radio TOK FM", handle: "Radio_TOK_FM", kw: "tok fm radio" },
  { type: "x", name: "Fundacja Panoptykon", handle: "panoptykon", kw: "panoptykon" },
  { type: "x", name: "Notes from Poland", handle: "notesfrompoland", kw: "notes from poland" }
];

// Zestaw startowy po pierwszym uruchomieniu.
window.DEFAULT_SOURCES = [
  "https://tvn24.pl/najnowsze.xml",
  "https://www.polsatnews.pl/rss/wszystkie.xml",
  "https://oko.press/feed",
  "https://www.batory.org.pl/feed/",
  "https://rss.gazeta.pl/pub/rss/wiadomosci_kraj.htm",
  "https://rss.gazeta.pl/pub/rss/najnowsze_wyborcza.xml",
  "https://rss.gazeta.pl/pub/rss/wyborcza_kultura.xml",
  "https://wiadomosci.onet.pl/kraj/.feed",
  "@tvn24", "@oko_press", "@PolsatNewsPL", "@gazeta_wyborcza"
];
