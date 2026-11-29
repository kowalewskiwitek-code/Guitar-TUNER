// Tymczasowe: porównuje publiczne serwisy pośredniczące (CORS) na prawdziwych artykułach.
const ORIGIN = "https://kowalewskiwitek-code.github.io";
const P = {
  "allorigins-raw": u => "https://api.allorigins.win/raw?url=" + encodeURIComponent(u),
  "allorigins-get": u => "https://api.allorigins.win/get?url=" + encodeURIComponent(u),
  "codetabs": u => "https://api.codetabs.com/v1/proxy/?quest=" + encodeURIComponent(u),
  "cors.lol": u => "https://api.cors.lol/?url=" + encodeURIComponent(u),
  "everyorigin": u => "https://everyorigin.jcubic.workers.dev/get?url=" + encodeURIComponent(u),
  "corsproxy.org": u => "https://corsproxy.org/?" + encodeURIComponent(u),
  "corsfix": u => "https://proxy.corsfix.com/?" + u,
  "whateverorigin": u => "https://whateverorigin.org/get?url=" + encodeURIComponent(u),
  "jina": u => "https://r.jina.ai/" + u,
  "thingproxy": u => "https://thingproxy.freeboard.io/fetch/" + u,
  "cors.eu.org": u => "https://cors.eu.org/" + u,
  "htmldriven": u => "https://cors-proxy.htmldriven.com/?url=" + encodeURIComponent(u),
};
const feeds = (await (await fetch("https://raw.githubusercontent.com/kowalewskiwitek-code/Guitar-TUNER/newsy-data/feeds.json")).json()).feeds;
const pick = ["https://tvn24.pl/najnowsze.xml", "https://oko.press/feed", "https://www.polsatnews.pl/rss/wszystkie.xml", "https://wiadomosci.onet.pl/kraj.feed", "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml"];
const links = pick.map(f => feeds[f]?.items?.[1]?.link).filter(Boolean);
links.push("https://oko.press/feed");
for (const [name, fn] of Object.entries(P)) {
  const res = [];
  for (const l of links) {
    const t0 = Date.now();
    try {
      const r = await fetch(fn(l), { headers: { origin: ORIGIN, "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari/604.1" }, signal: AbortSignal.timeout(12000) });
      const t = await r.text(); const ac = r.headers.get("access-control-allow-origin");
      res.push(`${r.status}/${Math.round(t.length/1024)}k/${Date.now()-t0}ms/${ac ? "cors" : "NOCORS"}${t.length < 200 ? " " + JSON.stringify(t.slice(0, 80)) : ""}`);
    } catch (e) { res.push(`ERR ${e.name}/${Date.now()-t0}ms`); }
  }
  console.log(`PROXY ${name}: ${res.join(" | ")}`);
}
