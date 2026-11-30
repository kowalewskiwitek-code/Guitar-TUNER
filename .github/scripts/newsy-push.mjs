// Wysyła powiadomienia push o nowych artykułach przez ntfy.sh (aplikacja ntfy na iPhonie).
// Kanał (topic) jest w sekrecie repozytorium NTFY_TOPIC — działa jak hasło, więc nie trzymamy go w kodzie.
// Użycie: NTFY_TOPIC=... node .github/scripts/newsy-push.mjs <push.json>
import { readFileSync, existsSync } from "node:fs";

const topic = (process.env.NTFY_TOPIC || "").trim();
const file = process.argv[2];
if (!topic) { console.log("Brak sekretu NTFY_TOPIC — powiadomienia wyłączone."); process.exit(0); }
if (!file || !existsSync(file)) { console.log("Brak listy nowych artykułów."); process.exit(0); }
const items = JSON.parse(readFileSync(file, "utf8")).sort((a, b) => (a.t || 0) - (b.t || 0));
if (!items.length) { console.log("Brak nowych artykułów."); process.exit(0); }

const APP = "https://kowalewskiwitek-code.github.io/Guitar-TUNER/newsy/";
const MAX = 6; // więcej naraz → jedno zbiorcze powiadomienie zamiast serii
const messages = items.length <= MAX
  ? items.map(i => ({ title: i.source, message: i.title, click: /^https?:/.test(i.link) ? i.link : APP, tags: ["newspaper"] }))
  : [{ title: `Prasówka: ${items.length} nowych artykułów`, message: items.map(i => `• ${i.source}: ${i.title}`).join("\n").slice(0, 3500), click: APP, tags: ["newspaper"] }];

let sent = 0;
for (const m of messages) {
  try {
    const r = await fetch("https://ntfy.sh/", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ topic, ...m }), signal: AbortSignal.timeout(15000) });
    if (r.ok) sent++; else console.log(`ntfy odpowiedział HTTP ${r.status}`);
  } catch (e) { console.log(`ntfy: ${e.message}`); }
}
console.log(`Wysłano ${sent}/${messages.length} powiadomień (${items.length} nowych artykułów).`);
