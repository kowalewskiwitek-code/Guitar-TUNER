package pl.prasowka.app

import android.Manifest
import android.annotation.SuppressLint
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.text.format.DateUtils
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import kotlinx.coroutines.launch
import java.util.Locale

private val Accent = Color(0xFFB3261E)
private val Paper = Color(0xFFF7F3EA)
private val Dim = Color(0xFF6D675D)

sealed interface Screen {
    data object List : Screen
    data object Sources : Screen
    data class Reader(val item: Item) : Screen
}

class MainActivity : ComponentActivity() {
    private var screen by mutableStateOf<Screen>(Screen.List)
    private var tts: TextToSpeech? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Notifier.ensureChannel(this)
        NewsWorker.schedule(this)
        if (Build.VERSION.SDK_INT >= 33) {
            registerForActivityResult(ActivityResultContracts.RequestPermission()) { }.launch(Manifest.permission.POST_NOTIFICATIONS)
        }
        handleIntent(intent)
        setContent {
            MaterialTheme(colorScheme = lightColorScheme(primary = Accent, background = Paper, surface = Paper)) {
                Surface(Modifier.fillMaxSize(), color = Paper) { App() }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleIntent(intent)
    }

    /** Stuknięte powiadomienie → artykuł od razu w czytniku. */
    private fun handleIntent(i: Intent?) {
        val link = i?.getStringExtra(Notifier.EXTRA_LINK) ?: return
        val item = Item(i.getStringExtra(Notifier.EXTRA_TITLE) ?: "", link, 0, "", "", i.getStringExtra(Notifier.EXTRA_SOURCE) ?: "")
        markRead(link)
        screen = Screen.Reader(item)
        i.removeExtra(Notifier.EXTRA_LINK)
    }

    private fun markRead(link: String) { val s = Store(this); s.read = s.read + link }

    private fun openExternal(url: String) =
        runCatching { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }

    private fun speak(text: String) {
        val t = tts
        if (t == null) {
            tts = TextToSpeech(this) { st ->
                if (st == TextToSpeech.SUCCESS) { tts?.language = Locale("pl", "PL"); speak(text) }
            }
            return
        }
        if (t.isSpeaking) { t.stop(); return }
        text.split("\n").filter { it.isNotBlank() }.forEachIndexed { i, part ->
            t.speak(part, if (i == 0) TextToSpeech.QUEUE_FLUSH else TextToSpeech.QUEUE_ADD, null, "p$i")
        }
    }

    override fun onDestroy() { tts?.shutdown(); super.onDestroy() }

    @Composable
    private fun App() {
        when (val s = screen) {
            Screen.List -> NewsList()
            Screen.Sources -> SourcesScreen()
            is Screen.Reader -> ReaderScreen(s.item)
        }
    }

    @OptIn(ExperimentalMaterial3Api::class)
    @Composable
    private fun NewsList() {
        val store = remember { Store(this) }
        var items by remember { mutableStateOf(store.items) }
        var read by remember { mutableStateOf(store.read) }
        var status by remember { mutableStateOf("") }
        var loading by remember { mutableStateOf(false) }
        var filter by remember { mutableStateOf<String?>(null) }
        val scope = rememberCoroutineScope()

        fun refresh() {
            if (loading) return
            loading = true; status = "Pobieram…"
            scope.launch {
                val (ok, all) = runCatching { News.refresh(this@MainActivity, notify = false) }.getOrDefault(0 to 0)
                items = store.items; loading = false
                status = "Zaktualizowano · $ok/$all źródeł"
            }
        }
        LaunchedEffect(Unit) {
            if (System.currentTimeMillis() - store.lastFetch > 5 * 60_000) refresh()
            else status = "Ostatnia aktualizacja " + DateUtils.getRelativeTimeSpanString(store.lastFetch)
        }

        val enabled = store.enabled
        val visible = items.filter { it.sourceUrl in enabled && (filter == null || it.sourceUrl == filter) }
            .distinctBy { it.title.lowercase() }.sortedByDescending { it.time }
        val srcWithItems = Catalog.all.filter { s -> s.url in enabled && items.any { it.sourceUrl == s.url } }

        Scaffold(
            containerColor = Paper,
            topBar = {
                TopAppBar(
                    title = { Text("Prasówka", fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 28.sp) },
                    actions = {
                        IconButton(onClick = { refresh() }) { Icon(Icons.Default.Refresh, "Odśwież") }
                        IconButton(onClick = { screen = Screen.Sources }) { Icon(Icons.Default.Settings, "Źródła") }
                    },
                    colors = TopAppBarDefaults.topAppBarColors(containerColor = Paper),
                )
            },
        ) { pad ->
            LazyColumn(Modifier.padding(pad).fillMaxSize(), contentPadding = PaddingValues(horizontal = 16.dp, vertical = 4.dp)) {
                item {
                    Text(status, color = Dim, fontSize = 12.sp)
                    if (loading) LinearProgressIndicator(Modifier.fillMaxWidth().padding(vertical = 6.dp), color = Accent)
                    LazyRow(Modifier.padding(vertical = 8.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        item { FilterChip(filter == null, { filter = null }, { Text("Wszystko") }) }
                        items(srcWithItems) { s -> FilterChip(filter == s.url, { filter = s.url }, { Text(s.short) }) }
                    }
                }
                if (visible.isEmpty()) item {
                    Text(if (loading) "Pobieram newsy…" else "Brak newsów. Stuknij ⟳ u góry.", color = Dim, modifier = Modifier.padding(32.dp))
                }
                items(visible, key = { it.link }) { it ->
                    val isRead = it.link in read
                    Column(
                        Modifier.fillMaxWidth().clickable {
                            markRead(it.link); read = store.read
                            screen = Screen.Reader(it)
                        }.padding(vertical = 12.dp)
                    ) {
                        Row {
                            Text(it.sourceName.uppercase(), color = Accent, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            if (it.time > 0) Text("  " + DateUtils.getRelativeTimeSpanString(it.time), color = Dim, fontSize = 11.sp)
                        }
                        Text(
                            it.title, fontFamily = FontFamily.Serif, fontSize = 19.sp, lineHeight = 24.sp,
                            fontWeight = if (isRead) FontWeight.Normal else FontWeight.SemiBold,
                            color = if (isRead) Dim else Color.Unspecified, modifier = Modifier.padding(top = 3.dp),
                        )
                        if (it.desc.isNotBlank()) Text(it.desc, color = Dim, fontSize = 14.sp, maxLines = 2, overflow = TextOverflow.Ellipsis, modifier = Modifier.padding(top = 4.dp))
                    }
                    HorizontalDivider(color = Color(0xFFE4DDCF))
                }
            }
        }
    }

    @OptIn(ExperimentalMaterial3Api::class)
    @SuppressLint("SetJavaScriptEnabled")
    @Composable
    private fun ReaderScreen(item: Item) {
        BackHandler { tts?.stop(); screen = Screen.List }
        var html by remember(item.link) { mutableStateOf(Articles.page(item, null, "Wczytuję artykuł bez reklam…")) }
        var speakText by remember(item.link) { mutableStateOf("") }
        LaunchedEffect(item.link) {
            try {
                val a = Articles.load(this@MainActivity, item.link)
                html = Articles.page(item, a, null); speakText = item.title + "\n" + a.speak
            } catch (e: Exception) {
                html = Articles.page(item, null, "Nie udało się pobrać czystej wersji artykułu (${e.message ?: "błąd"}). Stuknij „Oryginał”.")
                speakText = item.title + "\n" + item.desc
            }
        }
        Scaffold(
            containerColor = Paper,
            topBar = {
                TopAppBar(
                    title = { Text(item.sourceName, maxLines = 1, overflow = TextOverflow.Ellipsis, fontSize = 16.sp) },
                    navigationIcon = { IconButton(onClick = { tts?.stop(); screen = Screen.List }) { Icon(Icons.Default.ArrowBack, "Wróć") } },
                    actions = {
                        TextButton(onClick = { if (speakText.isNotBlank()) speak(speakText) }) { Text("🔊") }
                        TextButton(onClick = { openExternal(item.link) }) { Text("Oryginał") }
                    },
                    colors = TopAppBarDefaults.topAppBarColors(containerColor = Paper),
                )
            },
        ) { pad ->
            AndroidView(
                modifier = Modifier.padding(pad).fillMaxSize().background(Paper),
                factory = { ctx ->
                    WebView(ctx).apply {
                        settings.javaScriptEnabled = false
                        setBackgroundColor(android.graphics.Color.parseColor("#F7F3EA"))
                        webViewClient = object : WebViewClient() {
                            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                                openExternal(request.url.toString()); return true
                            }
                        }
                    }
                },
                update = { wv -> if (wv.tag != html) { wv.tag = html; wv.loadDataWithBaseURL(item.link, html, "text/html", "utf-8", null) } },
            )
        }
    }

    @OptIn(ExperimentalMaterial3Api::class)
    @Composable
    private fun SourcesScreen() {
        BackHandler { screen = Screen.List }
        val store = remember { Store(this) }
        var enabled by remember { mutableStateOf(store.enabled) }
        var notify by remember { mutableStateOf(store.notify) }
        Scaffold(
            containerColor = Paper,
            topBar = {
                TopAppBar(
                    title = { Text("Źródła") },
                    navigationIcon = { IconButton(onClick = { screen = Screen.List }) { Icon(Icons.Default.ArrowBack, "Wróć") } },
                    colors = TopAppBarDefaults.topAppBarColors(containerColor = Paper),
                )
            },
        ) { pad ->
            LazyColumn(Modifier.padding(pad), contentPadding = PaddingValues(16.dp)) {
                item {
                    Text("Lista — pokazuj newsy w aplikacji. Powiadomienia — każdy nowy artykuł jako powiadomienie (sprawdzane w tle co ok. 15 min).", color = Dim, fontSize = 13.sp)
                    Spacer(Modifier.height(8.dp))
                }
                items(Catalog.all, key = { it.url }) { s ->
                    Row(Modifier.fillMaxWidth().padding(vertical = 8.dp)) {
                        Column(Modifier.weight(1f)) {
                            Text(s.name, fontWeight = FontWeight.SemiBold)
                            Text(Uri.parse(s.url).host ?: "", color = Dim, fontSize = 12.sp)
                        }
                        Column {
                            Row { Text("Lista ", fontSize = 12.sp, color = Dim); Switch(s.url in enabled, { on -> enabled = if (on) enabled + s.url else enabled - s.url; store.enabled = enabled }) }
                            Row { Text("Powiad. ", fontSize = 12.sp, color = Dim); Switch(s.url in notify, { on -> notify = if (on) notify + s.url else notify - s.url; store.notify = notify }) }
                        }
                    }
                    HorizontalDivider(color = Color(0xFFE4DDCF))
                }
            }
        }
    }
}
