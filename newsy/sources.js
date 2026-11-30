// Prasówka — katalog podpowiedzi dla „Dodaj treści”.
// OUTLETS: redakcje/organizacje — strona WWW i konto na X (do linków przy podpowiedziach).
// CATALOG: type "rss" (url kanału), "x" (handle bez @), "www" (strona do szybkiego otwierania).
// o: id redakcji z OUTLETS. kw: dodatkowe słowa do podpowiadania.
// Ten plik czyta też skrypt GitHub Actions (.github/scripts/newsy-fetch.mjs), który co 20 min pobiera kanały RSS.
(function (g) {
const OUTLETS = {
  tvn24:    { name: "TVN24", www: "https://tvn24.pl", x: "tvn24", kw: "tvn tvn24 telewizja" },
  konkret:  { name: "Konkret24", www: "https://konkret24.tvn24.pl", x: "konkret24", kw: "konkret tvn fakty fact-checking" },
  polsat:   { name: "Polsat News", www: "https://www.polsatnews.pl", x: "PolsatNewsPL", kw: "polsat news" },
  oko:      { name: "OKO.press", www: "https://oko.press", x: "oko_press", kw: "oko okopress oko.press" },
  batory:   { name: "Fundacja Batorego", www: "https://www.batory.org.pl", x: "BatoryFoundation", kw: "batory fundacja batorego" },
  panopt:   { name: "Fundacja Panoptykon", www: "https://panoptykon.org", x: "panoptykon", kw: "panoptykon prywatnosc fundacja" },
  gazeta:   { name: "Gazeta.pl", www: "https://wiadomosci.gazeta.pl", kw: "gazeta gazeta.pl" },
  wyborcza: { name: "Wyborcza.pl", www: "https://wyborcza.pl", x: "gazeta_wyborcza", kw: "wyborcza gazeta wyborcza gw" },
  onet:     { name: "Onet", www: "https://wiadomosci.onet.pl", x: "OnetWiadomosci", kw: "onet wiadomosci" },
  polityka: { name: "Polityka", www: "https://www.polityka.pl", x: "Polityka_pl", kw: "polityka tygodnik" },
  newsweek: { name: "Newsweek Polska", www: "https://www.newsweek.pl", x: "NewsweekPolska", kw: "newsweek tygodnik" },
  kp:       { name: "Krytyka Polityczna", www: "https://krytykapolityczna.pl", x: "krytykapolitycz", kw: "krytyka polityczna kp" },
  kl:       { name: "Kultura Liberalna", www: "https://kulturaliberalna.pl", kw: "kultura liberalna" },
  liberte:  { name: "Liberté!", www: "https://liberte.pl", kw: "liberte" },
  tokfm:    { name: "TOK FM", www: "https://www.tokfm.pl", x: "Radio_TOK_FM", kw: "tok fm radio tokfm" },
  dwut:     { name: "Dwutygodnik", www: "https://www.dwutygodnik.com", kw: "dwutygodnik kultura" },
  notes:    { name: "Notes from Poland", www: "https://notesfrompoland.com", x: "notesfrompoland", kw: "notes from poland english" },
  tvn24bis: { name: "TVN24 BiS", www: "https://tvn24.pl/biznes", x: "tvn24bis", kw: "tvn biznes" },
  pism:     { name: "Pismo", www: "https://magazynpismo.pl", kw: "pismo magazyn reportaz" },
  frontstory: { name: "FRONTSTORY.PL", www: "https://frontstory.pl", kw: "frontstory sledztwa" },
  tp:       { name: "Tygodnik Powszechny", www: "https://www.tygodnikpowszechny.pl", kw: "tygodnik powszechny" }
};

const CATALOG = [
  { type: "rss", o: "tvn24", name: "TVN24 · Najnowsze", url: "https://tvn24.pl/najnowsze.xml" },
  { type: "rss", o: "tvn24", name: "TVN24 · Świat", url: "https://tvn24.pl/swiat.xml" },
  { type: "rss", o: "konkret", name: "Konkret24 · fact-checking", url: "https://konkret24.tvn24.pl/najnowsze.xml" },
  { type: "rss", o: "polsat", name: "Polsat News · Wszystkie", url: "https://www.polsatnews.pl/rss/wszystkie.xml" },
  { type: "rss", o: "polsat", name: "Polsat News · Polska", url: "https://www.polsatnews.pl/rss/polska.xml", kw: "kraj" },
  { type: "rss", o: "polsat", name: "Polsat News · Świat", url: "https://www.polsatnews.pl/rss/swiat.xml" },
  { type: "rss", o: "oko", name: "OKO.press", url: "https://oko.press/feed" },
  { type: "rss", o: "batory", name: "Fundacja Batorego", url: "https://www.batory.org.pl/feed/" },
  { type: "rss", o: "panopt", name: "Fundacja Panoptykon", url: "https://panoptykon.org/rss.xml" },
  { type: "rss", o: "gazeta", name: "Gazeta.pl · Wiadomości", url: "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml", kw: "kraj swiat" },
  { type: "rss", o: "wyborcza", name: "Wyborcza.pl · Najnowsze", url: "https://rss.gazeta.pl/pub/rss/najnowsze_wyborcza.xml" },
  { type: "rss", o: "wyborcza", name: "Wyborcza.pl · Kultura", url: "https://wyborcza.pl/pub/rss/gazetawyborcza_kultura.xml", kw: "kultura" },
  { type: "rss", o: "onet", name: "Onet · Wiadomości", url: "https://wiadomosci.onet.pl/.feed" },
  { type: "rss", o: "onet", name: "Onet · Wiadomości z kraju", url: "https://wiadomosci.onet.pl/kraj.feed", kw: "kraj" },
  { type: "rss", o: "onet", name: "Onet · Kultura", url: "https://kultura.onet.pl/.feed", kw: "kultura" },
  { type: "rss", o: "polityka", name: "Polityka", url: "https://www.polityka.pl/rss/articles.xml?list=517" },
  { type: "rss", o: "polityka", name: "Polityka · Kultura", url: "https://www.polityka.pl/rss/articles.xml?list=72", kw: "kultura" },
  { type: "rss", o: "newsweek", name: "Newsweek Polska", url: "https://www.newsweek.pl/rss.xml" },
  { type: "rss", o: "kp", name: "Krytyka Polityczna", url: "https://krytykapolityczna.pl/feed/" },
  { type: "rss", o: "kl", name: "Kultura Liberalna", url: "https://kulturaliberalna.pl/feed/" },
  { type: "rss", o: "liberte", name: "Liberté!", url: "https://liberte.pl/feed/" },
  { type: "rss", o: "notes", name: "Notes from Poland (EN)", url: "https://notesfrompoland.com/feed/" }
];

// Konta X i strony WWW z OUTLETS trafiają do katalogu automatycznie.
for (const [id, o] of Object.entries(OUTLETS)) {
  if (o.x) CATALOG.push({ type: "x", o: id, name: o.name, handle: o.x });
  CATALOG.push({ type: "www", o: id, name: o.name, url: o.www });
}
for (const c of CATALOG) { const o = OUTLETS[c.o]; if (o) c.kw = [o.kw, c.kw].filter(Boolean).join(" "); }

// Stare adresy (zapisane już w telefonach) → nowe; null = kanał usunięty, bo nie działa.
g.MOVED_FEEDS = {
  "https://rss.gazeta.pl/pub/rss/wiadomosci_kraj.htm": "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml",
  "https://rss.gazeta.pl/pub/rss/wiadomosci_swiat.htm": "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml",
  "https://rss.gazeta.pl/pub/rss/wyborcza_kultura.xml": "https://wyborcza.pl/pub/rss/gazetawyborcza_kultura.xml",
  "https://wiadomosci.onet.pl/kraj/.feed": "https://wiadomosci.onet.pl/kraj.feed",
  "https://www.polityka.pl/rss": "https://www.polityka.pl/rss/articles.xml?list=517",
  "https://tvn24.pl/najwazniejsze.xml": "https://tvn24.pl/najnowsze.xml",
  "https://tvn24.pl/polska.xml": "https://tvn24.pl/najnowsze.xml",
  "https://tvn24.pl/kultura-i-styl.xml": null,
  "https://archiwumosiatynskiego.pl/feed/": null,
  "https://www.tokfm.pl/pub/rss/tokfmpl_polska.xml": null,
  "https://www.dwutygodnik.com/rss.xml": null
};
// Źródła, z których każdy nowy artykuł wysyła powiadomienie push przez aplikację ntfy (zob. .github/scripts/newsy-push.mjs).
g.PUSH_SOURCES = [
  "https://oko.press/feed",
  "https://www.batory.org.pl/feed/",
  "https://wiadomosci.onet.pl/kraj.feed",
  "https://www.polsatnews.pl/rss/wszystkie.xml",
  "https://tvn24.pl/najnowsze.xml",
  "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml",
  "https://rss.gazeta.pl/pub/rss/najnowsze_wyborcza.xml",
  "https://wyborcza.pl/pub/rss/gazetawyborcza_kultura.xml"
];
g.OUTLETS = OUTLETS;
g.CATALOG = CATALOG;
// Zestaw startowy po pierwszym uruchomieniu.
g.DEFAULT_SOURCES = [
  "https://tvn24.pl/najnowsze.xml",
  "https://www.polsatnews.pl/rss/wszystkie.xml",
  "https://oko.press/feed",
  "https://www.batory.org.pl/feed/",
  "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml",
  "https://rss.gazeta.pl/pub/rss/najnowsze_wyborcza.xml",
  "https://wyborcza.pl/pub/rss/gazetawyborcza_kultura.xml",
  "https://wiadomosci.onet.pl/kraj.feed",
  "@tvn24", "@oko_press", "@PolsatNewsPL", "@gazeta_wyborcza"
];
})(typeof window !== "undefined" ? window : globalThis);
