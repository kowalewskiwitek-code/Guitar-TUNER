/* Poliglota — treść kursu.
   Każdy wiersz: [emoji/znak, polski, włoski, hiszpański, francuski, niemiecki, angielski]
   Alternatywne poprawne odpowiedzi rozdziela "|" (pierwsza jest wzorcowa).
   W polskim tekście {po} → „po włosku”, {gen} → „włoskiego” itd. dla wybranego języka.
   Kolejność: od najczęstszych, najbardziej użytecznych fraz (podejście leksykalne, CEFR A1 → A2). */
window.COURSE = [
{
  title: "Pierwsze kroki", level: "A1",
  desc: "Powitania, przedstawianie się, liczby i zwroty ratunkowe.",
  lessons: [
  { title: "Powitania", emoji: "👋",
    tip: {
      it: "„Ciao” mówisz do znajomych – na powitanie i pożegnanie. Do obcych: „buongiorno” (mniej więcej do 16–17), potem „buonasera”. „Scusi” to forma grzecznościowa, „scusa” – do kogoś, z kim jesteś na ty.",
      es: "„Buenos días” do południa, „buenas tardes” po południu, „buenas noches” wieczorem i na dobranoc. Znaki ¿ i ¡ otwierają pytanie i wykrzyknienie.",
      fr: "„Bonjour” mówisz przez cały dzień, „bonsoir” wieczorem. „Salut” tylko do znajomych. Przed ? i ! Francuzi stawiają spację.",
      de: "„Hallo” jest uniwersalne, „Guten Tag” – grzeczniejsze. „Tschüss” to luźne „pa”, „Auf Wiedersehen” – formalne „do widzenia”.",
      en: "„Hi” jest swobodne, „Good morning/evening” – grzeczniejsze. „Good night” mówimy tylko na pożegnanie przed snem."
    },
    rows: [
      ["👋","cześć","ciao","hola","salut","hallo","hi|hello"],
      ["🌅","dzień dobry","buongiorno","buenos días","bonjour","guten Tag|guten Morgen","good morning|hello"],
      ["🌇","dobry wieczór","buonasera","buenas tardes|buenas noches","bonsoir","guten Abend","good evening"],
      ["🌙","dobranoc","buonanotte","buenas noches","bonne nuit","gute Nacht","good night"],
      ["🚪","do widzenia","arrivederci","adiós","au revoir","auf Wiedersehen|tschüss","goodbye|bye"],
      ["🙏","dziękuję","grazie","gracias","merci","danke","thank you|thanks"],
      ["🤲","proszę (odpowiedź na „dziękuję”)","prego","de nada","de rien","bitte|gern geschehen","you're welcome"],
      ["🥺","proszę (prośba)","per favore","por favor","s'il vous plaît|s'il te plaît","bitte","please"],
      ["🙇","przepraszam","scusi|scusa","perdón|disculpe","excusez-moi|pardon","Entschuldigung","sorry|excuse me"],
      ["✅","tak","sì","sí","oui","ja","yes"],
      ["❌","nie","no","no","non","nein","no"]
    ]},
  { title: "Przedstawianie się", emoji: "🙋",
    tip: {
      it: "„Mi chiamo” = dosłownie „nazywam się”. Formalnie pytasz „Come si chiama?”. „Sei” to „jesteś” (od essere – być). Zaimki osobowe zwykle się pomija, jak po polsku.",
      es: "„Me llamo” = nazywam się. Formalnie: „¿Cómo se llama?”. „Encantado” mówi mężczyzna, „encantada” – kobieta.",
      fr: "„Je m'appelle” = nazywam się. „Enchanté” mówi mężczyzna, „enchantée” – kobieta (wymowa ta sama).",
      de: "„Ich heiße” = nazywam się. „Du” to ty, formalne „Sie” piszemy wielką literą: „Wie heißen Sie?”.",
      en: "W angielskim podmiot jest obowiązkowy: „I live”, „you are”. Skróty I'm / what's są naturalne w mowie."
    },
    rows: [
      ["🙋","Nazywam się Marek.","Mi chiamo Marek.","Me llamo Marek.","Je m'appelle Marek.","Ich heiße Marek.","My name is Marek.|I'm Marek."],
      ["❓","Jak masz na imię?","Come ti chiami?","¿Cómo te llamas?","Comment tu t'appelles ?|Tu t'appelles comment ?","Wie heißt du?","What's your name?|What is your name?"],
      ["🤝","Miło mi.","Piacere.|Piacere mio.","Encantado.|Encantada.|Mucho gusto.","Enchanté.|Enchantée.","Freut mich.","Nice to meet you."],
      ["🇵🇱","Jestem z Polski.","Vengo dalla Polonia.|Sono polacco.|Sono polacca.","Soy de Polonia.","Je viens de Pologne.|Je suis polonais.|Je suis polonaise.","Ich komme aus Polen.","I'm from Poland.|I am from Poland."],
      ["🌍","Skąd jesteś?","Di dove sei?","¿De dónde eres?","D'où viens-tu ?|Tu viens d'où ?","Woher kommst du?","Where are you from?"],
      ["🏙️","Mieszkam w Warszawie.","Abito a Varsavia.|Vivo a Varsavia.","Vivo en Varsovia.","J'habite à Varsovie.","Ich wohne in Warschau.","I live in Warsaw."],
      ["😊","Jak się masz?","Come stai?","¿Qué tal?|¿Cómo estás?","Comment ça va ?|Ça va ?","Wie geht's?|Wie geht es dir?","How are you?"],
      ["👍","Dobrze, dziękuję.","Bene, grazie.|Sto bene, grazie.","Bien, gracias.","Bien, merci.|Ça va bien, merci.","Gut, danke.","Fine, thanks.|I'm fine, thanks."],
      ["↩️","A ty?","E tu?","¿Y tú?","Et toi ?","Und du?","And you?"]
    ]},
  { title: "Liczby 1–10", emoji: "🔢",
    tip: {
      it: "„Uno” zachowuje się jak rodzajnik: un caffè, una pizza. Wymowa: „ci/ce” czytamy jak „czi/cze” (cinque = czinkue, dieci = dieczi), a „chi/che” jak „ki/ke”.",
      es: "„Uno” przed rzeczownikiem rodzaju męskiego skraca się do „un”: un café. „C” przed e/i czytamy jak angielskie „th” (w Hiszpanii).",
      fr: "Końcowe spółgłoski zwykle są nieme: deux = „dy”, trois = „trła”. Ale „six” i „dix” czytamy „sis”, „dis”.",
      de: "„Eins” liczymy, ale przed rzeczownikiem mówimy „ein/eine”. „Z” czytamy jak „c”: zwei = „cwaj”.",
    },
    rows: [
      ["1","jeden","uno","uno","un","eins","one"],
      ["2","dwa","due","dos","deux","zwei","two"],
      ["3","trzy","tre","tres","trois","drei","three"],
      ["4","cztery","quattro","cuatro","quatre","vier","four"],
      ["5","pięć","cinque","cinco","cinq","fünf","five"],
      ["6","sześć","sei","seis","six","sechs","six"],
      ["7","siedem","sette","siete","sept","sieben","seven"],
      ["8","osiem","otto","ocho","huit","acht","eight"],
      ["9","dziewięć","nove","nueve","neuf","neun","nine"],
      ["10","dziesięć","dieci","diez","dix","zehn","ten"]
    ]},
  { title: "Zwroty ratunkowe", emoji: "🆘",
    tip: {
      it: "Przeczenie to po prostu „non” przed czasownikiem: non capisco, non lo so. Pytanie tworzysz intonacją – szyk zdania się nie zmienia.",
      es: "Przeczenie: „no” przed czasownikiem: no entiendo, no lo sé.",
      fr: "Przeczenie obejmuje czasownik z dwóch stron: ne … pas – je ne comprends pas. W mowie „ne” często znika.",
      de: "„Nicht” zaprzecza czasownikom i przymiotnikom, „kein” – rzeczownikom. Czasownik stoi na drugim miejscu w zdaniu.",
      en: "Przeczenie z „don't”: I don't understand, I don't know. Pytanie z „do”: Do you speak Polish?"
    },
    rows: [
      ["🤷","Nie rozumiem.","Non capisco.","No entiendo.","Je ne comprends pas.","Ich verstehe nicht.|Ich verstehe das nicht.","I don't understand.|I do not understand."],
      ["🔁","Możesz powtórzyć?","Puoi ripetere?|Può ripetere?","¿Puedes repetir?|¿Puede repetir?","Tu peux répéter ?|Vous pouvez répéter ?","Kannst du das wiederholen?|Können Sie das wiederholen?","Can you repeat that?|Could you repeat that?|Can you repeat?"],
      ["🐢","Wolniej, proszę.","Più piano, per favore.|Più lentamente, per favore.","Más despacio, por favor.","Plus lentement, s'il vous plaît.","Langsamer, bitte.","Slower, please.|More slowly, please."],
      ["🇵🇱","Mówisz po polsku?","Parli polacco?","¿Hablas polaco?","Tu parles polonais ?|Parles-tu polonais ?","Sprichst du Polnisch?","Do you speak Polish?"],
      ["🗣️","Mówię trochę {po}.","Parlo un po' d'italiano.|Parlo un po' di italiano.|Parlo un po' italiano.","Hablo un poco de español.|Hablo un poco español.","Je parle un peu français.|Je parle un peu le français.","Ich spreche ein bisschen Deutsch.|Ich spreche ein wenig Deutsch.","I speak a little English.|I speak a bit of English."],
      ["💬","Co to znaczy?","Cosa vuol dire?|Che cosa significa?|Cosa significa?","¿Qué significa?","Qu'est-ce que ça veut dire ?|Ça veut dire quoi ?","Was bedeutet das?","What does it mean?|What does that mean?"],
      ["👌","W porządku.","Va bene.|D'accordo.","Vale.|Está bien.","D'accord.","In Ordnung.|Okay.","All right.|Okay.|OK."],
      ["🤔","Nie wiem.","Non lo so.","No lo sé.|No sé.","Je ne sais pas.","Ich weiß nicht.|Ich weiß es nicht.","I don't know.|I do not know."],
      ["🆘","Pomocy!","Aiuto!","¡Socorro!|¡Ayuda!","Au secours !","Hilfe!","Help!"]
    ]}
  ]
},
{
  title: "Kawiarnia i jedzenie", level: "A1",
  desc: "Zamawianie przy barze, jedzenie, restauracja, ceny.",
  lessons: [
  { title: "Przy barze", emoji: "☕",
    tip: {
      it: "„Vorrei” (chciałbym/chciałabym) to najgrzeczniejszy sposób zamawiania. Rodzajniki: il (m.), la (ż.), l' przed samogłoską, lo przed z i s+spółgłoska (lo zucchero). Uwaga: „un caffè” we Włoszech to espresso.",
      es: "„Quería…” (dosł. „chciałem”) brzmi uprzejmiej niż „quiero”. Rodzajniki: el (m.), la (ż.).",
      fr: "„Je voudrais” = chciałbym. Rodzajniki: le (m.), la (ż.), l' przed samogłoską. „Du sucre” – rodzajnik cząstkowy (trochę cukru).",
      de: "Po „ich hätte gern” rzeczownik męski przechodzi w biernik: der Kaffee → einen Kaffee.",
      en: "„I'd like…” (I would like) to uprzejmy sposób zamawiania. W UK „the bill”, w USA „the check”."
    },
    rows: [
      ["☕","kawa (espresso)","un caffè","un café","un café","ein Kaffee|einen Kaffee","a coffee"],
      ["🍵","herbata","un tè","un té","un thé","ein Tee|einen Tee","a tea"],
      ["💧","woda","l'acqua","el agua","l'eau","das Wasser","water|the water"],
      ["🥐","rogalik","il cornetto|un cornetto","el cruasán|un cruasán","le croissant|un croissant","das Croissant|ein Croissant","a croissant|the croissant"],
      ["🍊","sok pomarańczowy","il succo d'arancia|una spremuta d'arancia","el zumo de naranja","le jus d'orange","der Orangensaft","orange juice"],
      ["🥄","z cukrem","con lo zucchero|con zucchero","con azúcar","avec du sucre","mit Zucker","with sugar"],
      ["🙋","Poproszę kawę.","Vorrei un caffè.|Un caffè, per favore.","Quería un café.|Un café, por favor.","Je voudrais un café.|Un café, s'il vous plaît.","Ich hätte gern einen Kaffee.|Einen Kaffee, bitte.","I'd like a coffee.|A coffee, please."],
      ["💶","Ile to kosztuje?","Quanto costa?","¿Cuánto cuesta?","Combien ça coûte ?|C'est combien ?","Wie viel kostet das?|Was kostet das?","How much is it?|How much does it cost?"],
      ["🧾","Rachunek, proszę.","Il conto, per favore.","La cuenta, por favor.","L'addition, s'il vous plaît.","Die Rechnung, bitte.","The bill, please.|The check, please."]
    ]},
  { title: "Jedzenie", emoji: "🍝",
    tip: {
      it: "Liczba mnoga: -o → -i (il formaggio → i formaggi), -a → -e (la mela → le mele). Przymiotnik zwykle stoi po rzeczowniku: vino rosso.",
      es: "Liczba mnoga: dodaj -s (la manzana → las manzanas). Przymiotnik po rzeczowniku: vino tinto (czerwone wino to „tinto”, nie „rojo”).",
      fr: "Les pâtes (makaron) jest zawsze w liczbie mnogiej. Przymiotnik zwykle po rzeczowniku: vin rouge.",
      de: "Rodzaj trzeba zapamiętać razem ze słowem: der Käse, die Nudeln, das Brot. Wszystkie rzeczowniki piszemy wielką literą.",
    },
    rows: [
      ["🍞","chleb","il pane","el pan","le pain","das Brot","bread|the bread"],
      ["🧀","ser","il formaggio","el queso","le fromage","der Käse","cheese|the cheese"],
      ["🍝","makaron","la pasta","la pasta","les pâtes","die Nudeln|die Pasta","pasta|the pasta"],
      ["🥩","mięso","la carne","la carne","la viande","das Fleisch","meat|the meat"],
      ["🐟","ryba","il pesce","el pescado","le poisson","der Fisch","fish|the fish"],
      ["🍎","jabłko","la mela","la manzana","la pomme","der Apfel","an apple|apple|the apple"],
      ["🍷","czerwone wino","il vino rosso|vino rosso","el vino tinto|vino tinto","le vin rouge|vin rouge","der Rotwein|Rotwein","red wine"],
      ["🍺","piwo","la birra","la cerveza","la bière","das Bier","beer|a beer"],
      ["🍦","lody","il gelato","el helado","la glace","das Eis","ice cream"],
      ["😋","Smacznego!","Buon appetito!","¡Buen provecho!|¡Que aproveche!","Bon appétit !","Guten Appetit!","Enjoy your meal!"]
    ]},
  { title: "W restauracji", emoji: "🍽️",
    tip: {
      it: "Włoski posiłek: antipasto → primo (makaron, risotto) → secondo (mięso, ryba) → contorno → dolce. „Mi consiglia” to forma grzecznościowa Lei – 3. osoba, jak polskie „pan/pani poleca”.",
      es: "Forma grzecznościowa „usted” łączy się z 3. osobą: ¿Qué me recomienda? (co pan/pani poleca?).",
      fr: "Forma grzecznościowa to „vous”: Qu'est-ce que vous me conseillez ?",
      de: "Forma grzecznościowa „Sie” łączy się z 3. osobą liczby mnogiej: Was empfehlen Sie?",
    },
    rows: [
      ["🪑","Stolik dla dwóch osób, proszę.","Un tavolo per due, per favore.","Una mesa para dos, por favor.","Une table pour deux, s'il vous plaît.","Einen Tisch für zwei, bitte.","A table for two, please."],
      ["📋","menu","il menù|il menu","la carta|el menú","la carte|le menu","die Speisekarte","the menu|menu"],
      ["🤔","Co pan poleca?","Cosa mi consiglia?|Che cosa mi consiglia?","¿Qué me recomienda?","Qu'est-ce que vous me conseillez ?|Que me conseillez-vous ?","Was empfehlen Sie?","What do you recommend?|What would you recommend?"],
      ["🥗","Jestem wegetarianinem.","Sono vegetariano.|Sono vegetariana.","Soy vegetariano.|Soy vegetariana.","Je suis végétarien.|Je suis végétarienne.","Ich bin Vegetarier.|Ich bin Vegetarierin.","I'm a vegetarian.|I'm vegetarian.|I am vegetarian."],
      ["🥤","Co do picia?","Da bere?|Cosa prende da bere?","¿Para beber?|¿Qué quiere beber?","Et comme boisson ?","Was möchten Sie trinken?","What would you like to drink?|Anything to drink?"],
      ["🔁","Poproszę to samo.","Lo stesso, per favore.|Prendo lo stesso.","Lo mismo, por favor.","La même chose, s'il vous plaît.","Das Gleiche, bitte.|Dasselbe, bitte.","The same, please."],
      ["😍","To jest pyszne!","È delizioso!|È buonissimo!","¡Está delicioso!|¡Está riquísimo!","C'est délicieux !","Das ist lecker!|Das schmeckt sehr gut!","It's delicious!|It is delicious!"],
      ["🍰","deser","il dolce","el postre","le dessert","der Nachtisch|das Dessert","dessert|the dessert"],
      ["💳","Mogę zapłacić kartą?","Posso pagare con la carta?|Posso pagare con carta?","¿Puedo pagar con tarjeta?","Je peux payer par carte ?","Kann ich mit Karte zahlen?","Can I pay by card?"]
    ]},
  { title: "Liczby i ceny", emoji: "💶",
    tip: {
      it: "21 = ventuno, 28 = ventotto – samogłoska znika przed uno i otto. „Euro” nie zmienia się w liczbie mnogiej: dieci euro.",
      es: "16–29 piszemy łącznie: dieciséis, veintiuno. „Cien” mówimy tylko dla okrągłej setki, potem „ciento uno”.",
      fr: "70 = soixante-dix (60+10), 80 = quatre-vingts (4×20) – Francuzi liczą dwudziestkami!",
      de: "Jedności przed dziesiątkami: 21 = einundzwanzig („jeden i dwadzieścia”), jak w staropolskim.",
    },
    rows: [
      ["11","jedenaście","undici","once","onze","elf","eleven"],
      ["12","dwanaście","dodici","doce","douze","zwölf","twelve"],
      ["20","dwadzieścia","venti","veinte","vingt","zwanzig","twenty"],
      ["30","trzydzieści","trenta","treinta","trente","dreißig","thirty"],
      ["50","pięćdziesiąt","cinquanta","cincuenta","cinquante","fünfzig","fifty"],
      ["100","sto","cento","cien","cent","hundert|einhundert","one hundred|a hundred|hundred"],
      ["💶","To kosztuje dziesięć euro.","Costa dieci euro.","Cuesta diez euros.","Ça coûte dix euros.","Das kostet zehn Euro.","It costs ten euros."],
      ["💸","To jest za drogie.","È troppo caro.","Es demasiado caro.","C'est trop cher.","Das ist zu teuer.","It's too expensive.|It is too expensive."],
      ["🏷️","tani","economico","barato","pas cher|bon marché","billig|günstig","cheap"]
    ]}
  ]
},
{
  title: "Miasto i podróże", level: "A1",
  desc: "Pytanie o drogę, transport, hotel i czas.",
  lessons: [
  { title: "Jak dojść?", emoji: "🧭",
    tip: {
      it: "Dov'è = dove + è (gdzie + jest). „Ch” czytamy jak „k”: chiesa = kieza. „Gl” przed „i” brzmi jak miękkie „li”: famiglia.",
      es: "„Estar” opisuje położenie: ¿Dónde está…? „H” jest nieme: hola = „ola”.",
      fr: "Où est… ? – „où” (gdzie) ma akcent, „ou” (lub) – nie. Toaleta to zawsze liczba mnoga: les toilettes.",
      de: "„Wo” = gdzie, „wohin” = dokąd. Rodzaj: der Bahnhof, die Kirche, das Museum.",
    },
    rows: [
      ["📍","Gdzie jest stacja?","Dov'è la stazione?","¿Dónde está la estación?","Où est la gare ?","Wo ist der Bahnhof?","Where is the station?|Where's the station?"],
      ["🚻","Gdzie jest toaleta?","Dov'è il bagno?","¿Dónde está el baño?|¿Dónde está el servicio?","Où sont les toilettes ?","Wo ist die Toilette?","Where is the toilet?|Where's the toilet?|Where is the bathroom?"],
      ["➡️","w prawo","a destra","a la derecha","à droite","rechts|nach rechts","right|to the right"],
      ["⬅️","w lewo","a sinistra","a la izquierda","à gauche","links|nach links","left|to the left"],
      ["⬆️","prosto","sempre dritto|dritto","todo recto|recto","tout droit","geradeaus","straight on|straight ahead"],
      ["📏","blisko","vicino","cerca","près|proche","nah|in der Nähe","near|close"],
      ["🗺️","daleko","lontano","lejos","loin","weit|weit weg","far|far away"],
      ["🏛️","muzeum","il museo","el museo","le musée","das Museum","the museum|museum"],
      ["⛪","kościół","la chiesa","la iglesia","l'église","die Kirche","the church|church"]
    ]},
  { title: "Transport", emoji: "🚆",
    tip: {
      it: "Bilet na pociąg regionalny we Włoszech trzeba skasować (convalidare) przed wejściem do pociągu! „Parte” od „partire” – odjeżdżać.",
      es: "„Salir” = wychodzić/odjeżdżać: ¿A qué hora sale el tren?",
      fr: "„Partir” = odjeżdżać. Bilet w obie strony to „un aller-retour”.",
      de: "Słowa złożone łączą się w jedno: Rück + Fahr + Karte = Rückfahrkarte. Rodzaj bierze się od ostatniej części.",
    },
    rows: [
      ["🚆","pociąg","il treno","el tren","le train","der Zug","the train|train"],
      ["🚌","autobus","l'autobus","el autobús","le bus|l'autobus","der Bus","the bus|bus"],
      ["🎫","bilet","il biglietto","el billete","le billet|le ticket","die Fahrkarte|das Ticket","the ticket|ticket"],
      ["🔄","Bilet w obie strony, proszę.","Un biglietto di andata e ritorno, per favore.","Un billete de ida y vuelta, por favor.","Un aller-retour, s'il vous plaît.","Eine Rückfahrkarte, bitte.","A return ticket, please.|A round-trip ticket, please."],
      ["⏰","O której odjeżdża?","A che ora parte?","¿A qué hora sale?","À quelle heure il part ?|Il part à quelle heure ?","Wann fährt er ab?|Um wie viel Uhr fährt er ab?","What time does it leave?"],
      ["🛤️","peron","il binario","el andén|la vía","le quai|la voie","das Gleis","the platform|platform"],
      ["✈️","lotnisko","l'aeroporto","el aeropuerto","l'aéroport","der Flughafen","the airport|airport"],
      ["🚗","samochód","la macchina|l'auto","el coche","la voiture","das Auto","the car|car"],
      ["🚕","taksówka","il taxi","el taxi","le taxi","das Taxi","the taxi|taxi"]
    ]},
  { title: "Hotel", emoji: "🏨",
    tip: {
      it: "„Camera” to pokój, a nie aparat (aparat to macchina fotografica)! „Ho” od avere – „h” jest nieme, czytamy „o”.",
      es: "„Tener” = mieć: tengo una reserva. „Ll” czytamy jak „j”: llave = „jawe”.",
      fr: "„J'ai” = mam (od avoir). „É” czytamy jak zamknięte „e”: réservation.",
      de: "Niemieckie „sch” = „sz”: Schlüssel. Śniadanie: das Frühstück.",
    },
    rows: [
      ["🛏️","pokój","la camera","la habitación","la chambre","das Zimmer","the room|room"],
      ["📝","Mam rezerwację.","Ho una prenotazione.","Tengo una reserva.","J'ai une réservation.","Ich habe eine Reservierung.","I have a reservation.|I have a booking."],
      ["🔑","klucz","la chiave","la llave","la clé","der Schlüssel","the key|key"],
      ["🥞","Czy śniadanie jest wliczone?","La colazione è inclusa?","¿El desayuno está incluido?","Le petit-déjeuner est compris ?|Le petit déjeuner est inclus ?","Ist das Frühstück inklusive?","Is breakfast included?"],
      ["🛂","paszport","il passaporto","el pasaporte","le passeport","der Reisepass|der Pass","the passport|passport"],
      ["🌃","na jedną noc","per una notte","para una noche","pour une nuit","für eine Nacht","for one night"],
      ["🚿","prysznic","la doccia","la ducha","la douche","die Dusche","the shower|shower"],
      ["📶","Jakie jest hasło do wifi?","Qual è la password del wifi?","¿Cuál es la contraseña del wifi?","Quel est le mot de passe du wifi ?","Wie ist das WLAN-Passwort?|Was ist das WLAN-Passwort?","What is the wifi password?|What's the wifi password?"],
      ["🧳","bagaż","i bagagli|il bagaglio","el equipaje","les bagages","das Gepäck","the luggage|luggage"]
    ]},
  { title: "Czas", emoji: "🕒",
    tip: {
      it: "Godziny: „sono le” + liczba (sono le due, sono le tre), ale „è l'una” (pierwsza) i „è mezzogiorno” (południe).",
      es: "Godziny: „son las” + liczba (son las tres), ale „es la una”.",
      fr: "Godziny: „il est” + liczba + „heures”: il est trois heures.",
      de: "„Wie spät ist es?” – dosłownie „jak późno jest?”. Odpowiedź: Es ist drei Uhr.",
      en: "„O'clock” dodajemy tylko do pełnych godzin: It's three o'clock."
    },
    rows: [
      ["📅","dzisiaj","oggi","hoy","aujourd'hui","heute","today"],
      ["⏭️","jutro","domani","mañana","demain","morgen","tomorrow"],
      ["⏮️","wczoraj","ieri","ayer","hier","gestern","yesterday"],
      ["⏱️","teraz","adesso|ora","ahora","maintenant","jetzt","now"],
      ["🕒","Która godzina?","Che ore sono?|Che ora è?","¿Qué hora es?","Quelle heure est-il ?","Wie spät ist es?","What time is it?"],
      ["3","Jest trzecia.","Sono le tre.","Son las tres.","Il est trois heures.","Es ist drei Uhr.","It's three o'clock.|It is three o'clock."],
      ["🌄","rano","la mattina|di mattina","por la mañana","le matin","am Morgen|morgens","in the morning"],
      ["🌆","wieczorem","la sera|di sera","por la tarde|por la noche","le soir","am Abend|abends","in the evening"],
      ["👋","Do zobaczenia jutro!","A domani!|Ci vediamo domani!","¡Hasta mañana!","À demain !","Bis morgen!","See you tomorrow!"]
    ]}
  ]
},
{
  title: "Ja i moi bliscy", level: "A1",
  desc: "Rodzina, być i mieć, codzienne czynności, dni tygodnia.",
  lessons: [
  { title: "Rodzina", emoji: "👨‍👩‍👧",
    tip: {
      it: "Zaimek dzierżawczy łączy się z rodzajnikiem: la mia casa, il mio libro – ALE przy członkach rodziny w liczbie pojedynczej rodzajnik znika: mia madre, mio padre. „Gli” czytamy jak miękkie „li”: figlio, moglie.",
      es: "„Hijos” (synowie) oznacza też „dzieci” w ogóle: tengo dos hijos.",
      fr: "„La femme” = kobieta i żona, „la fille” = dziewczyna i córka – decyduje kontekst.",
      de: "„Die Frau” = kobieta i żona, „der Mann” = mężczyzna i mąż.",
    },
    rows: [
      ["👩","matka","la madre|la mamma","la madre","la mère","die Mutter","the mother|mother"],
      ["👨","ojciec","il padre|il papà","el padre","le père","der Vater","the father|father"],
      ["👦","brat","il fratello","el hermano","le frère","der Bruder","the brother|brother"],
      ["👧","siostra","la sorella","la hermana","la sœur","die Schwester","the sister|sister"],
      ["👶","syn","il figlio","el hijo","le fils","der Sohn","the son|son"],
      ["🧒","córka","la figlia","la hija","la fille","die Tochter","the daughter|daughter"],
      ["🤵","mąż","il marito","el marido","le mari","der Mann|der Ehemann","the husband|husband"],
      ["👰","żona","la moglie","la mujer|la esposa","la femme","die Frau|die Ehefrau","the wife|wife"],
      ["👪","Mam dwoje dzieci.","Ho due figli.","Tengo dos hijos.","J'ai deux enfants.","Ich habe zwei Kinder.","I have two children.|I have two kids."],
      ["❤️","To jest moja rodzina.","Questa è la mia famiglia.","Esta es mi familia.","C'est ma famille.|Voici ma famille.","Das ist meine Familie.","This is my family."]
    ]},
  { title: "Być i mieć", emoji: "🧩",
    tip: {
      it: "essere (być): sono, sei, è, siamo, siete, sono. avere (mieć): ho, hai, ha, abbiamo, avete, hanno. Głód, pragnienie i wiek wyrażasz przez „mieć”: ho fame, ho sete, ho trent'anni.",
      es: "Dwa „być”: ser (cechy stałe – soy polaco) i estar (stany, położenie – estoy cansado). Głód i wiek z „tener”: tengo hambre, tengo 30 años.",
      fr: "être: je suis, tu es, il est, nous sommes. avoir: j'ai, tu as, il a. Głód i wiek z „avoir”: j'ai faim, j'ai 30 ans.",
      de: "sein: ich bin, du bist, er ist, wir sind. haben: ich habe, du hast. Wiek: Ich bin 30 (Jahre alt).",
      en: "to be: I am, you are, he/she is, we are. to have: I have, you have. Głód i wiek z „be”: I'm hungry, I'm thirty."
    },
    rows: [
      ["🙂","jestem","sono|io sono","soy|estoy|yo soy","je suis","ich bin","I am|I'm"],
      ["🫵","jesteś","sei|tu sei","eres|estás|tú eres","tu es","du bist","you are|you're"],
      ["🧍","on jest","è|lui è","es|está|él es","il est","er ist","he is|he's"],
      ["👥","jesteśmy","siamo|noi siamo","somos|estamos","nous sommes","wir sind","we are|we're"],
      ["🎒","mam","ho|io ho","tengo|yo tengo","j'ai","ich habe","I have|I've got"],
      ["🫴","masz","hai|tu hai","tienes|tú tienes","tu as","du hast","you have|you've got"],
      ["🍽️","Jestem głodny.","Ho fame.","Tengo hambre.","J'ai faim.","Ich habe Hunger.|Ich bin hungrig.","I'm hungry.|I am hungry."],
      ["🥤","Chce mi się pić.","Ho sete.","Tengo sed.","J'ai soif.","Ich habe Durst.|Ich bin durstig.","I'm thirsty.|I am thirsty."],
      ["🎂","Mam trzydzieści lat.","Ho trent'anni.|Ho trenta anni.","Tengo treinta años.","J'ai trente ans.","Ich bin dreißig Jahre alt.|Ich bin dreißig.","I'm thirty years old.|I'm thirty.|I am thirty."]
    ]},
  { title: "Mój dzień", emoji: "⏰",
    tip: {
      it: "Czasowniki w 1. osobie kończą się na -o: parlo, mangio, bevo, dormo. „Mi piace” = „podoba mi się” – to, co lubisz, jest podmiotem: mi piace la musica.",
      es: "1. osoba kończy się na -o: hablo, como, bebo. „Me gusta” działa jak polskie „podoba mi się”.",
      fr: "„J'aime” = lubię/kocham. Przeczenie: je n'aime pas. Napoje z rodzajnikiem cząstkowym: du café.",
      de: "„Gern” po czasowniku = lubię to robić: Ich lese gern. „Mögen” = lubić: Ich mag Musik.",
      en: "Czas Present Simple opisuje nawyki: I drink coffee. Present Continuous – to, co dzieje się teraz: I'm learning English."
    },
    rows: [
      ["🗣️","Mówię {po}.","Parlo italiano.","Hablo español.","Je parle français.","Ich spreche Deutsch.","I speak English."],
      ["📚","Uczę się {gen}.","Studio l'italiano.|Imparo l'italiano.|Studio italiano.","Estudio español.|Aprendo español.","J'apprends le français.","Ich lerne Deutsch.","I'm learning English.|I am learning English.|I learn English."],
      ["🍝","Jem makaron.","Mangio la pasta.","Como pasta.","Je mange des pâtes.","Ich esse Nudeln.","I eat pasta.|I'm eating pasta."],
      ["☕","Piję kawę.","Bevo il caffè.|Bevo un caffè.","Bebo café.|Tomo café.","Je bois du café.|Je bois un café.","Ich trinke Kaffee.","I drink coffee."],
      ["💼","Pracuję w biurze.","Lavoro in ufficio.","Trabajo en una oficina.","Je travaille dans un bureau.","Ich arbeite im Büro.","I work in an office."],
      ["😴","Śpię osiem godzin.","Dormo otto ore.","Duermo ocho horas.","Je dors huit heures.","Ich schlafe acht Stunden.","I sleep eight hours.|I sleep for eight hours."],
      ["🎵","Lubię muzykę.","Mi piace la musica.","Me gusta la música.","J'aime la musique.","Ich mag Musik.","I like music."],
      ["🥶","Nie lubię zimna.","Non mi piace il freddo.","No me gusta el frío.","Je n'aime pas le froid.","Ich mag die Kälte nicht.|Ich mag keine Kälte.","I don't like the cold.|I do not like the cold."],
      ["🎯","Co lubisz robić?","Cosa ti piace fare?|Che cosa ti piace fare?","¿Qué te gusta hacer?","Qu'est-ce que tu aimes faire ?","Was machst du gern?","What do you like to do?|What do you like doing?"]
    ]},
  { title: "Dni tygodnia", emoji: "📅",
    tip: {
      it: "Dni tygodnia piszemy małą literą. Akcent pada na koniec: lunedì … venerdì. „Il lunedì” = w każdy poniedziałek, „lunedì” = w (najbliższy) poniedziałek.",
      es: "Dni piszemy małą literą: „el lunes” = w poniedziałek, „los lunes” = w poniedziałki.",
      fr: "Dni piszemy małą literą: „lundi” = w poniedziałek, „le lundi” = w każdy poniedziałek.",
      de: "Wszystkie dni są rodzaju męskiego: der Montag. „Am Montag” = w poniedziałek.",
      en: "Dni tygodnia zawsze wielką literą: Monday. „On Monday” = w poniedziałek."
    },
    rows: [
      ["Pn","poniedziałek","lunedì","lunes","lundi","Montag","Monday"],
      ["Wt","wtorek","martedì","martes","mardi","Dienstag","Tuesday"],
      ["Śr","środa","mercoledì","miércoles","mercredi","Mittwoch","Wednesday"],
      ["Cz","czwartek","giovedì","jueves","jeudi","Donnerstag","Thursday"],
      ["Pt","piątek","venerdì","viernes","vendredi","Freitag","Friday"],
      ["Sb","sobota","sabato","sábado","samedi","Samstag","Saturday"],
      ["Nd","niedziela","domenica","domingo","dimanche","Sonntag","Sunday"],
      ["🎉","weekend","il fine settimana|il weekend","el fin de semana","le week-end|le weekend","das Wochenende","the weekend|weekend"],
      ["👋","Do zobaczenia w poniedziałek!","A lunedì!|Ci vediamo lunedì!","¡Hasta el lunes!","À lundi !","Bis Montag!","See you on Monday!|See you Monday!"]
    ]}
  ]
},
{
  title: "Rozmowy na co dzień", level: "A2",
  desc: "Pogoda, zakupy, uczucia i opinie, opowiadanie o przeszłości.",
  lessons: [
  { title: "Pogoda", emoji: "☀️",
    tip: {
      it: "Pogodę opisujemy czasownikiem „fare”: fa caldo, fa freddo, fa bel tempo. Uwaga, fałszywy przyjaciel: „caldo” znaczy GORĄCO!",
      es: "Pogodę opisujemy czasownikiem „hacer”: hace calor, hace frío, hace sol.",
      fr: "Pogodę opisujemy „il fait”: il fait chaud, il fait froid, il fait beau.",
      de: "Pogoda zawsze z „es”: es regnet, es schneit, es ist kalt.",
      en: "Pogoda zawsze z „it”: it's raining, it's cold. Pytanie: What's the weather like?"
    },
    rows: [
      ["🌤️","Jaka jest pogoda?","Che tempo fa?","¿Qué tiempo hace?","Quel temps fait-il ?","Wie ist das Wetter?","What's the weather like?|What is the weather like?"],
      ["🥵","Jest gorąco.","Fa caldo.","Hace calor.","Il fait chaud.","Es ist heiß.","It's hot.|It is hot."],
      ["🥶","Jest zimno.","Fa freddo.","Hace frío.","Il fait froid.","Es ist kalt.","It's cold.|It is cold."],
      ["🌧️","Pada deszcz.","Piove.","Llueve.|Está lloviendo.","Il pleut.","Es regnet.","It's raining.|It is raining."],
      ["☀️","Świeci słońce.","C'è il sole.","Hace sol.","Il y a du soleil.|Il fait beau.","Die Sonne scheint.","The sun is shining.|It's sunny."],
      ["❄️","Pada śnieg.","Nevica.","Nieva.|Está nevando.","Il neige.","Es schneit.","It's snowing.|It is snowing."],
      ["☁️","Jest pochmurno.","È nuvoloso.","Está nublado.","Le ciel est couvert.|C'est nuageux.","Es ist bewölkt.","It's cloudy.|It is cloudy."],
      ["🌸","wiosna","la primavera","la primavera","le printemps","der Frühling","spring|the spring"],
      ["🏖️","lato","l'estate","el verano","l'été","der Sommer","summer|the summer"]
    ]},
  { title: "Zakupy", emoji: "🛍️",
    tip: {
      it: "Zaimki lo/la stoją przed czasownikiem: lo prendo (biorę go). Po bezokoliczniku doklejamy je na końcu: posso provarlo? Paragon (scontrino) warto zatrzymać.",
      es: "Zaimki stoją przed odmienionym czasownikiem (me lo llevo), ale doklejamy je do bezokolicznika (probármelo).",
      fr: "Zaimek stoi przed czasownikiem: je le prends, je peux l'essayer.",
      de: "Czasowniki rozdzielne: anprobieren → Ich probiere es an. W pytaniu z modalnym: Kann ich das anprobieren?",
    },
    rows: [
      ["👕","Mogę to przymierzyć?","Posso provarlo?","¿Puedo probármelo?","Je peux l'essayer ?","Kann ich das anprobieren?","Can I try it on?"],
      ["📐","Jaki rozmiar?","Che taglia?","¿Qué talla?","Quelle taille ?","Welche Größe?","What size?"],
      ["🔍","Jest za duże.","È troppo grande.","Es demasiado grande.|Me queda grande.","C'est trop grand.","Es ist zu groß.","It's too big.|It is too big."],
      ["🤏","Jest za małe.","È troppo piccolo.","Es demasiado pequeño.","C'est trop petit.","Es ist zu klein.","It's too small.|It is too small."],
      ["✅","Biorę to.","Lo prendo.","Me lo llevo.","Je le prends.","Ich nehme es.","I'll take it."],
      ["👀","Tylko się rozglądam.","Sto solo guardando.|Do solo un'occhiata.","Solo estoy mirando.","Je regarde seulement.|Je regarde juste.","Ich schaue nur.","I'm just looking."],
      ["🧾","paragon","lo scontrino","el ticket|el recibo","le ticket de caisse|le reçu","der Kassenbon|die Quittung","the receipt|receipt"],
      ["🏪","sklep","il negozio","la tienda","le magasin","das Geschäft|der Laden","the shop|the store|shop"],
      ["🏷️","wyprzedaż","i saldi","las rebajas","les soldes","der Schlussverkauf|der Ausverkauf","the sales|the sale|sale"]
    ]},
  { title: "Uczucia i opinie", emoji: "💭",
    tip: {
      it: "Przymiotniki zmieniają końcówkę wg rodzaju: stanco (on) / stanca (ona); te na -e są wspólne: felice, triste. „Che bello!” to chyba najczęstszy włoski wykrzyknik.",
      es: "Stany emocjonalne z „estar”: estoy cansado/cansada, estoy feliz.",
      fr: "Rodzaj żeński zwykle przez dodanie -e: fatigué → fatiguée; heureux → heureuse.",
      de: "Przymiotnik po „sein” się nie odmienia: Ich bin müde. Szyk po „meiner Meinung nach” – czasownik od razu: … ist das …",
    },
    rows: [
      ["😩","Jestem zmęczony.","Sono stanco.|Sono stanca.","Estoy cansado.|Estoy cansada.","Je suis fatigué.|Je suis fatiguée.","Ich bin müde.","I'm tired.|I am tired."],
      ["😄","Jestem szczęśliwy.","Sono felice.|Sono contento.|Sono contenta.","Estoy feliz.|Estoy contento.|Estoy contenta.","Je suis heureux.|Je suis heureuse.|Je suis content.","Ich bin glücklich.|Ich bin froh.","I'm happy.|I am happy."],
      ["😢","Jestem smutny.","Sono triste.","Estoy triste.","Je suis triste.","Ich bin traurig.","I'm sad.|I am sad."],
      ["💡","Moim zdaniem to dobry pomysł.","Secondo me è una buona idea.","En mi opinión, es una buena idea.|Creo que es una buena idea.","À mon avis, c'est une bonne idée.","Meiner Meinung nach ist das eine gute Idee.|Ich finde, das ist eine gute Idee.","In my opinion, it's a good idea.|I think it's a good idea."],
      ["🤝","Zgadzam się.","Sono d'accordo.","Estoy de acuerdo.","Je suis d'accord.","Ich bin einverstanden.|Da stimme ich zu.","I agree."],
      ["🙅","Nie zgadzam się.","Non sono d'accordo.","No estoy de acuerdo.","Je ne suis pas d'accord.","Ich bin nicht einverstanden.","I disagree.|I don't agree."],
      ["🤩","Jak pięknie!","Che bello!","¡Qué bonito!|¡Qué bien!","Que c'est beau !|C'est génial !","Wie schön!","How beautiful!|How lovely!"],
      ["😕","Szkoda!","Peccato!|Che peccato!","¡Qué pena!|¡Qué lástima!","Dommage !|C'est dommage !","Schade!","What a pity!|What a shame!|Too bad!"],
      ["🌀","Nie martw się.","Non ti preoccupare.|Non preoccuparti.","No te preocupes.","Ne t'inquiète pas.","Mach dir keine Sorgen.","Don't worry."]
    ]},
  { title: "Opowiadam o przeszłości", emoji: "⏪",
    tip: {
      it: "Passato prossimo = avere/essere + imiesłów (-ato, -uto, -ito). Większość czasowników łączy się z avere: ho mangiato. Czasowniki ruchu i zmiany stanu – z essere, a imiesłów się odmienia: sono andato (on) / sono andata (ona).",
      es: "Pretérito indefinido opisuje zakończone zdarzenia: comí, fui, vi, llegué. W Hiszpanii o dzisiejszych zdarzeniach mówi się też „he comido”.",
      fr: "Passé composé = avoir/être + imiesłów: j'ai mangé, je suis allé(e). Z être imiesłów zgadza się z podmiotem.",
      de: "Perfekt = haben/sein + Partizip II na końcu zdania: Ich habe Pizza gegessen. Czasowniki ruchu z „sein”: Ich bin gegangen.",
      en: "Past Simple opisuje zakończone zdarzenia: I ate, I went, I saw. Wiele czasowników jest nieregularnych – ucz się ich w zwrotach."
    },
    rows: [
      ["🍕","Zjadłem pizzę.","Ho mangiato una pizza.|Ho mangiato la pizza.","Comí una pizza.|He comido una pizza.","J'ai mangé une pizza.","Ich habe eine Pizza gegessen.|Ich habe Pizza gegessen.","I ate a pizza.|I ate pizza.|I have eaten a pizza."],
      ["🎬","Poszedłem do kina.","Sono andato al cinema.|Sono andata al cinema.","Fui al cine.|He ido al cine.","Je suis allé au cinéma.|Je suis allée au cinéma.","Ich bin ins Kino gegangen.","I went to the cinema.|I went to the movies."],
      ["🏟️","Widziałem Koloseum.","Ho visto il Colosseo.","Vi el Coliseo.|He visto el Coliseo.","J'ai vu le Colisée.","Ich habe das Kolosseum gesehen.","I saw the Colosseum.|I have seen the Colosseum."],
      ["🗣️","Rozmawialiśmy długo.","Abbiamo parlato a lungo.","Hablamos mucho tiempo.|Hemos hablado mucho.","Nous avons parlé longtemps.|On a parlé longtemps.","Wir haben lange gesprochen.|Wir haben lange geredet.","We talked for a long time.|We talked a long time."],
      ["🌙","wczoraj wieczorem","ieri sera","anoche|ayer por la noche","hier soir","gestern Abend","last night|yesterday evening"],
      ["📆","w zeszłym tygodniu","la settimana scorsa","la semana pasada","la semaine dernière","letzte Woche","last week"],
      ["🇮🇹","Byłem we Włoszech.","Sono stato in Italia.|Sono stata in Italia.","Estuve en Italia.|He estado en Italia.","Je suis allé en Italie.|J'ai été en Italie.","Ich war in Italien.","I was in Italy.|I have been to Italy.|I've been to Italy."],
      ["😴","Dobrze spałeś?","Hai dormito bene?","¿Dormiste bien?|¿Has dormido bien?","Tu as bien dormi ?","Hast du gut geschlafen?","Did you sleep well?"],
      ["✈️","Przyjechałem wczoraj.","Sono arrivato ieri.|Sono arrivata ieri.","Llegué ayer.","Je suis arrivé hier.|Je suis arrivée hier.","Ich bin gestern angekommen.","I arrived yesterday."]
    ]}
  ]
}
];
