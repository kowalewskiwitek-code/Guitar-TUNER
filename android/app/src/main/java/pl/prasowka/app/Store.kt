package pl.prasowka.app

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/** Ustawienia i pamięć aplikacji (SharedPreferences, JSON). */
class Store(ctx: Context) {
    private val p = ctx.getSharedPreferences("prasowka", Context.MODE_PRIVATE)

    var enabled: Set<String>
        get() = p.getStringSet("enabled", null) ?: Catalog.defaultOn
        set(v) = p.edit().putStringSet("enabled", v).apply()

    var notify: Set<String>
        get() = p.getStringSet("notify", null) ?: Catalog.defaultNotify
        set(v) = p.edit().putStringSet("notify", v).apply()

    var read: Set<String>
        get() = p.getStringSet("read", null) ?: emptySet()
        set(v) = p.edit().putStringSet("read", v.toList().takeLast(1500).toSet()).apply()

    var lastFetch: Long
        get() = p.getLong("lastFetch", 0)
        set(v) = p.edit().putLong("lastFetch", v).apply()

    /** Linki już znane dla danego kanału — do wykrywania nowych artykułów. null = kanał jeszcze nie sprawdzany. */
    fun seen(url: String): Set<String>? =
        p.getString("seen:$url", null)?.let { s -> JSONArray(s).let { a -> (0 until a.length()).map { a.getString(it) }.toSet() } }

    fun setSeen(url: String, links: Collection<String>) =
        p.edit().putString("seen:$url", JSONArray(links.toList().takeLast(200)).toString()).apply()

    var items: List<Item>
        get() {
            val s = p.getString("items", null) ?: return emptyList()
            val a = JSONArray(s)
            return (0 until a.length()).map { i ->
                val o = a.getJSONObject(i)
                Item(o.getString("t"), o.getString("l"), o.getLong("d"), o.optString("x"), o.getString("su"), o.getString("sn"))
            }
        }
        set(v) {
            val a = JSONArray()
            v.take(500).forEach { a.put(JSONObject().put("t", it.title).put("l", it.link).put("d", it.time).put("x", it.desc).put("su", it.sourceUrl).put("sn", it.sourceName)) }
            p.edit().putString("items", a.toString()).apply()
        }
}
