// Tymczasowe: sprawdza adresy kanałów i szuka linków RSS na stronach.
const UA = { "user-agent": "Mozilla/5.0 (compatible; PrasowkaBot/1.0; RSS reader)", accept: "*/*" };
async function get(u) {
  try { const r = await fetch(u, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(20000) });
    const b = Buffer.from(await r.arrayBuffer()); const enc = (b.subarray(0,300).toString("latin1").match(/encoding=["']([\w-]+)/i)||[])[1] || "utf-8";
    let t; try { t = new TextDecoder(enc.toLowerCase()).decode(b); } catch { t = b.toString(); }
    return { s: r.status, ct: r.headers.get("content-type"), t, url: r.url }; } catch (e) { return { s: "ERR " + e.message, t: "" }; }
}
const pages = process.argv[2].split(",");
const cands = process.argv[3].split(",");
for (const p of pages) {
  const r = await get(p);
  const links = new Set();
  for (const m of r.t.matchAll(/<link[^>]+>/gi)) if (/rss|atom/i.test(m[0])) links.add((m[0].match(/href=["']([^"']+)/)||[])[1]);
  for (const m of r.t.matchAll(/href=["']([^"']*(?:rss|\.feed|\/feed)[^"']*)["']/gi)) links.add(m[1]);
  console.log(`PAGE ${p} [${r.s}] → ${[...links].slice(0, 25).join("  ")}`);
}
for (const c of cands) {
  const r = await get(c);
  const items = r.t.match(/<item[\s>][\s\S]*?<\/item>|<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  const t = items[0] ? (items[0].match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1] : "";
  console.log(`FEED ${c} [${r.s} ${r.ct}] items=${items.length} first=${(t||"").slice(0,80)}${items.length ? "" : " HEAD=" + r.t.slice(0, 400).replace(/\s+/g, " ")}`);
}
