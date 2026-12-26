/* Neurosala: baza chorób trybu detektywa (etap 11).
   Zwykły plik JS (gra działa bez serwera). Tablice i obiekty poniżej są czystym JSON-em,
   żeby tools/arkusz_chorob.py mógł je wczytać i sprawdzić.
   Zasady: każdy rekord ma `zrodla` z linkami, które naprawdę otwarto (pole `dostep` = data otwarcia);
   żadnych wymyślonych wartości laboratoryjnych; bez dawek leków.
   czestosc: zawsze | czesto | czasem | rzadko
   od: godziny | dni | tygodnie | miesiace | lata  (kiedy objaw zwykle się pojawia) */

window.OBJAWY = {
 "bol_glowy": "ból głowy",
 "nudnosci_wymioty": "nudności i wymioty",
 "zawroty": "zawroty głowy",
 "oslabienie_ogolne": "ogólne osłabienie, zmęczenie",
 "zaburzenia_koncentracji": "trudność ze skupieniem, zaburzony osąd",
 "splatanie": "splątanie, dezorientacja",
 "dusznosc_wysilkowa": "duszność przy wysiłku",
 "bol_w_klatce": "ból w klatce piersiowej",
 "omdlenie": "omdlenie",
 "napady": "napady padaczkowe",
 "spiaczka": "zaburzenia przytomności, śpiączka",
 "objawy_ogniskowe": "ogniskowe objawy neurologiczne",
 "niedowlad_polowiczy": "niedowład połowiczy",
 "afazja": "afazja",
 "zaburzenia_widzenia": "zaburzenia widzenia",
 "podwojne_widzenie": "podwójne widzenie",
 "opadanie_powiek": "opadanie powieki",
 "zwezona_zrenica": "zwężona źrenica po jednej stronie",
 "zrenice_leniwe": "źrenice słabo reagujące na światło",
 "zrenice_argylla": "źrenice nie reagują na światło, reagują na zbliżanie",
 "oczoplas": "oczopląs",
 "porazenie_galek": "porażenie ruchów gałek ocznych",
 "porazenie_twarzowe": "porażenie nerwu twarzowego",
 "porazenie_twarzowe_obustronne": "obustronne porażenie nerwu twarzowego",
 "dyzartria": "zaburzenia mowy (dyzartria)",
 "dysfagia": "zaburzenia połykania",
 "suchosc_ust": "suchość w ustach",
 "zstepujace_porazenie": "zstępujące wiotkie porażenie",
 "niewydolnosc_oddechowa": "niewydolność oddechowa",
 "meczliwosc": "męczliwość mięśni, poprawa po odpoczynku",
 "oslabienie_proksymalne": "osłabienie mięśni karku i obręczy",
 "bole_korzeniowe": "bóle korzeniowe",
 "bole_strzelajace": "bóle strzelające w plecach i nogach",
 "zaburzenia_czucia_glebokiego": "utrata czucia wibracji i ułożenia",
 "ataksja": "niezborność, chód na szerokiej podstawie",
 "chod_magnetyczny": "chód „magnetyczny”, stopy jak przyklejone do podłogi",
 "nietrzymanie_moczu": "nietrzymanie moczu lub zaburzenia oddawania moczu",
 "otepienie": "otępienie",
 "zaburzenia_wykonawcze": "zaburzenia funkcji wykonawczych i uwagi",
 "zaburzenia_pamieci": "zaburzenia pamięci",
 "zmiana_osobowosci": "zmiana osobowości i zachowania",
 "objawy_psychotyczne": "omamy, urojenia, dziwaczne zachowanie",
 "pobudzenie": "pobudzenie",
 "ruchy_mimowolne": "ruchy mimowolne twarzy i kończyn",
 "drzenie": "drżenie",
 "dystonia": "dystonia",
 "plasawica": "pląsawica",
 "slinienie": "ślinienie się",
 "parkinsonizm": "parkinsonizm",
 "chwiejnosc_autonomiczna": "wahania ciśnienia, tętna i temperatury",
 "hipotonia_ortostatyczna": "spadki ciśnienia przy wstawaniu, hipotermia",
 "goraczka": "gorączka",
 "bole_miesni": "bóle mięśni",
 "sztywnosc_karku": "sztywność karku",
 "rumien_wedrujacy": "rumień wędrujący",
 "objawy_zoladkowe": "nudności, wymioty, kurcze brzucha, biegunka",
 "zaparcia": "zaparcia",
 "bol_szyi_twarzy": "ból szyi i twarzy po jednej stronie",
 "szum_pulsacyjny": "szum pulsacyjny w uchu",
 "przemijajace_zaniewidzenie": "przemijające zaniewidzenie",
 "tarcza_zastoinowa": "obrzęk tarczy nerwu wzrokowego",
 "pierscien_kf": "pierścień Kaysera-Fleischera",
 "objawy_watrobowe": "zapalenie wątroby, żółtaczka",
 "zaburzenia_miesiaczkowania": "brak miesiączki, poronienia",
 "babinski": "objaw Babińskiego",
 "hiperrefleksja": "wygórowane odruchy",
 "zaburzenia_sluchu": "niedosłuch",
 "ubytki_pola_widzenia": "ubytki pola widzenia",
 "bol_napadowy_twarzy": "napadowy ból twarzy jak porażenie prądem",
 "znieczulenie_siodlowe": "znieczulenie siodłowe (krocze, pośladki)",
 "zatrzymanie_moczu": "zatrzymanie moczu",
 "bol_krzyza": "ból krzyża",
 "niedowlad_czterokonczynowy": "niedowład czterech kończyn",
 "swiatlowstret": "światłowstręt, nadwrażliwość na dźwięki",
 "aura": "przemijająca aura: błyski, zygzaki, mrowienie",
 "mrowienia": "mrowienie, drętwienie",
 "wstepujace_porazenie": "wstępujące wiotkie porażenie",
 "zniesione_odruchy": "zniesione odruchy ścięgniste",
 "spastycznosc": "spastyczność, wzmożone napięcie",
 "bol_oka": "ból oka przy poruszaniu nim",
 "nagly_poczatek": "nagły początek w ciągu sekund lub minut",
 "piorunujacy_bol": "piorunujący ból głowy, szczyt w sekundach",
 "wahania_dnia": "wahania stanu w ciągu godzin",
 "zaburzenia_snu": "odwrócony rytm snu i czuwania",
 "kaszel_katar": "kaszel, katar, ból gardła",
 "lzawienie": "łzawienie, zatkany nos po stronie bólu",
 "bol_oczodolu": "rozdzierający ból w okolicy oka",
 "bol_zeba": "ból zęba",
 "bol_nogi": "ból promieniujący pośladkiem do nogi poniżej kolana",
 "bol_nocny": "ból nasilony nocą lub nad ranem",
 "niedowlad_nog": "niedowład nóg",
 "rekawiczki_skarpetki": "zaburzenia czucia typu „rękawiczki i skarpetki”",
 "stopniowe_pogarszanie": "pogarszanie skokami, stopień po stopniu",
 "szum_uszny": "szum lub dzwonienie w uchu",
 "objaw_skrzyzowany": "objawy skrzyżowane: twarz po jednej, ciało po drugiej stronie",
 "poziom_czucia": "poziom zaburzeń czucia na tułowiu",
 "lhermitte": "prąd wzdłuż kręgosłupa przy pochyleniu głowy",
 "nagly_bol_plecow": "nagły ból pleców z opasującym uciskiem",
 "rozszczepienie_czucia": "utrata czucia bólu i temperatury przy zachowanym dotyku",
 "chromanie_zuchwy": "ból żuchwy przy żuciu",
 "tkliwosc_skroni": "tkliwość skroni i skóry głowy",
 "przygryzienie_jezyka": "przygryziony język, senność po napadzie",
 "ucisk_glowy": "obustronny, uciskający ból głowy",
 "bol_codzienny": "ból głowy prawie codziennie, często po przebudzeniu",
 "bol_przy_wstaniu": "ból głowy po wstaniu, który mija po położeniu się",
 "goraczka_podgoraczkowa": "stan podgorączkowy, chudnięcie, osłabienie",
 "omamy_wechowe": "omamy węchowe, dziwny zapach",
 "szczekoscisk": "szczękościsk",
 "bolesne_skurcze": "bolesne skurcze mięśni wywołane bodźcem",
 "wodowstret": "bolesne skurcze gardła przy próbie picia",
 "niedowlad_asymetryczny": "niesymetryczny wiotki niedowład bez zaburzeń czucia",
 "tkliwosc_kregoslupa": "tkliwość kręgosłupa przy opukiwaniu",
 "apatia": "obojętność lub utrata zahamowań",
 "omamy_wzrokowe": "wyraźne omamy wzrokowe",
 "upadki": "upadki, zwłaszcza do tyłu",
 "drzenie_zamiarowe": "drżenie przy ruchu i utrzymywaniu pozycji",
 "mioklonie": "mioklonie, zrywania mięśni",
 "zanik_miesni": "zanik mięśni, drżenia pęczkowe",
 "porazenie_spojrzenia": "trudność w patrzeniu w dół i w górę",
 "krzyk_przez_sen": "krzyk i ruchy podczas snu",
 "drzenie_spoczynkowe": "drżenie spoczynkowe jednej ręki",
 "sztywnosc_miesni": "sztywność mięśni, spowolnienie",
 "nawroty_oslabienia": "osłabienie narastające ponad 2 miesiące",
 "suchosc_poprawa": "siła poprawia się po krótkim wysiłku",
 "wysypka_powiek": "fioletowa wysypka powiek, grudki na stawach dłoni",
 "miotonia": "opóźnione rozluźnianie uścisku dłoni",
 "mrowienia_dloni": "mrowienie kciuka i dwóch palców, budzące w nocy",
 "opadajaca_stopa": "opadająca stopa",
 "niezgrabne_dlonie": "niezgrabne dłonie, trudność z guzikami",
 "chromanie_neurogenne": "ból nóg przy staniu i chodzeniu, ulga po pochyleniu",
 "bezbolesne_oparzenia": "bezbolesne oparzenia i skaleczenia dłoni",
 "bol_potylicy": "ból potylicy przy kaszlu i wysiłku",
 "mlekotok": "mlekotok, zmiany hormonalne",
 "niedosluch_jednostronny": "jednostronny postępujący niedosłuch",
 "uraz_glowy": "uraz głowy",
 "niepamiec": "niepamięć urazu",
 "przerwa_jasna": "przerwa przejaśnienia po urazie",
 "nierowne_zrenice": "nierówne źrenice",
 "poty_drzenie": "zimny pot, drżenie rąk, kołatanie serca",
 "trzepotanie_rak": "trzepotanie rąk (asterixis)",
 "zamglone_widzenie": "zamglone widzenie",
 "bol_brzucha": "kolkowy ból brzucha",
 "opadajaca_dlon": "opadająca dłoń",
 "zapach_alkoholu": "zapach alkoholu, zataczanie się",
 "drzenie_pecz": "drżenia pęczkowe",
 "niezgodnosc_objawow": "objawy zmienne, niezgodne z anatomią",
 "glosy": "głosy komentujące, urojenia",
 "zawroty_polozeniowe": "krótkie zawroty przy zmianie pozycji głowy",
 "zanik_klebu": "zanik kłębu kciuka",
 "bol_za_uchem": "ból za uchem przed porażeniem twarzy"
};

/* Rozpoznania, z którymi mylone są choroby z bazy, a które nie mają (jeszcze) własnego rekordu. */
window.CHOROBY_INNE = {
 "zapalenie_watroby": "Wirusowe, polekowe lub alkoholowe zapalenie wątroby"
};

window.CHOROBY = [
 {
  "id": "tlenek_wegla",
  "nazwa": "Zatrucie tlenkiem węgla",
  "kategoria": "toksyny",
  "grupa": "metaboliczne",
  "skrot": "Bezwonny gaz z wadliwych pieców i spalin wypiera tlen z hemoglobiny. Daje niespecyficzne objawy „grypowe”, często u kilku domowników naraz, a pulsoksymetr pokazuje fałszywie prawidłową saturację.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zawroty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dusznosc_wysilkowa",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "bol_w_klatce",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "omdlenie",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "otepienie",
    "czestosc": "rzadko",
    "od": "tygodnie"
   },
   {
    "id": "parkinsonizm",
    "czestosc": "rzadko",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "karboksyhemoglobina": "Rozstrzyga: karboksyhemoglobina (COHb) w CO-oksymetrze, wystarczy krew żylna. Ból głowy i nudności mogą się zaczynać przy 10–20%, powyżej 20% zawroty, osłabienie i kłopoty z koncentracją, powyżej 30% duszność wysiłkowa i splątanie, a śpiączka i zgon zwykle powyżej 60%.",
   "pulsoksymetr": "Fałszywie prawidłowy wynik: zwykły pulsoksymetr nie odróżnia karboksyhemoglobiny od oksyhemoglobiny.",
   "gazometria": "Sama nie wystarcza do rozpoznania: wysycenie wyliczone z rozpuszczonego tlenu nie zależy od COHb. Wskazówką może być kwasica metaboliczna.",
   "ekg": "Przy bólu w klatce piersiowej.",
   "tk_mr": "TK lub MR głowy przy objawach neurologicznych."
  },
  "slady": [
   "kilku domowników z tego samego, ogrzewanego mieszkania ma „grypę”",
   "piecyk gazowy, piec, termy lub kocioł z niesprawnym odprowadzeniem spalin",
   "piec na drewno, węgiel drzewny lub naftę w zamkniętym pomieszczeniu",
   "samochód lub silnik pracujący w zamkniętym garażu",
   "pożar w domu",
   "brak czujnika tlenku węgla"
  ],
  "mylona_z": [
   "infekcja_wirusowa"
  ],
  "pulapki": [
   "pulsoksymetr pokazuje prawidłową saturację",
   "prawidłowy poziom COHb nie wyklucza zatrucia: spada po odcięciu źródła, szczególnie po tlenie podanym w karetce",
   "zimą objawy łatwo wziąć za infekcję wirusową",
   "hydroksykobalamina (lek na cyjanki) zaburza pomiar COHb",
   "przy pożarze może współistnieć oparzenie dróg oddechowych"
  ],
  "leczenie": {
   "dobre": [
    "odcięcie od źródła gazu",
    "100% tlen przez maskę z rezerwuarem",
    "leczenie podtrzymujące",
    "rozważenie tlenu hiperbarycznego: utrata przytomności (nawet krótka), zaburzenia świadomości, utrzymujący się ból w klatce, powikłania krążeniowo-oddechowe, COHb powyżej 25%, ciąża (dowody są coraz bardziej sporne)",
    "konsultacja z ośrodkiem toksykologicznym",
    "przegląd i wentylacja źródeł spalania, czujnik tlenku węgla przed powrotem do domu"
   ],
   "zle": [
    "rozpoznanie infekcji wirusowej i wypis bez oznaczenia COHb",
    "uspokojenie się prawidłową saturacją z pulsoksymetru"
   ]
  },
  "przebieg": "Okres półtrwania tlenku węgla wynosi około 4,5 godziny przy oddychaniu powietrzem, około 1,5 godziny na 100% tlenie i około 20 minut w komorze hiperbarycznej. Po ciężkim zatruciu po dniach lub tygodniach mogą pojawić się objawy neuropsychiatryczne (otępienie, psychoza, parkinsonizm, pląsawica, zaburzenia pamięci) i zostać na stałe. To jedno z najczęstszych śmiertelnych zatruć.",
  "ciekawostka": "Zwykły pulsoksymetr myli karboksyhemoglobinę z utlenowaną hemoglobiną, dlatego ciężko zatruty chory może mieć na ekranie prawidłową saturację.",
  "zrodla": [
   {
    "tytul": "Carbon Monoxide Poisoning (G.F. O'Malley, R. O'Malley)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Electroencephalography",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography-eeg",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Splątanie widać w planowaniu zegara, nie w kresce. Po leczeniu powtórz rysunek i porównaj.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 5,
       "drz": 0.12
      },
      "zg": {
       "uklad": "sciesk",
       "wsk": "zle",
       "kolo": 0.4
      },
      "op": "Spirala prawie prawidłowa. W zegarze cyfry ściśnięte, wskazówki pokazują dziesiątkę i jedenastkę zamiast godziny 11:10."
     }
    }
   },
   {
    "b": "eeg",
    "t": "Wolne, wysokie fale towarzyszą encefalopatii i zaburzeniom przytomności. Nie wskazują przyczyny: rozstrzyga karboksyhemoglobina.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography-eeg",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ],
  "szkodzi": [
   {
    "id": "powrot",
    "b": "Powrót do mieszkania przed usunięciem źródła",
    "t": "Kto mieszka w tym samym miejscu, truje się tym samym gazem. Bez usunięcia źródła zatrucie wraca.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning"
   }
  ],
  "nagle": [
   {
    "n": "Utrata przytomności kolejnego domownika",
    "t": "Przy wyższych stężeniach dochodzi do omdlenia, drgawek i śpiączki.",
    "rob": "Wynieść z pomieszczenia na świeże powietrze, wezwać pomoc, podać 100% tlen.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning"
   }
  ]
 },
 {
  "id": "neuroborelioza",
  "nazwa": "Neuroborelioza",
  "kategoria": "zakazenia",
  "grupa": "infekcje",
  "skrot": "Zajęcie układu nerwowego w boreliozie przenoszonej przez kleszcze: limfocytowe zapalenie opon, porażenie nerwu twarzowego (także obustronne) i bóle korzeniowe, zwykle tygodnie lub miesiące po rumieniu.",
  "objawy": [
   {
    "id": "rumien_wedrujacy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "bole_miesni",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "porazenie_twarzowe",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "porazenie_twarzowe_obustronne",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "bole_korzeniowe",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "plasawica",
    "czestosc": "rzadko",
    "od": "tygodnie"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "serologia": "We wczesnej chorobie rozpoznanie jest kliniczne; przy powikłaniach neurologicznych pomaga serologia: IgM w ostrej fazie i IgG po 2 tygodniach. Dodatni test przesiewowy potwierdza się drugim testem lub Western blot. Same prążki IgM długo po ekspozycji to często wynik fałszywie dodatni.",
   "plyn": "Limfocytowa pleocytoza (w zapaleniu opon około 100 komórek/µl). PCR z płynu jest często dodatni, gdy płyn jest zajęty.",
   "posiewy": "Posiewy płynu i krwi służą głównie wykluczeniu innych zakażeń."
  },
  "slady": [
   "ukłucie kleszcza (nimfy są małe i często niezauważone)",
   "chodzenie po lesie i wysokiej trawie: grzyby, jagody, praca w lesie",
   "początek latem lub wczesną jesienią",
   "rumień, który rozszerzał się kilka tygodni wcześniej",
   "pies domowy też może chorować"
  ],
  "mylona_z": [
   "porazenie_bella",
   "wirusowe_zapalenie_opon",
   "kleszczowe_zapalenie_mozgu"
  ],
  "pulapki": [
   "porażenie nerwu twarzowego w boreliozie może być obustronne, samoistne porażenie Bella zwykle nie",
   "samo podwyższone IgG oznacza przebytą ekspozycję, nie aktywną chorobę",
   "serokonwersja bywa późna albo nie następuje po wcześniejszym antybiotyku",
   "wielu chorych z niecharakterystycznymi objawami w rejonie endemicznym nie ma boreliozy"
  ],
  "leczenie": {
   "dobre": [
    "antybiotyk dobrany do postaci: w zapaleniu opon i zapaleniu korzeni dożylnie (ceftriakson, cefotaksym lub penicylina G), w izolowanym porażeniu nerwu twarzowego doustnie",
    "NLPZ objawowo"
   ],
   "zle": [
    "przedłużanie antybiotykoterapii w zespole poboreliozowym (nie pomaga)",
    "doksycyklina u dzieci poniżej 8 lat",
    "usuwanie kleszcza wazeliną, alkoholem, zapałką albo przez zgniecenie"
   ]
  },
  "przebieg": "Objawy neurologiczne pojawiają się u około 15% chorych, w ciągu tygodni do miesięcy od rumienia. Trwają zwykle miesiącami i najczęściej całkowicie ustępują po leczeniu. Po latach może rozwinąć się przewlekła polineuropatia albo subtelna encefalopatia z zaburzeniami nastroju, pamięci i snu.",
  "ciekawostka": "Obustronne porażenie nerwu twarzowego jest rzadkie samo w sobie, więc od razu każe pytać o kleszcza.",
  "zrodla": [
   {
    "tytul": "Lyme Disease (L.M. Bush, M.T. Vazquez-Pertejo)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/spirochetes/lyme-disease",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Porażenie nerwu twarzowego nie psuje rysunku: przy zapaleniu opon bez zajęcia mózgu obie próby wypadają dobrze.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 11
      },
      "zg": {
       "kolo": 0.15
      },
      "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
     }
    }
   },
   {
    "b": "opony",
    "t": "Sztywność karku wskazuje na zajęcie opon. Ujemny Kernig i Brudziński niczego nie wykluczają: Kernig jest najmniej czuły.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 0,
      "brudz": 0
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "lp_bez_tk",
    "b": "Punkcja lędźwiowa bez obrazu głowy",
    "t": "Przy tarczy zastoinowej albo objawach ogniskowych najpierw TK lub MR: zmiana uciskająca mózg grozi wgłobieniem po nakłuciu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   }
  ],
  "nagle": [
   {
    "n": "Blok serca",
    "t": "Zapalenie mięśnia sercowego zdarza się u około 8% chorych, w ciągu tygodni od rumienia, i może dać blok przedsionkowo-komorowy, także całkowity.",
    "rob": "EKG u każdego chorego z omdleniem. W całkowitym bloku czasowa stymulacja serca i antybiotyk dożylnie.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/spirochetes/lyme-disease"
   }
  ]
 },
 {
  "id": "kleszczowe_zapalenie_mozgu",
  "nazwa": "Kleszczowe zapalenie mózgu",
  "kategoria": "zakazenia",
  "grupa": "infekcje",
  "skrot": "Wirusowe zakażenie przenoszone przez kleszcze albo niepasteryzowane mleko. Typowo przebiega dwufazowo: najpierw „grypa”, kilka dni spokoju, potem zapalenie opon, mózgu lub rdzenia.",
  "objawy": [
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bole_miesni",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "splatanie",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "tygodnie"
   },
   {
    "id": "bole_korzeniowe",
    "czestosc": "rzadko",
    "od": "tygodnie"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "rzadko",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "przeciwciala": "Swoiste IgM w płynie mózgowo-rdzeniowym i/lub surowicy (ELISA). Pojawiają się 0–6 dni od początku objawów i zwykle są już obecne w fazie neurologicznej. IgM mogą się utrzymywać do 10 miesięcy, a IgG reagują krzyżowo z innymi flawiwirusami: wynik ocenia się razem z historią szczepień.",
   "pcr": "Może pomóc we wczesnej fazie.",
   "plyn": "Jak w wirusowym zapaleniu mózgu: limfocytowa pleocytoza, prawidłowa glukoza, lekko podwyższone białko."
  },
  "slady": [
   "ukłucie kleszcza w lesie albo na skraju lasu",
   "praca lub wypoczynek na zewnątrz: grzyby, jagody, las, gospodarstwo",
   "niepasteryzowane mleko lub ser (zakażenie pokarmowe, wylęganie około 4 dni)",
   "brak szczepienia",
   "szczyt zachorowań w kwietniu–maju i wrześniu–październiku"
  ],
  "mylona_z": [
   "infekcja_wirusowa",
   "wirusowe_zapalenie_opon",
   "neuroborelioza",
   "opryszczkowe_zapalenie_mozgu"
  ],
  "pulapki": [
   "chory nie pamięta ukłucia, bo zaraził się mlekiem",
   "pierwsza faza wygląda jak grypa i mija",
   "u około dwóch trzecich zakażonych przebieg jest bezobjawowy",
   "przed fazą neurologiczną przeciwciał może jeszcze nie być",
   "serologię zaburza wcześniejsze szczepienie"
  ],
  "leczenie": {
   "dobre": [
    "hospitalizacja i leczenie podtrzymujące (nie ma swoistego leku przeciwwirusowego)",
    "acyklowir dożylnie do czasu wykluczenia opryszczkowego zapalenia mózgu",
    "profilaktyka: szczepienie (najskuteczniejsza), repelenty, odzież ochronna, oglądanie skóry po spacerze, unikanie niepasteryzowanego nabiału w rejonach ryzyka"
   ],
   "zle": [
    "wstrzymanie acyklowiru do wyników badań, gdy nie wykluczono opryszczkowego zapalenia mózgu"
   ]
  },
  "przebieg": "Faza pierwsza trwa około 5 dni (2–10), potem przez około 7 dni (1–33) chory czuje się dobrze. W podtypie europejskim drugą, neurologiczną fazę ma tylko 20–30% chorych. U dorosłych po czterdziestce częściej rozwija się zapalenie mózgu, po sześćdziesiątce rośnie śmiertelność. W podtypie europejskim umiera 0,5–2% chorych, a ciężkie następstwa neurologiczne ma do 10%.",
  "ciekawostka": "Choroba bywa dwufazowa: najpierw „grypa”, potem kilka dni spokoju i dopiero wtedy mózg.",
  "zrodla": [
   {
    "tytul": "Factsheet on tick-borne encephalitis (TBE) for health professionals",
    "wydawca": "ECDC",
    "aktualizacja": "2024-01-22",
    "url": "https://www.ecdc.europa.eu/en/tick-borne-encephalitis/facts/factsheet",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Encephalitis (R.S. Klein)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zapalenie mózgu z zaburzeniem uwagi: chory zaczyna i porzuca zadanie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 17,
       "atak": 0.35,
       "drz": 0.25
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "brak",
       "kolo": 0.7
      },
      "op": "Spirala chwiejna. Zegar niedokończony: brakuje połowy cyfr i wskazówek."
     }
    }
   },
   {
    "b": "opony",
    "t": "Zapalenie opon: kark sztywny, bolesne prostowanie kolana, odruchowe zgięcie nóg przy przyginaniu głowy.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 1,
      "brudz": 1
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "lp_bez_tk",
    "b": "Punkcja lędźwiowa bez obrazu głowy",
    "t": "Przy tarczy zastoinowej albo objawach ogniskowych najpierw TK lub MR: zmiana uciskająca mózg grozi wgłobieniem po nakłuciu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   }
  ],
  "nagle": [
   {
    "n": "Napad drgawkowy",
    "t": "Zapaleniu mózgu często towarzyszą napady.",
    "rob": "Rozluźnić ubranie, podłożyć coś miękkiego pod głowę, ułożyć na boku. Nic nie wkładać do ust.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders"
   }
  ]
 },
 {
  "id": "anty_nmdar",
  "nazwa": "Zapalenie mózgu z przeciwciałami przeciw receptorowi NMDA",
  "kategoria": "autoimmunologiczne",
  "grupa": "zapalne",
  "skrot": "Autoimmunologiczne zapalenie mózgu młodych ludzi, częściej kobiet. Zaczyna się jak ostra psychoza, po 10–20 dniach dochodzą ruchy mimowolne, wahania ciśnienia i tętna oraz utrata przytomności. U części kobiet przyczyną jest potworniak jajnika.",
  "objawy": [
   {
    "id": "objawy_psychotyczne",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "ruchy_mimowolne",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "chwiejnosc_autonomiczna",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "spiaczka",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "przeciwciala": "Przeciwciała przeciw receptorowi NMDA najlepiej badać jednocześnie w krwi i płynie mózgowo-rdzeniowym. Leczenie zaczyna się po wykryciu przeciwciał w płynie i wykluczeniu innych przyczyn, zwłaszcza zakażeń; część ośrodków leczy już na podstawie obrazu klinicznego, czekając na wynik.",
   "obrazowanie_miednicy": "Po rozpoznaniu szuka się guza: obrazowanie miednicy i całego ciała. Około 30% kobiet, zwłaszcza w wieku 20–35 lat, ma guz, najczęściej potworniaka jajnika.",
   "mr_plyn": "MR i badanie płynu wykonuje się, żeby wykluczyć wirusowe, zwłaszcza opryszczkowe, zapalenie mózgu."
  },
  "slady": [
   "młoda kobieta, wcześniej zdrowa psychicznie",
   "pierwsza hospitalizacja na oddziale psychiatrycznym",
   "przebyte opryszczkowe zapalenie mózgu kilka tygodni wcześniej",
   "objawy narastają w ciągu 1–4 tygodni"
  ],
  "mylona_z": [
   "psychoza",
   "opryszczkowe_zapalenie_mozgu",
   "kleszczowe_zapalenie_mozgu"
  ],
  "pulapki": [
   "chorzy trafiają najpierw do psychiatry",
   "choroba może naśladować wirusowe zapalenie mózgu",
   "około 40% chorych ma mniej niż 18 lat",
   "na początku leczenia może nie być żadnej poprawy u chorych, którzy w końcu dobrze zareagują"
  ],
  "leczenie": {
   "dobre": [
    "immunoterapia pierwszego rzutu: steroidy, plazmafereza, rzadziej immunoglobuliny",
    "usunięcie guza, jeśli jest",
    "drugi rzut przy braku poprawy: rytuksymab, czasem cyklofosfamid",
    "acyklowir do czasu wykluczenia opryszczkowego zapalenia mózgu"
   ],
   "zle": [
    "leczenie wyłącznie psychiatryczne bez szukania przyczyny organicznej",
    "pominięcie poszukiwania guza jajnika po rozpoznaniu"
   ]
  },
  "przebieg": "Szybkie leczenie daje większości chorych dobrą szansę na znaczną poprawę, ale powrót do zdrowia jest powolny: wielu chorych spędza miesiące w szpitalu, część na intensywnej terapii pod respiratorem. Do pracy wracają zwykle po roku lub dwóch, a większość ma potem mniej lub bardziej wyraźne kłopoty z pamięcią, nastrojem albo zachowaniem.",
  "ciekawostka": "Wielu chorych trafia najpierw na psychiatrię, bo pierwsze są omamy i dziwaczne zachowanie, a dopiero potem napady i ruchy mimowolne.",
  "zrodla": [
   {
    "tytul": "NMDAR-antibody encephalitis, FS057V5 (S. Irani, rec. S. Binks)",
    "wydawca": "Encephalitis International",
    "aktualizacja": "2022-12",
    "url": "https://www.encephalitis.info/wp-content/uploads/2023/11/FS057V5-NMDAR-antibody-encephalitis.pdf",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Encephalitis (R.S. Klein)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Electroencephalography",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography-eeg",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Benefits and Risks (MRI)",
    "wydawca": "U.S. Food and Drug Administration",
    "aktualizacja": "",
    "url": "https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Neuroleptic Malignant Syndrome",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-11",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Pobudzenie i zaburzenia pamięci rozbijają plan rysunku. Rysunek jest schematem, nie obrazem swoistym dla tej choroby.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 23,
       "atak": 0.55
      },
      "zg": {
       "uklad": "poza",
       "wsk": "zle",
       "kolo": 1
      },
      "op": "Spirala traci kształt. Cyfry zegara rozrzucone, część poza tarczą."
     }
    }
   },
   {
    "b": "eeg",
    "t": "Zwolnienie zapisu towarzyszy encefalopatii, a ostre fale są nieswoiste. EEG nie rozpoznaje tej choroby: robią to przeciwciała.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography-eeg",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   }
  ],
  "szkodzi": [
   {
    "id": "mr_pobudzenie",
    "b": "Rezonans u pobudzonej chorej bez anestezjologa",
    "t": "W tunelu trzeba leżeć nieruchomo. Sedacja może spowolnić oddech i obniżyć ciśnienie, dlatego wymaga nadzoru.",
    "zrodlo": "https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks"
   },
   {
    "id": "neuroleptyk",
    "b": "Kolejne dawki leku przeciwpsychotycznego",
    "t": "Leki przeciwpsychotyczne mogą wywołać złośliwy zespół neuroleptyczny: gorączkę, sztywność mięśni, zaburzenia świadomości.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome"
   }
  ],
  "nagle": [
   {
    "n": "Uogólniony napad drgawkowy",
    "t": "Napady należą do typowych objawów tej choroby.",
    "rob": "Ułożyć na boku, ochronić głowę, rozluźnić ubranie i liczyć czas. Nic nie wkładać do ust.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders"
   }
  ]
 },
 {
  "id": "wernicke",
  "nazwa": "Encefalopatia Wernickego",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Ostry niedobór tiaminy (witaminy B1): splątanie, oczopląs, porażenia ruchów gałek i niezborność. Nie tylko u alkoholików: także po operacjach bariatrycznych, przy uporczywych wymiotach i głodzeniu. Leczenie: tiamina natychmiast, przed glukozą.",
  "objawy": [
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oczoplas",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zrenice_leniwe",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "hipotonia_ortostatyczna",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czesto",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "krew": "Jeśli to możliwe, tiaminę w pełnej krwi (HPLC) oznacza się przed jej podaniem, ale nie czeka się na wynik. Glukoza, morfologia, próby wątrobowe, gazometria i toksykologia służą wykluczeniu innych przyczyn.",
   "mr": "Czasem symetryczne zmiany wokół III komory, wodociągu i IV komory: wzgórza, ciała suteczkowate, blaszka pokrywy, istota szara okołowodociągowa. Bardziej przydatny u chorych, którzy nie piją.",
   "plyn_eeg": "Bez charakterystycznych zmian. Rozpoznanie jest kliniczne."
  },
  "slady": [
   "ciężki alkoholizm",
   "operacja bariatryczna (np. omijanie żołądka)",
   "tygodnie wymiotów, głodzenie, niedożywienie",
   "dializy, nowotwór, zaawansowane zakażenie HIV",
   "kroplówki z glukozą podane przed tiaminą"
  ],
  "mylona_z": [
   "upojenie_alkoholowe",
   "udar_pnia"
  ],
  "pulapki": [
   "nie ma swoistego badania, rozpoznanie opiera się na podejrzeniu",
   "glukoza podana niedożywionemu przed tiaminą może wywołać chorobę",
   "nie dotyczy tylko alkoholików",
   "nie każdy niedożywiony alkoholik zachoruje, więc brak choroby u innych pijących nic nie wyklucza"
  ],
  "leczenie": {
   "dobre": [
    "tiamina pozajelitowo natychmiast, razem z innymi witaminami z grupy B",
    "tiamina przed glukozą u każdego niedożywionego",
    "wyrównanie magnezu, nawodnienie, elektrolity",
    "po operacji bariatrycznej tiamina także po wypisie (przez 6 miesięcy)",
    "abstynencja od alkoholu"
   ],
   "zle": [
    "kroplówka z glukozą przed podaniem tiaminy",
    "odkładanie tiaminy do wyniku badań albo rezonansu"
   ]
  },
  "przebieg": "Po wczesnym podaniu tiaminy objawy oczne zwykle cofają się w ciągu doby. Niezborność i splątanie mogą trwać od dni do miesięcy, a zaburzenia pamięci i uczenia się nie zawsze ustępują. Bez leczenia umiera około 20% chorych, a u 80% przeżywających rozwija się zespół Korsakowa. W jednym badaniu wśród leczonych zmarło około 3%, a zespół Korsakowa wystąpił u około 17%.",
  "ciekawostka": "Pełna triada (splątanie, oczy, chód) wcale nie musi wystąpić. Czekanie na nią kosztuje pamięć.",
  "zrodla": [
   {
    "tytul": "Wernicke Encephalopathy (M. Khan, A. Semaan)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/wernicke-encephalopathy",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Thiamine Deficiency",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/thiamin-deficiency",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Metabolic and Bariatric Surgery",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nutritional-disorders/obesity-and-the-metabolic-syndrome/metabolic-and-bariatric-surgery",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Syncope",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2024-08",
    "url": "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Niezborność rozchwiewa kreskę, a splątanie psuje zegar.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 29,
       "atak": 0.8
      },
      "zg": {
       "uklad": "sciesk",
       "wsk": "brak",
       "kolo": 0.8
      },
      "op": "Spirala faluje szeroko, zwoje się krzyżują. Zegar z krzywą tarczą, cyfry ściśnięte, bez wskazówek."
     }
    }
   },
   {
    "b": "chod",
    "t": "Chód na szerokiej podstawie, powolny, krótkimi krokami.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/wernicke-encephalopathy",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "glukoza_przed",
    "b": "Długi wlew glukozy przed podaniem tiaminy",
    "t": "Tiamina jest potrzebna do spalania glukozy. Przedłużony wlew glukozy u niedożywionego może wywołać albo nasilić objawy; po jednorazowym podaniu zdarza się to rzadko.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/wernicke-encephalopathy"
   }
  ],
  "nagle": [
   {
    "n": "Omdlenie przy wstawaniu",
    "t": "Choroba uszkadza układ autonomiczny: zdarzają się spadki ciśnienia po wstaniu, omdlenia i hipotermia.",
    "rob": "Położyć płasko, unieść nogi, sprawdzić tętno i cukier. Nie sadzać i nie stawiać zbyt szybko.",
    "zrodlo": "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope"
   }
  ]
 },
 {
  "id": "wilson",
  "nazwa": "Choroba Wilsona",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Wrodzone zaburzenie wydalania miedzi, która gromadzi się w wątrobie, mózgu i rogówce. U młodego człowieka daje drżenie, dystonię, zaburzenia mowy albo zmianę zachowania. Pierścień Kaysera-Fleischera widać w lampie szczelinowej.",
  "objawy": [
   {
    "id": "objawy_watrobowe",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "drzenie",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "dystonia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "plasawica",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "slinienie",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "pierscien_kf",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zaburzenia_miesiaczkowania",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "lampa_szczelinowa": "Pierścień Kaysera-Fleischera: złoty, złotozielony lub brązowozielony pierścień na obwodzie rogówki, w błonie Descemeta. Przy podejrzeniu choroby badanie jest obowiązkowe.",
   "ceruloplazmina": "Zwykle obniżona, ale bywa prawidłowa; niska także u nosicieli i w innych chorobach wątroby. Niska ceruloplazmina z pierścieniem Kaysera-Fleischera przesądza o rozpoznaniu, a poziom poniżej 5 mg/dl silnie sugeruje chorobę niezależnie od objawów.",
   "miedz_w_moczu": "Dobowe wydalanie miedzi: prawidłowo do 30 µg na dobę, w chorobie Wilsona zwykle ponad 100 µg na dobę.",
   "krew": "Aminotransferazy często podwyższone. Miedź w surowicy bywa wysoka, prawidłowa albo niska, więc niewiele mówi.",
   "biopsja_watroby": "Ilościowe oznaczenie miedzi w wątrobie, gdy inne badania są niejednoznaczne.",
   "genetyka": "Badanie genu ATP7B u krewnych, jeśli dostępne."
  },
  "slady": [
   "wiek poniżej 40 lat i niewyjaśnione objawy wątrobowe, neurologiczne lub psychiczne",
   "rodzeństwo, rodzic lub kuzyn z chorobą Wilsona albo chorobą wątroby",
   "od dawna podwyższone próby wątrobowe bez przyczyny",
   "u kobiety brak miesiączki albo powtarzające się poronienia"
  ],
  "mylona_z": [
   "psychoza",
   "drzenie_samoistne",
   "zapalenie_watroby"
  ],
  "pulapki": [
   "prawidłowa ceruloplazmina nie wyklucza choroby",
   "miedź w surowicy jest niewiarygodna",
   "penicylamina może przejściowo nasilić objawy neurologiczne",
   "pierścień Kaysera-Fleischera zdarza się też w niektórych cholestatycznych chorobach wątroby",
   "u niemowląt przed ukończeniem roku nie bada się ceruloplazminy (fizjologicznie niska)"
  ],
  "leczenie": {
   "dobre": [
    "dożywotnie leczenie niezależnie od objawów: penicylamina albo trientyna",
    "dieta uboga w miedź (bez wątróbki, nerkowców, skorupiaków, grzybów, kakao)",
    "sól cynku, gdy chelatory nie są tolerowane, i w leczeniu podtrzymującym",
    "sprawdzenie miedzi w wodzie pitnej",
    "przeszczep wątroby w piorunującej niewydolności wątroby",
    "badanie rodzeństwa, rodziców i kuzynów"
   ],
   "zle": [
    "przerwanie leczenia",
    "penicylamina albo trientyna przyjmowane jednocześnie z cynkiem",
    "suplementy witaminowo-mineralne zawierające miedź"
   ]
  },
  "przebieg": "Objawy zwykle zaczynają się między 5. a 35. rokiem życia. U około połowy chorych pierwsze jest zapalenie wątroby, u około 40% (zwłaszcza młodych dorosłych) objawy neurologiczne lub psychiczne. Rokowanie jest zwykle dobre, jeśli leczenie zacznie się przed zaawansowaniem choroby. Nieleczona choroba kończy się zgonem, zwykle przed 30. rokiem życia.",
  "ciekawostka": "Miedź odkłada się na brzegu rogówki i tworzy pierścień, który widać w lampie szczelinowej.",
  "zrodla": [
   {
    "tytul": "Wilson Disease (L.E. Johnson)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-05",
    "url": "https://www.msdmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Tremor",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/tremor",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Antipsychotic Medications",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/schizophrenia-and-related-disorders/antipsychotic-medications",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How To Do Abdominal Thrusts and Back Blows in the Conscious Adult or Child Who Is Choking",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/critical-care-medicine/how-to-do-basic-airway-procedures/how-to-do-abdominal-thrusts-and-back-blows-in-the-conscious-adult-or-child-who-is-choking",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Drżenie widać w kresce, a układ cyfr jest dobry. U młodej osoby z drżeniem zbadaj miedź i rogówkę.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/tremor",
    "bed": {
     "rys": {
      "sp": {
       "seed": 31,
       "drz": 0.95
      },
      "zg": {
       "drz": 0.9,
       "kolo": 0.3
      },
      "op": "Spirala cała w regularnych ząbkach: wyraźne drżenie. Zegar rozplanowany dobrze, ale kreska drży."
     }
    }
   },
   {
    "b": "woda",
    "t": "Zaburzenia połykania i ślinienie się należą do obrazu neurologicznej postaci choroby.",
    "zrodlo": "https://www.msdmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "neuroleptyk_ruch",
    "b": "Lek przeciwpsychotyczny na zmianę zachowania",
    "t": "Leki przeciwpsychotyczne mogą same wywołać dystonię, sztywność i drżenie, czyli nasilić to, co już robi choroba.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/schizophrenia-and-related-disorders/antipsychotic-medications"
   }
  ],
  "nagle": [
   {
    "n": "Zadławienie",
    "t": "Zaburzenia połykania należą do obrazu neurologicznej postaci choroby. Zadławiony nie mówi, nie kaszle i łapie się za gardło.",
    "rob": "Uderzenia między łopatki i uciśnięcia nadbrzusza. Gdy chory może kaszleć i mówić, nie przeszkadzać mu.",
    "zrodlo": "https://www.msdmanuals.com/professional/critical-care-medicine/how-to-do-basic-airway-procedures/how-to-do-abdominal-thrusts-and-back-blows-in-the-conscious-adult-or-child-who-is-choking"
   }
  ]
 },
 {
  "id": "zakrzepica_zatok",
  "nazwa": "Zakrzepica żył i zatok żylnych mózgu",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Zakrzep w żyłach lub zatokach opony twardej, najczęściej u młodych kobiet (antykoncepcja, ciąża, połóg, odwodnienie). Narastający ból głowy, napady, objawy ogniskowe, zawał żylny niepasujący do zakresu tętnicy. Podstawą leczenia jest antykoagulacja.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "afazja",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "tarcza_zastoinowa",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "szum_pulsacyjny",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "tk_mr": "Rozpoznanie zwykle stawia się w TK lub MR: zawał, który nie pasuje do zakresu unaczynienia tętnicy. Wenografia MR bywa pomocna, a angiografia jest potrzebna tylko przy wątpliwościach.",
   "d_dimer": "Wysoki D-dimer koreluje z rozległością zakrzepu i ostrym początkiem, ale prawidłowy nie wyklucza zakrzepicy przy pasującym obrazie.",
   "krew": "Morfologia (płytki: kontrola przy heparynie), przeciwciała antyfosfolipidowe, badania w kierunku trombofilii, białko w moczu, próby wątrobowe."
  },
  "slady": [
   "doustna antykoncepcja hormonalna",
   "ciąża albo połóg",
   "odwodnienie, np. po długim wysiłku",
   "zapalenie ucha, wyrostka sutkowatego lub zatok",
   "trombofilia w rodzinie albo wcześniejsza zakrzepica",
   "nowotwór, choroba zapalna jelit, toczeń"
  ],
  "mylona_z": [
   "udar_tetniczy",
   "guz_mozgu",
   "idiopatyczne_nadcisnienie",
   "zapalenie_opon",
   "migrena"
  ],
  "pulapki": [
   "prawidłowy D-dimer nie wyklucza zakrzepicy",
   "ból głowy może być jedynym objawem i wyprzedzać udar o tygodnie",
   "większość chorych zgłasza się po ponad 48 godzinach, ból zwykle narasta, a tylko czasem jest nagły",
   "izolowane nadciśnienie śródczaszkowe może kryć zakrzepicę zatoki"
  ],
  "leczenie": {
   "dobre": [
    "antykoagulacja jako podstawa leczenia, pełna dawka przez co najmniej 3 miesiące",
    "doustny antykoagulant (DOAC) albo warfaryna, wyniki porównywalne",
    "leczenie przyczyny (zakażenie, odwodnienie) i napadów",
    "leczenie wewnątrznaczyniowe tylko przy szybkim pogorszeniu mimo antykoagulacji"
   ],
   "zle": [
    "rozpoznanie migreny i wypis na podstawie prawidłowego D-dimeru",
    "heparyna bez kontroli płytek, gdy możliwa jest małopłytkowość"
   ]
  },
  "przebieg": "Odpowiada za około 0,5% udarów, a kobiety chorują trzy razy częściej niż mężczyźni. U 85% chorych jest znany czynnik ryzyka, często kilka naraz. Całkowicie zdrowieje 57–86% chorych, umiera 5,5–18%, a ciężką trwałą niepełnosprawność ma 6–10%. Mimo antykoagulacji około 12% ma nawrót. Gorzej rokują: podeszły wiek, zaburzenia świadomości, GCS poniżej 9, zakażenie OUN, nowotwór i hiperglikemia przy przyjęciu.",
  "ciekawostka": "Zawał żylny nie trzyma się granic tętnic. To jedna z pierwszych wskazówek na obrazie.",
  "zrodla": [
   {
    "tytul": "Intracranial venous thrombosis (P. Vincent)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2024-12-23",
    "url": "https://patient.info/doctor/neurology/intracranial-venous-thrombosis",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Aphasia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/aphasia",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zależy od miejsca zawału żylnego: ognisko w półkuli może zabrać połowę pola widzenia albo uwagi.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 37
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "dobre",
       "kolo": 0.2
      },
      "op": "Spirala prawidłowa. W zegarze brakuje cyfr po jednej stronie."
     }
    }
   },
   {
    "b": "karty",
    "t": "Afazja bywa objawem ogniskowym zakrzepicy. Przy nazywaniu chory opisuje przedmiot zamiast podać nazwę.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/aphasia",
    "bed": {
     "mowa": {
      "afazja": "nazywanie"
     }
    }
   },
   {
    "b": "pole",
    "t": "Niedowidzenie połowicze: ta sama strona pola w obu oczach.",
    "zrodlo": "https://patient.info/doctor/neurology/intracranial-venous-thrombosis",
    "bed": {
     "pole": {
      "typ": "polowicze_P"
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "lp_bez_tk",
    "b": "Punkcja lędźwiowa bez obrazu głowy",
    "t": "Przy tarczy zastoinowej albo objawach ogniskowych najpierw TK lub MR: zmiana uciskająca mózg grozi wgłobieniem po nakłuciu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   }
  ],
  "nagle": [
   {
    "n": "Obrzęk mózgu",
    "t": "Zastój żylny podnosi ciśnienie śródczaszkowe; pogorszenie bywa szybkie.",
    "rob": "Zabezpieczyć oddech, pilny obraz, neurochirurg. Bez punkcji, dopóki nie ma obrazu.",
    "zrodlo": "https://patient.info/doctor/neurology/intracranial-venous-thrombosis"
   }
  ]
 },
 {
  "id": "rozwarstwienie_szyjnej",
  "nazwa": "Rozwarstwienie tętnicy szyjnej wewnętrznej",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Rozdarcie ściany tętnicy szyjnej, ważna przyczyna udaru u młodych. Ból szyi, twarzy i głowy po jednej stronie, często z zespołem Hornera (opadnięta powieka, wąska źrenica), może wyprzedzać udar.",
  "objawy": [
   {
    "id": "bol_szyi_twarzy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "opadanie_powiek",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zwezona_zrenica",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "przemijajace_zaniewidzenie",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "szum_pulsacyjny",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "omdlenie",
    "czestosc": "rzadko",
    "od": "godziny"
   }
  ],
  "badania": {
   "naczynia": "USG dopplerowskie tętnic szyjnych, TK i/lub MR głowy z angiografią. MR ma wysoką czułość i swoistość i jest lepszy niż TK.",
   "zrenice": "W zespole Hornera węższa źrenica jest lepiej widoczna w ciemności, a rozszerza się z opóźnieniem.",
   "krople_do_oczu": "Apraklonidyna rozszerza źrenicę po stronie Hornera. Kokaina potwierdza zespół Hornera, ale go nie lokalizuje. Hydroksyamfetamina (co najmniej 48 godzin po kokainie) nie rozszerza źrenicy przy uszkodzeniu trzeciego, zazwojowego neuronu, a tam właśnie leży rozwarstwienie tętnicy szyjnej wewnętrznej."
  },
  "slady": [
   "młody wiek",
   "niedawny uraz szyi",
   "migrena, nadciśnienie, ciąża albo antykoncepcja hormonalna w wywiadzie",
   "ból po jednej stronie szyi lub twarzy kilka dni przed objawami"
  ],
  "mylona_z": [
   "migrena",
   "klasterowy_bol_glowy",
   "guz_pancoasta",
   "udar_tetniczy"
  ],
  "pulapki": [
   "bolesny zespół Hornera zawsze wymaga diagnostyki",
   "ból twarzy lub szyi z zespołem Hornera każe myśleć o rozwarstwieniu, ból barku i ręki o guzie szczytu płuca",
   "ból może wyprzedzać udar"
  ],
  "leczenie": {
   "dobre": [
    "postępowanie jak w ostrym udarze; w ciągu 3 godzin od objawów chory może kwalifikować się do trombolizy",
    "poza oknem leczenie przeciwpłytkowe albo przeciwkrzepliwe; żadne nie ma udowodnionej przewagi, wybór zależy od chorego",
    "stent u wybranych chorych z utrzymującym się niedokrwieniem"
   ],
   "zle": [
    "rozpoznanie migreny i wypis bez badania naczyń szyi przy bolesnym zespole Hornera"
   ]
  },
  "przebieg": "75% rozwarstwień dotyczy pozaczaszkowego odcinka tętnicy szyjnej wewnętrznej, 15% pozaczaszkowego odcinka tętnicy kręgowej. Zespół Hornera występuje mniej więcej w połowie przypadków. Ból głowy, szyi i twarzy po stronie rozwarstwienia często wyprzedza udar, a leczenie ma zapobiec zawałowi mózgu.",
  "ciekawostka": "Mała źrenica i lekko opadnięta powieka po stronie bólu szyi: włókna współczulne biegną w ścianie tej samej tętnicy.",
  "zrodla": [
   {
    "tytul": "Aneurysms and dissection of arteries (C. Tidy)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2023-05-10",
    "url": "https://patient.info/doctor/general-surgery/aneurysms-and-dissection-of-arteries",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Horner's syndrome (T. Hazell)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2026-03-31",
    "url": "https://patient.info/doctor/history-examination/horners-syndrome",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Ischemic Stroke",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Bez udaru rysunki są prawidłowe.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 41,
       "drz": 0.04
      },
      "zg": {
       "kolo": 0.25
      },
      "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "manipulacja",
    "b": "Manipulacja szyi przy bólu szyi i zespole Hornera",
    "t": "Uraz szyi jest jedną z przyczyn rozwarstwienia. Uszkodzonej tętnicy nie wolno narażać na kolejny.",
    "zrodlo": "https://patient.info/doctor/history-examination/horners-syndrome"
   }
  ],
  "nagle": [
   {
    "n": "Udar niedokrwienny",
    "t": "Ból szyi i twarzy często wyprzedza udar po stronie rozwarstwienia.",
    "rob": "Ustalić godzinę początku, zmierzyć cukier, od razu TK i zespół udarowy. Nic doustnie, żadnych leków przeciwpłytkowych przed wykluczeniem krwotoku.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke"
   }
  ]
 },
 {
  "id": "miastenia",
  "nazwa": "Miastenia",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Autoimmunologiczne zaburzenie przewodnictwa nerwowo-mięśniowego. Opadanie powiek i podwójne widzenie nasilają się przy wysiłku, a mijają po odpoczynku. Próba z lodem, przeciwciała, EMG, TK klatki w poszukiwaniu grasiczaka.",
  "objawy": [
   {
    "id": "opadanie_powiek",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "meczliwosc",
    "czestosc": "zawsze",
    "od": "tygodnie"
   },
   {
    "id": "oslabienie_proksymalne",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "dyzartria",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "rzadko",
    "od": "miesiace"
   }
  ],
  "badania": {
   "proba_z_lodem": "Lód na zamknięte oczy przez 2 minuty: całkowite lub częściowe ustąpienie opadania powieki to wynik dodatni. Czułość około 80%. Zwykle nie działa przy porażeniu mięśni gałki.",
   "proba_odpoczynku": "Przy porażeniu mięśni gałki: 5 minut leżenia w ciemności z zamkniętymi oczami; dodatnia, gdy porażenie ustępuje.",
   "przeciwciala": "Przeciwciała przeciw receptorowi acetylocholiny u 80–90% chorych z postacią uogólnioną i u 50% z oczną. U 30–60% chorych bez nich są przeciwciała anty-MuSK. Miano nie odpowiada ciężkości choroby.",
   "emg": "Stymulacja powtarzana 2–3 Hz: spadek amplitudy o ponad 10% u 60% chorych. EMG pojedynczego włókna nieprawidłowe u ponad 95%, ale nieswoiste.",
   "tk_klatki": "TK lub MR klatki piersiowej po rozpoznaniu: przerost grasicy (około 65%) albo grasiczak (około 10%, z czego mniej więcej połowa złośliwych).",
   "spirometria": "W zaostrzeniu pojemność życiowa przy łóżku wyprzedza niewydolność oddechową."
  },
  "slady": [
   "kobieta w wieku 20–40 lat albo mężczyzna w wieku 50–80 lat",
   "objawy gorsze po wysiłku i w cieple, lepsze po odpoczynku i w chłodzie",
   "pogorszenie po infekcji, operacji albo nowym leku",
   "chwyt ręki raz słaby, raz prawidłowy"
  ],
  "mylona_z": [
   "botulizm",
   "guillain_barre",
   "udar_pnia",
   "rozwarstwienie_szyjnej"
  ],
  "pulapki": [
   "czucie i odruchy ścięgniste są prawidłowe",
   "dodatnia próba z lodem nie wystarczy: potrzebne są przeciwciała albo EMG",
   "przełom cholinergiczny (za dużo leku) wygląda jak zaostrzenie miastenii",
   "u ponad połowy chorych duże dawki steroidów na początku przejściowo pogarszają objawy",
   "EMG nie jest swoiste dla miastenii"
  ],
  "leczenie": {
   "dobre": [
    "pirydostygmina objawowo",
    "leczenie immunosupresyjne",
    "w przełomie miastenicznym immunoglobuliny dożylnie albo plazmafereza, intubacja przy niewydolności oddechowej, szukanie infekcji",
    "tymektomia u wszystkich chorych z grasiczakiem; rozważana w postaci uogólnionej przed 65. rokiem życia"
   ],
   "zle": [
    "leki nasilające miastenię: aminoglikozydy, chinina, siarczan magnezu, prokainamid, blokery kanału wapniowego, inhibitory punktów kontrolnych",
    "zwiększanie dawki inhibitora cholinoesterazy, gdy chory pogarsza się po dobrej odpowiedzi (przełom cholinergiczny: leki się odstawia i wspomaga oddech)"
   ]
  },
  "przebieg": "Na początku u 40% chorych zajęte są mięśnie oczne, w końcu u 85%, a tylko oczne pozostają u 15%. U około 80% choroba uogólnia się w ciągu roku. Przełom miasteniczny przechodzi przynajmniej raz 15–20% chorych, często po infekcji. Po tymektomii u około 80% następuje remisja albo zmniejszenie dawek leków.",
  "ciekawostka": "Kawałek lodu na powiece to jeden z najtańszych testów w neurologii: chłód na chwilę poprawia przewodnictwo w złączu.",
  "zrodla": [
   {
    "tytul": "Myasthenia Gravis (A.M. Feldman)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Myasthenia Gravis",
    "wydawca": "Patient.info (Professional)",
    "aktualizacja": "2022-09",
    "url": "https://patient.info/doctor/neurology/myasthenia-gravis-pro",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Electromyography and Nerve Conduction Studies",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electromyography-emg-and-nerve-conduction-studies",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Benefits and Risks (MRI)",
    "wydawca": "U.S. Food and Drug Administration",
    "aktualizacja": "",
    "url": "https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Ręka się męczy, a myślenie jest sprawne. Po odpoczynku kreska wraca.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "bed": {
     "rys": {
      "sp": {
       "seed": 43,
       "slab": 0.55,
       "mala": 0.15
      },
      "zg": {
       "kolo": 0.1,
       "wsk": "dobre"
      },
      "op": "Spirala zaczyna się równo, potem kreska słabnie i przerywa się. Zegar rozplanowany prawidłowo."
     }
    }
   },
   {
    "b": "licz",
    "t": "Liczenie do 50: głos stopniowo cichnie. Pojemność życiową mierz wielokrotnie, bo wyprzedza niewydolność oddechową.",
    "zrodlo": "https://patient.info/doctor/neurology/myasthenia-gravis-pro",
    "bed": {
     "odd": {
      "glos": 1,
      "vc": "ok"
     }
    }
   },
   {
    "b": "woda",
    "t": "Połykanie też się męczy: pierwsze łyki dobre, kolejne z kaszlem.",
    "zrodlo": "https://patient.info/doctor/neurology/myasthenia-gravis-pro",
    "bed": {
     "polyk": {
      "typ": "meczliwy"
     }
    }
   },
   {
    "b": "emg",
    "t": "Stymulacja 2–3 Hz: odpowiedź maleje o ponad 10%.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electromyography-emg-and-nerve-conduction-studies",
    "n": "EMG: próba męczliwości",
    "obraz": {
     "typ": "emg",
     "k": "spadek"
    }
   },
   {
    "b": "skan",
    "t": "Po rozpoznaniu szuka się grasiczaka: zmiana w śródpiersiu przednim, za mostkiem.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "n": "TK klatki: grasiczak",
    "obraz": {
     "typ": "skan",
     "img": "scan_ct_thymoma",
     "w": [
      58,
      34,
      13
     ],
     "tk": 1
    }
   }
  ],
  "szkodzi": [
   {
    "id": "mr_oddech",
    "b": "Rezonans bez oceny oddechu",
    "t": "W tunelu trzeba leżeć płasko i nieruchomo przez dłuższy czas, a dostęp do chorego jest ograniczony. Przy słabym oddychaniu i połykaniu najpierw mierzy się pojemność życiową.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis"
   },
   {
    "id": "leki",
    "b": "Magnez, aminoglikozydy",
    "t": "Nasilają miastenię i mogą wywołać przełom.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis"
   }
  ],
  "nagle": [
   {
    "n": "Przełom miasteniczny",
    "t": "Niewydolność oddechowa może przyjść nagle, czasem bez wyraźnej duszności.",
    "rob": "Wspomóc oddech, zaintubować i podłączyć respirator na OIOM-ie; potem plazmafereza albo immunoglobuliny.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis"
   }
  ]
 },
 {
  "id": "botulizm",
  "nazwa": "Botulizm pokarmowy",
  "kategoria": "toksyny",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Zatrucie toksyną laseczki jadu kiełbasianego, najczęściej z domowych konserw. Najpierw nerwy czaszkowe (podwójne widzenie, opadanie powiek, zaburzenia mowy i połykania), potem zstępujące porażenie. Chory jest przytomny, bez gorączki, czucie ma zachowane.",
  "objawy": [
   {
    "id": "objawy_zoladkowe",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "suchosc_ust",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "opadanie_powiek",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zrenice_leniwe",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dysfagia",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zstepujace_porazenie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zaparcia",
    "czestosc": "czesto",
    "od": "dni"
   }
  ],
  "badania": {
   "toksyna": "Toksyna w surowicy, treści żołądkowej lub kale, a w podejrzanym jedzeniu wskazuje źródło. Badanie robią tylko wybrane laboratoria, zlecane przez służby sanitarne.",
   "emg": "Wzmożona odpowiedź na szybką stymulację powtarzaną w większości przypadków.",
   "spirometria": "Pojemność życiowa mierzona seryjnie, bo narastające porażenie maskuje duszność.",
   "parametry": "Bez gorączki; tętno prawidłowe albo wolne, chyba że dołączy się zakażenie."
  },
  "slady": [
   "dwie lub więcej osób chorych po tym samym jedzeniu",
   "domowe konserwy o niskiej kwasowości: warzywa, ryby, owoce, przyprawy",
   "czosnek w oleju, ryby wędzone pakowane próżniowo",
   "objawy zaczęły się zwykle 18–36 godzin po posiłku (od 4 godzin do 8 dni)",
   "u osoby wstrzykującej narkotyki: rana albo ropień (botulizm przyranny)"
  ],
  "mylona_z": [
   "guillain_barre",
   "miastenia",
   "udar_pnia",
   "porazenie_kleszczowe"
  ],
  "pulapki": [
   "chory jest przytomny, bez gorączki i z zachowanym czuciem",
   "postępujące porażenie maskuje niewydolność oddechową",
   "lodówka nie chroni: toksyna typu E powstaje nawet w 3°C",
   "gotowanie niszczy toksynę, ale nie zarodniki",
   "antytoksyna nie cofa toksyny już związanej w złączu nerwowo-mięśniowym"
  ],
  "leczenie": {
   "dobre": [
    "antytoksyna jak najszybciej po rozpoznaniu klinicznym, bez czekania na wyniki (po 72 godzinach od objawów pomaga mniej)",
    "leczenie podtrzymujące, seryjna pojemność życiowa, intensywna terapia i respirator przy niewydolności oddechowej",
    "żywienie przez zgłębnik",
    "zgłoszenie do służb sanitarnych i obserwacja wszystkich, którzy jedli to samo",
    "w botulizmie przyrannym oczyszczenie rany i antybiotyk"
   ],
   "zle": [
    "czekanie na wynik oznaczenia toksyny przed podaniem antytoksyny",
    "węgiel aktywowany bez zabezpieczenia dróg oddechowych"
   ]
  },
  "przebieg": "Powrót do zdrowia zależy od odrastania zakończeń nerwowych i trwa tygodnie do miesięcy. Przy dobrym leczeniu podtrzymującym umiera około 5–8% chorych. Najgroźniejsze powikłania to niewydolność oddechowa z porażenia przepony, zachłystowe zapalenie płuc i zakażenia szpitalne. Przechorowanie nie daje odporności.",
  "ciekawostka": "Porażenie schodzi od góry w dół, odwrotnie niż w zespole Guillaina-Barrégo.",
  "zrodla": [
   {
    "tytul": "Botulism (L.M. Bush, M.T. Vazquez-Pertejo)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Benefits and Risks (MRI)",
    "wydawca": "U.S. Food and Drug Administration",
    "aktualizacja": "",
    "url": "https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Chory jest przytomny i planuje dobrze; słabną mięśnie, nie myślenie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 47,
       "mala": 0.45,
       "slab": 0.3
      },
      "zg": {
       "kolo": 0.15
      },
      "op": "Spirala mała, kreska słaba. Zegar rozplanowany prawidłowo."
     }
    }
   },
   {
    "b": "licz",
    "t": "Głos słaby od początku, pojemność życiowa spada. Pomiar powtarza się seryjnie.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism",
    "bed": {
     "odd": {
      "glos": 1,
      "vc": "niska"
     }
    }
   },
   {
    "b": "woda",
    "t": "Zaburzenia połykania grożą zachłyśnięciem.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   },
   {
    "b": "emg",
    "t": "Przy szybkiej stymulacji odpowiedź rośnie, odwrotnie niż w miastenii.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism",
    "n": "EMG: szybka stymulacja",
    "obraz": {
     "typ": "emg",
     "k": "wzrost"
    }
   }
  ],
  "szkodzi": [
   {
    "id": "mr_oddech",
    "b": "Rezonans bez zabezpieczenia oddechu",
    "t": "Porażenie mięśni maskuje duszność. Pojemność życiową mierzy się seryjnie, a przy jej spadku chory jest na OIOM-ie, nie w tunelu rezonansu.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism"
   },
   {
    "id": "wegiel",
    "b": "Węgiel aktywowany do wypicia",
    "t": "Przy zaburzeniach połykania grozi zachłyśnięciem: tylko przez zgłębnik i po zabezpieczeniu dróg oddechowych.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism"
   }
  ],
  "nagle": [
   {
    "n": "Niewydolność oddechowa",
    "t": "Porażenie schodzi na przeponę. Chory nie wygląda na duszącego się, bo mięśnie twarzy i klatki też są porażone.",
    "rob": "Wentylacja workiem, intubacja i respirator, antytoksyna bez czekania na wynik.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism"
   }
  ]
 },
 {
  "id": "neurokila",
  "nazwa": "Kiła układu nerwowego",
  "kategoria": "zakazenia",
  "grupa": "infekcje",
  "skrot": "Zajęcie układu nerwowego przez krętka kiły, czasem dziesiątki lat po zakażeniu: zmiana osobowości i otępienie (porażenie postępujące), wiąd rdzenia ze źrenicami Argylla Robertsona albo udar u młodego człowieka.",
  "objawy": [
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zrenice_argylla",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "bole_strzelajace",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zaburzenia_czucia_glebokiego",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "drzenie",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "dyzartria",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "hiperrefleksja",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "babinski",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "napady",
    "czestosc": "rzadko",
    "od": "lata"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "rzadko",
    "od": "lata"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "rzadko",
    "od": "lata"
   },
   {
    "id": "zaburzenia_sluchu",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "krew": "Testy niekrętkowe (RPR, VDRL) do przesiewu i kontroli leczenia, testy krętkowe (FTA-ABS) do potwierdzenia.",
   "plyn": "Przy objawach neurologicznych płyn bada się przed leczeniem. Zakażenie układu nerwowego najlepiej wykrywa i śledzi ilościowy test niekrętkowy w płynie (VDRL). Zmiany w płynie są częste nawet we wczesnej kile bez objawów neurologicznych.",
   "hiv": "Test na HIV u każdego chorego z kiłą układu nerwowego, oka lub ucha."
  },
  "slady": [
   "ryzykowne kontakty seksualne w przeszłości",
   "zakażenie HIV (szybszy i cięższy przebieg)",
   "objawy w piątej lub szóstej dekadzie życia"
  ],
  "mylona_z": [
   "otepienie",
   "psychoza",
   "udar_tetniczy"
  ],
  "pulapki": [
   "poza źrenicą Argylla Robertsona objawy są niecharakterystyczne, rozpoznanie wymaga podejrzenia",
   "porażenie postępujące naśladuje chorobę psychiczną albo otępienie",
   "kiłę oka leczy się jak kiłę układu nerwowego, nawet przy prawidłowym płynie"
  ],
  "leczenie": {
   "dobre": [
    "penicylina krystaliczna dożylnie przez 10–14 dni",
    "alternatywa przy pewnej współpracy: penicylina prokainowa domięśniowo z probenecydem",
    "przy uczuleniu na penicylinę ceftriakson (ograniczone dane)",
    "test na HIV",
    "kontrola miana RPR: jego normalizacja zapowiada normalizację płynu"
   ],
   "zle": [
    "steroidy ogólnie (nie udowodniono korzyści)",
    "inne antybiotyki niż powyższe (niewystarczająco zbadane)"
   ]
  },
  "przebieg": "Postać oponowo-naczyniowa pojawia się zwykle 5–10 lat po zakażeniu, porażenie postępujące po 15–20 latach (rzadko przed 40.–50. rokiem życia), wiąd rdzenia po 20–30 latach. Wiąd rdzenia często nie cofa się mimo leczenia. Po leczeniu powtórna punkcja nie jest potrzebna, jeśli miano RPR w surowicy się normalizuje (u chorych bez HIV albo z HIV leczonych przeciwwirusowo).",
  "ciekawostka": "Źrenica Argylla Robertsona nie reaguje na światło, ale zwęża się przy patrzeniu z bliska.",
  "zrodla": [
   {
    "tytul": "Neurosyphilis, Ocular Syphilis, and Otosyphilis, STI Treatment Guidelines 2021",
    "wydawca": "CDC",
    "aktualizacja": "2021-07-22",
    "url": "https://www.cdc.gov/std/treatment-guidelines/neurosyphilis.htm",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Syphilis (S.R. Morris)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-08",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Porażenie postępujące: otępienie i drżenie naraz.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 53,
       "drz": 0.45
      },
      "zg": {
       "uklad": "powtorz",
       "wsk": "zle",
       "kolo": 0.5
      },
      "op": "Spirala drżąca. W zegarze powtarzają się te same cyfry, wskazówki ustawione błędnie."
     }
    }
   },
   {
    "b": "romberg",
    "t": "Wiąd rdzenia: utrata czucia głębokiego, z zamkniętymi oczami chory się chwieje.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis",
    "bed": {
     "mozdzek": {
      "romberg": true
     }
    }
   },
   {
    "b": "skokowy",
    "t": "W wiądzie rdzenia odruchy w nogach są zniesione.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   },
   {
    "b": "usg",
    "t": "Wiąd rdzenia może dać zatrzymanie albo nietrzymanie moczu.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis",
    "bed": {
     "pech": {
      "zaleg": 1
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "lp_bez_tk",
    "b": "Punkcja lędźwiowa bez obrazu głowy",
    "t": "Przy tarczy zastoinowej albo objawach ogniskowych najpierw TK lub MR: zmiana uciskająca mózg grozi wgłobieniem po nakłuciu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   }
  ],
  "nagle": [
   {
    "n": "Napad drgawkowy",
    "t": "Napady są możliwe w porażeniu postępującym, także w pierwszej dobie leczenia (reakcja Jarischa-Herxheimera).",
    "rob": "Ułożyć na boku, podłożyć coś miękkiego pod głowę, nic nie wkładać do ust. W pierwszej dobie po penicylinie nadzór.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders"
   }
  ]
 },
 {
  "id": "wodoglowie_normotensyjne",
  "nazwa": "Wodogłowie normotensyjne",
  "kategoria": "plyn",
  "grupa": "zwyrodnieniowe",
  "skrot": "Poszerzenie komór przy prawidłowym ciśnieniu płynu u starszych ludzi: chód „magnetyczny”, nietrzymanie moczu i otępienie. Rozpoznanie wspiera poprawa po upuście płynu, leczenie to zastawka komorowo-otrzewnowa.",
  "objawy": [
   {
    "id": "chod_magnetyczny",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_wykonawcze",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "otepienie",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "tk_mr": "Komory poszerzone nieproporcjonalnie do zaniku kory, bruzdy wysoko na sklepistości ściśnięte, szczeliny Sylwiusza poszerzone. Obraz wspiera rozpoznanie, ale nie jest swoisty.",
   "punkcja": "Ciśnienie otwarcia prawidłowe.",
   "test_upustowy": "Upuszczenie 30–50 ml płynu: poprawa chodu, trzymania moczu lub funkcji poznawczych zapowiada dobrą odpowiedź na zastawkę. Poprawa może pojawić się dopiero po kilku godzinach.",
   "testy_poznawcze": "Badanie stanu psychicznego przy łóżku; pełne testy neuropsychologiczne, gdy wynik jest niejasny."
  },
  "slady": [
   "wiek powyżej 70 lat",
   "dawny krwotok podpajęczynówkowy, zapalenie opon albo uraz mózgu",
   "upadki i drobne kroki, stopy „przyklejone” do podłogi",
   "najpierw chód, pamięć później"
  ],
  "mylona_z": [
   "otepienie",
   "otepienie_naczyniowe",
   "majaczenie"
  ],
  "pulapki": [
   "triada jest nieswoista, zwłaszcza u starszych ludzi",
   "poszerzone komory same w sobie są nieswoiste",
   "poprawę po upuście trzeba ocenić po kilku godzinach, nie od razu"
  ],
  "leczenie": {
   "dobre": [
    "zastawka komorowo-otrzewnowa u chorych z akceptowalnym ryzykiem operacyjnym",
    "test upustowy przed kwalifikacją do zastawki"
   ],
   "zle": [
    "ocena testu upustowego natychmiast po zabiegu i rezygnacja z zastawki przy braku natychmiastowej poprawy",
    "uznanie objawów za zwykłe otępienie bez obrazowania"
   ]
  },
  "przebieg": "Występuje u 0,2% osób w wieku 70–79 lat i u 5,9% po osiemdziesiątce (badanie szwedzkie). W seriach przypadków (bez badań randomizowanych) po zastawce wyraźnie poprawia się chód, trzymanie moczu i codzienne funkcjonowanie; funkcje poznawcze poprawiają się rzadziej.",
  "ciekawostka": "To jedno z niewielu otępień, w których chory może wstać i pójść lepiej kilka godzin po nakłuciu.",
  "zrodla": [
   {
    "tytul": "Normal Pressure Hydrocephalus (J. Huang)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Contrast-Induced Acute Kidney Injury",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nephrology/tubulointerstitial-diseases/contrast-induced-acute-kidney-injury",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Najwcześniej psują się planowanie i uwaga, pamięć później.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus",
    "bed": {
     "rys": {
      "sp": {
       "seed": 59,
       "mala": 0.2
      },
      "zg": {
       "uklad": "sciesk",
       "wsk": "zle",
       "kolo": 0.2
      },
      "op": "Spirala płynna. W zegarze cyfry kończą się w dwóch trzecich tarczy, wskazówki pokazują dziesiątkę i jedenastkę."
     }
    }
   },
   {
    "b": "chod",
    "t": "Chód magnetyczny: stopy jakby przyklejone do podłogi.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus",
    "bed": {
     "mozdzek": {
      "chod": "magnetyczny"
     }
    }
   },
   {
    "b": "plyn",
    "t": "Płyn przejrzysty i bezbarwny. Liczy się to, czy chód poprawi się po upuście.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   },
   {
    "b": "skan",
    "t": "Komory poszerzone nieproporcjonalnie do zaniku kory.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus",
    "n": "TK głowy: komory",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_hydro",
     "w": [
      64,
      50,
      20
     ],
     "tk": 1
    }
   }
  ],
  "szkodzi": [
   {
    "id": "kontrast",
    "b": "Kontrast przy chorych nerkach",
    "t": "Niewydolność nerek to czynnik ryzyka pokontrastowego uszkodzenia nerek. Jeśli da się obejść bez kontrastu, należy go unikać.",
    "zrodlo": "https://www.msdmanuals.com/professional/nephrology/tubulointerstitial-diseases/contrast-induced-acute-kidney-injury"
   }
  ],
  "nagle": [
   {
    "n": "Napad padaczkowy",
    "t": "Przebyty uraz głowy może dać napady nawet po miesiącach lub latach.",
    "rob": "Ułożyć na boku, ochronić głowę, rozluźnić ubranie. Nic nie wkładać do ust i nie przytrzymywać siłą.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders"
   }
  ]
 },
 {
  "id": "apopleksja_przysadki",
  "nazwa": "Apopleksja przysadki",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Krwotoczny zawał przysadki, najczęściej jej guza: nagły silny ból głowy, sztywność karku, gorączka, ubytki pola widzenia i porażenia ruchów gałek ocznych. Niedobór ACTH i kortyzolu grozi zapaścią krążeniową. Leczenie: glikokortykosteroidy i zwykle szybkie odbarczenie przezklinowe.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "goraczka",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "ubytki_pola_widzenia",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "omdlenie",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "mr": "Rezonans pokazuje krwotok do przysadki lub jej guza.",
   "punkcja": "Płyn mózgowo-rdzeniowy często zawiera krew, co myli z krwotokiem podpajęczynówkowym.",
   "hormony": "Pilnie oznacza się niedobory TSH i ACTH, bo oba mogą zagrażać życiu; bardzo niski poranny kortyzol silnie przemawia za niedoborem."
  },
  "slady": [
   "nagły, bardzo silny ból głowy",
   "ubytki pola widzenia lub podwójne widzenie",
   "krew w płynie mózgowo-rdzeniowym, ale bez tętniaka",
   "spadek ciśnienia z niedoboru kortyzolu"
  ],
  "mylona_z": [
   "krwotok_podpajeczynowkowy",
   "zapalenie_opon",
   "migrena"
  ],
  "pulapki": [
   "krew w płynie mózgowo-rdzeniowym nie zawsze oznacza pęknięty tętniak",
   "zapaść krążeniowa wynika z niedoboru ACTH i kortyzolu"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy w dużej dawce i leczenie podtrzymujące",
    "pilne odbarczenie przezklinowe, gdy nagle pojawiają się ubytki pola widzenia, porażenia gałek albo narasta senność",
    "ocena niedoborów TSH i ACTH"
   ],
   "zle": [
    "odkładanie operacji mimo nagłych zaburzeń widzenia",
    "pominięcie niedoboru kortyzolu"
   ]
  },
  "przebieg": "Niedoczynność przysadki może rozwinąć się nagle. Po leczeniu guza czynność przysadki ocenia się ponownie, najlepiej po 3 i 6 miesiącach, a potem co rok.",
  "ciekawostka": "Skrzyżowanie wzrokowe leży tuż nad przysadką, więc guz zabiera najpierw widzenie z boków.",
  "zrodla": [
   {
    "tytul": "Generalized Hypopituitarism (J.D. Carmichael)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/generalized-hypopituitarism",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Secondary Adrenal Insufficiency",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/secondary-adrenal-insufficiency",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Rysunek jest dobry, ale chory szuka brzegów kartki: ma ubytki pola po bokach.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 61,
       "drz": 0.08
      },
      "zg": {
       "kolo": 0.35
      },
      "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze. Rysuje, kręcąc głową, żeby objąć wzrokiem całą kartkę."
     }
    }
   },
   {
    "b": "pole",
    "t": "Guz uciska skrzyżowanie wzrokowe: ubytki w skroniowych częściach pola obu oczu.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/generalized-hypopituitarism",
    "bed": {
     "pole": {
      "typ": "skroniowe"
     }
    }
   },
   {
    "b": "opony",
    "t": "Sztywny kark i gorączka naśladują zapalenie opon.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/generalized-hypopituitarism",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 1,
      "brudz": 0
     }
    }
   },
   {
    "b": "plyn",
    "t": "Krew równo we wszystkich probówkach to krwawienie, a nie nakłucie krwawe. Płyn nie odróżni apopleksji od pękniętego tętniaka: potrzebne są obrazy.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "obraz": {
     "typ": "plyn",
     "k": "krwisty"
    }
   }
  ],
  "szkodzi": [
   {
    "id": "lp_guz",
    "b": "Punkcja lędźwiowa przed obrazem głowy",
    "t": "Przy objawach ogniskowych najpierw robi się TK lub MR: guz w czaszce to przeciwwskazanie do punkcji, bo grozi wgłobieniem.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   },
   {
    "id": "sama_tarczyca",
    "b": "Hormon tarczycy bez hydrokortyzonu",
    "t": "Podany przed glikokortykosteroidem może wywołać przełom nadnerczowy.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/secondary-adrenal-insufficiency"
   }
  ],
  "nagle": [
   {
    "n": "Przełom nadnerczowy",
    "t": "Bez kortyzolu ciśnienie spada, chory staje się podsypiający i wpada we wstrząs.",
    "rob": "Od razu glikokortykosteroid dożylnie i płyny, bez czekania na wyniki.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/secondary-adrenal-insufficiency"
   }
  ]
 },
 {
  "id": "neuralgia_trojdzielna",
  "nazwa": "Neuralgia nerwu trójdzielnego",
  "kategoria": "nerwy",
  "grupa": "napady_bole",
  "skrot": "Nagły, jednostronny, krótki ból jak porażenie prądem w zakresie gałęzi nerwu trójdzielnego, wyzwalany dotykiem, myciem zębów, jedzeniem albo wiatrem. Prawie zawsze przyczyną jest ucisk korzenia przez pętlę naczynia. Leczenie: karbamazepina, przy niepowodzeniu mikrodekompresja naczyniowa.",
  "objawy": [
   {
    "id": "bol_napadowy_twarzy",
    "czestosc": "zawsze",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "Rezonans wyklucza wtórne przyczyny (guz, stwardnienie rozsiane, torbiel w kącie mostowo-móżdżkowym), gdy rozpoznanie jest niepewne albo są objawy alarmowe; przed mikrodekompresją ocenia ucisk naczynia."
  },
  "slady": [
   "napady trwające od kilku sekund do dwóch minut",
   "ból wyzwalany myciem zębów, goleniem, jedzeniem, zimnym wiatrem",
   "najczęściej gałąź szczękowa i żuchwowa",
   "zwykle po 40. roku życia, nieco częściej u kobiet"
  ],
  "mylona_z": [
   "choroba_zeba",
   "klasterowy_bol_glowy",
   "migrena",
   "guz_mozgu"
  ],
  "pulapki": [
   "zwykłe leki przeciwbólowe i opioidy nie działają",
   "zaburzenia czucia, głuchota, początek przed 40. rokiem życia albo ból obustronny to objawy alarmowe: trzeba szukać przyczyny wtórnej"
  ],
  "leczenie": {
   "dobre": [
    "karbamazepina jako leczenie pierwszego rzutu",
    "mikrodekompresja naczyniowa przez dostęp za uchem, gdy leki zawodzą albo dają nieakceptowalne objawy uboczne"
   ],
   "zle": [
    "opioidy i zwykłe leki przeciwbólowe"
   ]
  },
  "przebieg": "Po mikrodekompresji ponad 90% chorych ma ulgę w bólu, większość nadal bez bólu po roku. Zabiegi uszkadzające nerw prawie zawsze dają pewne drętwienie twarzy.",
  "ciekawostka": "Napad potrafi wywołać powiew wiatru albo szczoteczka do zębów, dlatego chorzy tracą czasem zdrowe zęby.",
  "zrodla": [
   {
    "tytul": "Trigeminal neuralgia (C. Tidy)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2024-11",
    "url": "https://patient.info/doctor/trigeminal-neuralgia-pro",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Syncope",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2024-08",
    "url": "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Volume Depletion",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/nephrology/fluid-metabolism/volume-depletion",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Badanie między napadami jest prawidłowe. Zaburzenia każą szukać innej przyczyny.",
    "zrodlo": "https://patient.info/doctor/trigeminal-neuralgia-pro",
    "bed": {
     "rys": {
      "sp": {
       "seed": 67
      },
      "zg": {
       "kolo": 0.05
      },
      "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "odwodnienie",
    "b": "Długie czekanie bez nawodnienia",
    "t": "Chory, który nie pije z powodu bólu, się odwadnia; ciśnienie spada przy wstawaniu.",
    "zrodlo": "https://www.msdmanuals.com/professional/nephrology/fluid-metabolism/volume-depletion"
   }
  ],
  "nagle": [
   {
    "n": "Omdlenie z odwodnienia",
    "t": "Po wstaniu ciśnienie spada, chory blednie i traci przytomność.",
    "rob": "Położyć płasko i unieść nogi. Sadzanie albo podtrzymywanie w pionie przedłuża niedokrwienie mózgu.",
    "zrodlo": "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope"
   }
  ]
 },
 {
  "id": "zespol_ogona_konskiego",
  "nazwa": "Zespół ogona końskiego",
  "kategoria": "kregoslup",
  "grupa": "rdzen",
  "skrot": "Ucisk korzeni ogona końskiego, najczęściej przez duży centralny wypadnięty krążek na poziomie L4/L5 lub L5/S1: zaburzenia oddawania moczu i stolca, znieczulenie siodłowe, obustronne objawy korzeniowe. Rozpoznanie wyklucza tylko pilny rezonans. Leczenie: pilne odbarczenie chirurgiczne.",
  "objawy": [
   {
    "id": "znieczulenie_siodlowe",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bole_korzeniowe",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_krzyza",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zaparcia",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "mr": "Pilny rezonans jako jedyny sposób wykluczenia; pokazuje poziom i przyczynę ucisku. Około 40% zleconych badań nie wykazuje ucisku.",
   "badanie_per_rectum": "Może wykazać obniżone napięcie zwieracza odbytu i zaburzenia czucia."
  },
  "slady": [
   "obustronne bóle, drętwienie lub osłabienie nóg",
   "zaburzenia czucia w okolicy krocza (siodło)",
   "zatrzymanie moczu albo trudność z rozpoczęciem mikcji",
   "znany wypadnięty krążek"
  ],
  "mylona_z": [
   "rwa_kulszowa",
   "guz_kregoslupa",
   "neuropatia_obwodowa"
  ],
  "pulapki": [
   "rozpoznanie kliniczne nie jest łatwe, zespół może narastać powoli i nie zawsze boli",
   "objawy z obu nóg oznaczają zagrażający zespół",
   "wzmożone odruchy i objaw Babińskiego wskazują na rdzeń, nie ogon koński"
  ],
  "leczenie": {
   "dobre": [
    "natychmiastowa konsultacja neurochirurgiczna",
    "pilne chirurgiczne odbarczenie kanału kręgowego"
   ],
   "zle": [
    "odkładanie rezonansu i operacji",
    "leczenie jak zwykłej rwy kulszowej"
   ]
  },
  "przebieg": "Występuje u około 2% chorych z wypadniętym krążkiem lędźwiowym. Późne rozpoznanie zwiększa ryzyko trwałych zaburzeń pęcherza, jelita i funkcji seksualnych. Rokowanie jest gorsze przy obustronnej rwie albo całkowitym znieczuleniu krocza.",
  "ciekawostka": "Rdzeń kończy się wysoko w lędźwiach. Niżej biegnie już tylko pęk korzeni, podobny do końskiego ogona.",
  "zrodla": [
   {
    "tytul": "Cauda equina syndrome (C. Tidy)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2025-01",
    "url": "https://patient.info/doctor/history-examination/cauda-equina-syndrome-pro",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "Lumbosacral Radiculopathy (Sciatica) (P.J. Moley)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbosacral-radiculopathy",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Cauda Equina Syndrome",
    "wydawca": "British Association of Urological Surgeons",
    "aktualizacja": "",
    "url": "https://www.baus.org.uk/trainees/cauda_equina_syndrome.aspx",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Uszkodzenie leży poniżej rdzenia: ręce i myślenie są sprawne.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 71,
       "drz": 0.02
      },
      "zg": {
       "kolo": 0.12
      },
      "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
     }
    }
   },
   {
    "b": "skokowy",
    "t": "Ucisk korzeni S1 znosi odruch skokowy. Odruchy wzmożone przemawiają przeciw ogonowi końskiemu.",
    "zrodlo": "https://patient.info/doctor/history-examination/cauda-equina-syndrome-pro",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   },
   {
    "b": "usg",
    "t": "Zaleganie ponad 200 ml zwiększa prawdopodobieństwo, ale mniejsze nie wyklucza zespołu.",
    "zrodlo": "https://www.baus.org.uk/trainees/cauda_equina_syndrome.aspx",
    "bed": {
     "pech": {
      "zaleg": 1
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "lp_blok",
    "b": "Punkcja lędźwiowa",
    "t": "Przy zablokowanym przepływie płynu w kanale kręgowym punkcja lędźwiowa jest przeciwwskazana.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   },
   {
    "id": "manipulacja",
    "b": "Terapia manualna kręgosłupa",
    "t": "Manipulacje kręgosłupa są opisaną przyczyną zespołu ogona końskiego; przy objawach alarmowych się ich nie wykonuje.",
    "zrodlo": "https://patient.info/doctor/history-examination/cauda-equina-syndrome-pro"
   }
  ],
  "nagle": [
   {
    "n": "Nagły niedowład stóp",
    "t": "Ucisk może narastać w ciągu godzin. Zespół ogona końskiego to stan nagły.",
    "rob": "Natychmiast wezwać neurochirurga i przygotować salę: opóźnienie grozi trwałymi zaburzeniami.",
    "zrodlo": "https://patient.info/doctor/history-examination/cauda-equina-syndrome-pro"
   }
  ]
 },
 {
  "id": "neurocysticerkoza_crassiceps",
  "nazwa": "Neurocysticerkoza wywołana Taenia crassiceps",
  "kategoria": "zakazenia",
  "grupa": "infekcje",
  "skrot": "Bardzo rzadkie zakażenie larwami tasiemca Taenia crassiceps. Dorosły tasiemiec żyje w jelicie drapieżników, głównie lisów; żywicielami pośrednimi są małe ssaki, np. gryzonie. Człowiek zaraża się przypadkowo, połykając jaja z kału żywiciela ostatecznego. W postaci podpajęczynówkowej daje przewlekłe zapalenie opon z eozynofilami w płynie i poszerzenie komór; torbieli może nie być widać w rezonansie.",
  "objawy": [
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "otepienie",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "niedowlad_czterokonczynowy",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "Poszerzony układ komorowy bez zmian w miąższu; po kontraście wzmocnienie typowe dla postaci podpajęczynówkowej. Torbieli może nie być widać.",
   "punkcja_ledzwiowa": "Jałowe zapalenie opon: podwyższone białko, prawidłowa glukoza, zwiększona liczba komórek z eozynofilami.",
   "serologia": "Odczyn na T. solium może być wątpliwy: to powód do dalszej diagnostyki. Badania serologiczne bywają ujemne mimo zmian w obrazowaniu (CDC).",
   "pcr_plynu": "PCR swoisty dla tasiemców z płynu i sekwencjonowanie potwierdza gatunek, gdy nie ma materiału tkankowego."
  },
  "slady": [
   "przewlekłe objawy jak w wodogłowiu: chód, pęcherz, pamięć",
   "eozynofile w płynie mózgowo-rdzeniowym",
   "wątpliwa serologia w kierunku innych tasiemców",
   "pies w domu"
  ],
  "mylona_z": [
   "wodoglowie_normotensyjne",
   "neurokila",
   "anty_nmdar",
   "guz_mozgu"
  ],
  "pulapki": [
   "prawidłowa morfologia krwi z rozmazem nie wyklucza zakażenia",
   "torbieli może nie być widać w rezonansie",
   "po zakończeniu leczenia zakażenie może nawrócić; kontroluje się płyn"
  ],
  "leczenie": {
   "dobre": [
    "leki przeciwpasożytnicze (albendazol, prazykwantel) z deksametazonem, który łagodzi odczyn zapalny",
    "długie leczenie i kontrola płynu po jego zakończeniu",
    "regularne odrobaczanie psów"
   ],
   "zle": [
    "sama zastawka bez leczenia przyczyny",
    "antybiotyk jak w bakteryjnym zapaleniu opon"
   ]
  },
  "przebieg": "Opisano niewiele przypadków u ludzi, częściej u osób z obniżoną odpornością, ale także u zdrowych. W opisie ze Słowenii poprawiły się funkcje poznawcze, niedowład spastyczny nie; po odstawieniu leków był nawrót.",
  "ciekawostka": "To tasiemiec lisów i psów. Człowiek jest dla niego przypadkowym gospodarzem, a opisane zachorowania są pojedyncze.",
  "zrodla": [
   {
    "tytul": "Subarachnoid Neurocysticercosis Caused by Larval-Stage Taenia crassiceps Tapeworm, Slovenia (B. Šoba i wsp.)",
    "wydawca": "Emerging Infectious Diseases 2025;31(9):1865-1868, CDC",
    "aktualizacja": "2025-08",
    "url": "https://wwwnc.cdc.gov/eid/article/31/9/25-0014",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "Clinical Overview of Cysticercosis",
    "wydawca": "CDC, NCEZID",
    "aktualizacja": "2026-12",
    "url": "https://www.cdc.gov/cysticercosis/hcp/clinical-overview/index.html",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "Clinical Care of Cysticercosis",
    "wydawca": "CDC, NCEZID",
    "aktualizacja": "2026-12",
    "url": "https://www.cdc.gov/cysticercosis/hcp/clinical-care/index.html",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "Clinical Testing and Diagnosis for Cysticercosis",
    "wydawca": "CDC, NCEZID",
    "aktualizacja": "2026-11",
    "url": "https://www.cdc.gov/cysticercosis/hcp/diagnosis-testing/index.html",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How to Assess Reflexes",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Helminthic Brain Infections",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/helminthic-brain-infections",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Coma and Impaired Consciousness",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/overview-of-coma-and-impaired-consciousness",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Niezborność i otępienie razem. Rysunek nie wskazuje przyczyny, ale pozwala śledzić poprawę po leczeniu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 73,
       "atak": 0.5,
       "mala": 0.1
      },
      "zg": {
       "uklad": "prawa",
       "wsk": "zle",
       "kolo": 0.6
      },
      "op": "Spirala chwiejna. W zegarze wszystkie cyfry stłoczone po prawej stronie tarczy."
     }
    }
   },
   {
    "b": "skokowy",
    "t": "Spastyczny niedowład czterech kończyn: odruchy wzmożone. Utrzymujący się klonus świadczy o uszkodzeniu górnego neuronu ruchowego.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes",
    "bed": {
     "odr": {
      "sko": {
       "P": 2,
       "L": 2
      },
      "klonus": {
       "P": 1,
       "L": 1
      }
     }
    }
   },
   {
    "b": "dwuglowy",
    "t": "Odruch dwugłowy (C5–C6) wzmożony: uszkodzenie leży powyżej tych segmentów.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes",
    "bed": {
     "odr": {
      "bic": {
       "P": 2,
       "L": 2
      }
     }
    }
   },
   {
    "b": "skan",
    "t": "Komory poszerzone, bardziej po prawej; po kontraście obraz postaci podpajęczynówkowej.",
    "zrodlo": "https://wwwnc.cdc.gov/eid/article/31/9/25-0014",
    "n": "MR z kontrastem",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_tc",
     "w": [
      62,
      50,
      20
     ]
    }
   }
  ],
  "szkodzi": [
   {
    "id": "lp_wod",
    "b": "Punkcja lędźwiowa przed obrazem głowy",
    "t": "Przed punkcją trzeba wykluczyć zmianę zajmującą miejsce i wodogłowie z zablokowanym odpływem płynu, bo punkcja grozi wtedy wgłobieniem.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   }
  ],
  "nagle": [
   {
    "n": "Ostre wodogłowie z wgłobieniem",
    "t": "Torbiele mogą zablokować przepływ płynu. Rośnie ciśnienie w czaszce, chory traci przytomność, źrenica się poszerza.",
    "rob": "Zabezpieczyć drogi oddechowe, obniżać ciśnienie śródczaszkowe, natychmiast wezwać neurochirurga (drenaż komorowy).",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/overview-of-coma-and-impaired-consciousness"
   }
  ]
 },
 {
  "id": "migrena",
  "nazwa": "Migrena",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Napadowy pierwotny ból głowy: tętniący, często jednostronny, trwa od 4 godzin do kilku dni, z nudnościami i nadwrażliwością na światło i dźwięk. U co czwartego chorego poprzedza go aura. Rozpoznanie jest kliniczne.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "swiatlowstret",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "aura",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zawroty",
    "czestosc": "rzadko",
    "od": "godziny"
   }
  ],
  "badania": {
   "wywiad": "Powtarzalne napady, które nasila zwykły ruch, a przerywa sen. Badanie między napadami prawidłowe.",
   "mr": "Obrazowanie tylko przy objawach alarmowych albo nietypowej aurze."
  },
  "slady": [
   "chory woli leżeć w ciemnym, cichym pokoju",
   "napady wokół miesiączki",
   "pierwsze napady w młodości, zwykle rzadsze po 50. roku życia"
  ],
  "mylona_z": [
   "klasterowy_bol_glowy",
   "tia",
   "krwotok_podpajeczynowkowy",
   "guz_mozgu",
   "napieciowy_bol_glowy"
  ],
  "pulapki": [
   "aura bez bólu głowy u starszej osoby może być napadem niedokrwiennym",
   "tryptan może złagodzić także ból w krwotoku podpajęczynówkowym, więc poprawa niczego nie dowodzi",
   "codzienne leki przeciwbólowe zamieniają migrenę w przewlekły ból głowy"
  ],
  "leczenie": {
   "dobre": [
    "w napadzie leki przeciwbólowe albo tryptany, podane wcześnie",
    "leki przeciwwymiotne",
    "przy częstych napadach profilaktyka: beta-bloker, amitryptylina, topiramat, przeciwciała przeciw CGRP"
   ],
   "zle": [
    "częste przyjmowanie leków doraźnych i opioidów (ból z nadużywania leków)"
   ]
  },
  "przebieg": "Napady wracają latami, z okresami poprawy. U większości kobiet ustępują w ciąży. Przewlekła migrena to ból przez co najmniej 15 dni w miesiącu.",
  "ciekawostka": "Najbardziej znana aura to „twierdza”: zygzakowaty, migoczący wzór, który powoli wędruje przez pole widzenia.",
  "zrodla": [
   {
    "tytul": "Migraine",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/migraine",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Approach to the Patient With Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/approach-to-the-patient-with-headache",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "stwardnienie_rozsiane",
  "nazwa": "Stwardnienie rozsiane",
  "kategoria": "zapalne",
  "grupa": "zapalne",
  "skrot": "Rozsiane ogniska demielinizacji w mózgu i rdzeniu. Objawy są różne i oddzielone w czasie oraz miejscu: zapalenie nerwu wzrokowego, drętwienia, niezdarność, zaburzenia pęcherza. Najczęściej przebiega rzutami.",
  "objawy": [
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_oka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niedowlad_nog",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "spastycznosc",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "lhermitte",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "bol_napadowy_twarzy",
    "czestosc": "rzadko",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "Ogniska demielinizacji w typowych miejscach mózgu i rdzenia, w różnym wieku: dowód rozsiania w miejscu i czasie.",
   "plyn": "Prążki oligoklonalne i zwiększony odsetek IgG; badanie pomaga, gdy obraz i MR nie wystarczają.",
   "wywiad": "Pytaj o dawne epizody, które same minęły."
  },
  "slady": [
   "wiek 20–40 lat, nieco częściej kobieta",
   "dawny epizod drętwienia albo pogorszenia widzenia, który minął",
   "objawy nasilają się w upale lub po gorącej kąpieli"
  ],
  "mylona_z": [
   "nmosd",
   "adem",
   "udar_tetniczy",
   "poprzeczne_zapalenie_rdzenia",
   "zaburzenia_czynnosciowe"
  ],
  "pulapki": [
   "pogorszenie w gorącu to objaw Uhthoffa, a nie nowy rzut",
   "obustronne porażenie międzyjądrowe u młodej osoby silnie wskazuje na stwardnienie rozsiane",
   "pojedyncze ognisko nie wystarcza do rozpoznania"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy w ciężkim rzucie",
    "leki modyfikujące przebieg choroby",
    "rehabilitacja i leczenie objawów: spastyczności, bólu, pęcherza, zmęczenia"
   ],
   "zle": [
    "odkładanie leczenia modyfikującego do czasu trwałej niesprawności"
   ]
  },
  "przebieg": "Bez leczenia rzuty zdarzają się średnio raz na 2 lata. Po latach postać rzutowa może przejść we wtórnie postępującą; u części chorych choroba postępuje od początku.",
  "ciekawostka": "Choroba jest wyraźnie częstsza u osób, które pierwsze 15 lat życia spędziły w klimacie umiarkowanym, a nie w tropikach.",
  "zrodla": [
   {
    "tytul": "Multiple Sclerosis (MS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-04",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/multiple-sclerosis-ms",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruch skokowy żywy, z klonusem: objaw uszkodzenia drogi korowo-rdzeniowej.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/multiple-sclerosis-ms",
    "bed": {
     "odr": {
      "sko": {
       "P": 2,
       "L": 2
      },
      "klonus": {
       "P": 1,
       "L": 1
      }
     }
    }
   },
   {
    "b": "chod",
    "t": "Chód niezborny, spastyczny.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/multiple-sclerosis-ms",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   }
  ]
 },
 {
  "id": "guillain_barre",
  "nazwa": "Zespół Guillaina-Barrégo",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Ostra zapalna polineuropatia. Wiotki, dość symetryczny niedowład zaczyna się zwykle od nóg i wstępuje, odruchy znikają, a czucie cierpi mniej. Zagraża oddechowi i układowi autonomicznemu.",
  "objawy": [
   {
    "id": "wstepujace_porazenie",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "zniesione_odruchy",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oslabienie_proksymalne",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "porazenie_twarzowe_obustronne",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "chwiejnosc_autonomiczna",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "ataksja",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "spirometria": "Natężona pojemność życiowa mierzona co 6–8 godzin: spadek wyprzedza niewydolność oddechową.",
   "emg": "Badanie przewodnictwa i EMG; na początku może być prawidłowe.",
   "plyn": "Rozszczepienie białkowo-komórkowe: dużo białka przy prawidłowej liczbie komórek. Może pojawić się dopiero po tygodniu, a u 10% chorych nie pojawia się wcale."
  },
  "slady": [
   "biegunka albo infekcja w poprzednich tygodniach",
   "potykanie się, potem trudność z wchodzeniem po schodach, potem słabe ręce"
  ],
  "mylona_z": [
   "miastenia",
   "botulizm",
   "porazenie_kleszczowe",
   "poprzeczne_zapalenie_rdzenia",
   "cidp"
  ],
  "pulapki": [
   "saturacja spada późno: licz się z pojemnością życiową",
   "prawidłowy płyn w pierwszym tygodniu nie wyklucza choroby",
   "odmiana Millera Fishera: porażenie gałek, niezborność i brak odruchów bez niedowładu",
   "zwieracze zwykle działają, więc ich porażenie każe szukać choroby rdzenia"
  ],
  "leczenie": {
   "dobre": [
    "przyjęcie do szpitala i monitorowanie oddechu",
    "immunoglobuliny dożylnie albo plazmafereza",
    "intubacja i wentylacja w porę",
    "profilaktyka powikłań unieruchomienia"
   ],
   "zle": [
    "glikokortykosteroidy: mogą pogorszyć wynik"
   ]
  },
  "przebieg": "U 90% chorych osłabienie jest największe w 3.–4. tygodniu, potem przez miesiące ustępuje. Respiratora wymaga około 20%.",
  "ciekawostka": "Rzadka odmiana Millera Fishera zabiera ruchy oczu, równowagę i odruchy, a siłę w kończynach zostawia.",
  "zrodla": [
   {
    "tytul": "Guillain-Barré Syndrome (GBS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruchy skokowe zniesione po obu stronach.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   },
   {
    "b": "licz",
    "t": "Liczenie na jednym oddechu coraz krótsze, pojemność życiowa spada: czas na oddział intensywnej terapii.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "bed": {
     "odd": {
      "glos": 1,
      "vc": "niska"
     }
    }
   }
  ]
 },
 {
  "id": "udar_pnia",
  "nazwa": "Udar pnia mózgu",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Niedokrwienie w układzie kręgowo-podstawnym. Zdradzają je objawy skrzyżowane: nerw czaszkowy po jednej stronie, niedowład lub zaburzenia czucia po drugiej, do tego zawroty, dwojenie, dyzartria i niezborność.",
  "objawy": [
   {
    "id": "nagly_poczatek",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "objaw_skrzyzowany",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zawroty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dysfagia",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "oczoplas",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "niedowlad_czterokonczynowy",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "mr": "MR z obrazowaniem dyfuzyjnym pokazuje świeży zawał.",
   "naczynia": "Angio-TK lub angio-MR tętnic kręgowych i podstawnej.",
   "ekg": "Szukanie migotania przedsionków i innych źródeł zatoru."
  },
  "slady": [
   "początek z dokładnością do minut",
   "nadciśnienie, cukrzyca, palenie, migotanie przedsionków",
   "chory krztusi się i mówi niewyraźnie"
  ],
  "mylona_z": [
   "bppv",
   "miastenia",
   "rozwarstwienie_szyjnej",
   "wernicke",
   "krwotok_srodmozgowy"
  ],
  "pulapki": [
   "zawroty z dwojeniem, dyzartrią lub niezbornością to nie błędnik",
   "badanie połykania przed podaniem czegokolwiek doustnie",
   "nagłe zaburzenie przytomności z objawami gałkoruchowymi: myśl o tętnicy podstawnej"
  ],
  "leczenie": {
   "dobre": [
    "postępowanie jak w udarze: natychmiastowe obrazowanie i ocena wskazań do leczenia trombolitycznego i trombektomii",
    "zapobieganie zachłyśnięciu",
    "profilaktyka wtórna zależna od przyczyny"
   ],
   "zle": [
    "gwałtowne obniżanie ciśnienia tuż po udarze niedokrwiennym"
   ]
  },
  "przebieg": "Od łagodnych zespołów lakunarnych po śpiączkę i zespół zamknięcia. Ryzyko kolejnego udaru zależy od przyczyny.",
  "ciekawostka": "Skrzyżowane objawy to wynik anatomii: nerwy czaszkowe wychodzą po swojej stronie, a drogi do kończyn krzyżują się niżej.",
  "zrodla": [
   {
    "tytul": "Ischemic Stroke",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "woda",
    "t": "Kaszel po łyku wody: ryzyko zachłyśnięcia, nic doustnie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   },
   {
    "b": "chod",
    "t": "Chód niezborny, na szerokiej podstawie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   }
  ]
 },
 {
  "id": "udar_tetniczy",
  "nazwa": "Udar niedokrwienny",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Nagły ogniskowy ubytek neurologiczny z powodu zawału mózgu: zakrzep, zator albo zamknięcie małej tętnicy. Liczy się czas od początku objawów, bo od niego zależy leczenie.",
  "objawy": [
   {
    "id": "nagly_poczatek",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "porazenie_twarzowe",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "afazja",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "ubytki_pola_widzenia",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "godziny"
   }
  ],
  "badania": {
   "tk_mr": "TK bez kontrastu od razu, by wykluczyć krwotok; na początku może być prawidłowa. MR dyfuzyjny pokazuje zawał wcześnie.",
   "naczynia": "Angio-TK lub angio-MR: czy duża tętnica jest zamknięta.",
   "krew": "Glikemia u każdego: hipoglikemia udaje udar.",
   "ekg": "Migotanie przedsionków jako źródło zatoru."
  },
  "slady": [
   "godzina, o której chory był ostatnio zdrowy",
   "zator: pełne objawy od razu, w dzień",
   "zakrzep: objawy narastające, często po nocy",
   "nadciśnienie, palenie, cukrzyca"
  ],
  "mylona_z": [
   "krwotok_srodmozgowy",
   "padaczka",
   "migrena",
   "hipoglikemia",
   "zaburzenia_czynnosciowe",
   "tia"
  ],
  "pulapki": [
   "prawidłowa TK w pierwszych godzinach nie wyklucza udaru",
   "porażenie ponapadowe i migrena z niedowładem naśladują udar",
   "udar lakunarny nie daje objawów korowych, takich jak afazja"
  ],
  "leczenie": {
   "dobre": [
    "leczenie trombolityczne u kwalifikujących się chorych",
    "trombektomia przy zamknięciu dużej tętnicy",
    "leki przeciwpłytkowe",
    "oddział udarowy, potem profilaktyka zależna od przyczyny"
   ],
   "zle": [
    "agresywne obniżanie ciśnienia w ostrej fazie",
    "czekanie z leczeniem na wyniki badań, które go nie zmienią"
   ]
  },
  "przebieg": "Najwięcej poprawy przypada na pierwsze tygodnie i miesiące. Bez leczenia przyczyny udar może się powtórzyć.",
  "ciekawostka": "Najczęstsza rada na każdej kampanii udarowej jest najkrótsza: twarz, ręka, mowa, czas.",
  "zrodla": [
   {
    "tytul": "Ischemic Stroke",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "karty",
    "t": "Nie nazywa przedmiotów mimo rozumienia: uszkodzenie półkuli dominującej.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "bed": {
     "mowa": {
      "afazja": "nazywanie"
     }
    }
   },
   {
    "b": "rys",
    "t": "Zegar narysowany tylko w połowie: zaniedbywanie jednej strony.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "bed": {
     "rys": {
      "sp": {
       "seed": 37
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "dobre",
       "kolo": 0.2
      },
      "op": "Spirala prawidłowa. W zegarze brakuje cyfr po jednej stronie."
     }
    }
   }
  ]
 },
 {
  "id": "majaczenie",
  "nazwa": "Majaczenie",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Ostre, zmienne i zwykle odwracalne zaburzenie uwagi, myślenia i świadomości. To objaw innej choroby, odwodnienia albo leku, a nie rozpoznanie końcowe.",
  "objawy": [
   {
    "id": "splatanie",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "wahania_dnia",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_snu",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "objawy_psychotyczne",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czesto",
    "od": "godziny"
   }
  ],
  "badania": {
   "testy_poznawcze": "Najpierw uwaga: powtórzenie trzech słów, ciąg cyfr, dni tygodnia do przodu i wstecz.",
   "krew": "Szukanie przyczyny: elektrolity, glikemia, nerki, wątroba, infekcja.",
   "przeglad_lekow": "Pełna lista leków, także tych bez recepty.",
   "tk_mr": "Gdy są objawy ogniskowe, uraz głowy albo przyczyny nie widać."
  },
  "slady": [
   "rodzina mówi: jeszcze w zeszłym tygodniu był sobą",
   "gorzej wieczorem i w nocy",
   "nowy lek nasenny, przeciwbólowy lub cholinolityczny",
   "infekcja dróg moczowych, odwodnienie"
  ],
  "mylona_z": [
   "otepienie",
   "psychoza",
   "otepienie_lewy",
   "hipoglikemia",
   "wernicke"
  ],
  "pulapki": [
   "cichy, wycofany chory też może majaczyć: łatwo wziąć to za depresję",
   "otępienie sprzyja majaczeniu, więc jedno nie wyklucza drugiego",
   "uwaga jest zaburzona od początku, w otępieniu dopiero późno"
  ],
  "leczenie": {
   "dobre": [
    "leczenie przyczyny",
    "odstawienie leków, które szkodzą",
    "spokojne, jasne otoczenie, okulary i aparat słuchowy, sen, nawodnienie"
   ],
   "zle": [
    "uspokajanie lekami zamiast szukania przyczyny",
    "zbędny cewnik i unieruchamianie"
   ]
  },
  "przebieg": "Zwykle odwracalne, ale nie zawsze szybko. To poważny sygnał: w ciągu roku umiera 30–50% hospitalizowanych chorych z majaczeniem.",
  "ciekawostka": "Najprostszy test uwagi nie wymaga żadnego sprzętu: poproś o dni tygodnia od końca.",
  "zrodla": [
   {
    "tytul": "Delirium",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/delirium",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zegar porzucony w połowie: zawodzi uwaga, za godzinę może być lepiej.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/delirium",
    "bed": {
     "rys": {
      "sp": {
       "seed": 17,
       "atak": 0.35,
       "drz": 0.25
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "brak",
       "kolo": 0.7
      },
      "op": "Spirala chwiejna. Zegar niedokończony: brakuje połowy cyfr i wskazówek."
     }
    }
   },
   {
    "b": "eeg",
    "t": "EEG: rozlane fale wolne w encefalopatii.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/delirium",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "zapalenie_opon",
  "nazwa": "Zapalenie opon mózgowo-rdzeniowych",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Zapalenie opon i przestrzeni podpajęczynówkowej: ból głowy, gorączka, sztywność karku. Zakażenie bakteryjne jest stanem nagłym, wirusowe zwykle łagodniejszym, a przewlekłe rozwija się tygodniami.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "swiatlowstret",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "plyn": "Rozstrzyga: komórki, białko, glukoza, barwienie, posiew, PCR.",
   "posiewy": "Posiewy krwi razem z rozpoczęciem antybiotyku.",
   "tk_mr": "Przed punkcją, gdy są objawy ogniskowe, obrzęk tarczy, napady lub zaburzenia przytomności."
  },
  "slady": [
   "światło razi, kark boli przy pochyleniu głowy do mostka",
   "niedawna infekcja ucha, zatok albo operacja głowy",
   "kontakt z chorym"
  ],
  "mylona_z": [
   "krwotok_podpajeczynowkowy",
   "migrena",
   "infekcja_wirusowa",
   "opryszczkowe_zapalenie_mozgu"
  ],
  "pulapki": [
   "sztywność karku może pojawić się z opóźnieniem",
   "w zapaleniu opon głowy nie da się przygiąć, ale można nią obracać",
   "w zwyrodnieniu szyi ograniczone są wszystkie ruchy",
   "u niemowląt, starszych i chorych z obniżoną odpornością objawy bywają skąpe"
  ],
  "leczenie": {
   "dobre": [
    "antybiotyk od razu, gdy możliwe jest zakażenie bakteryjne",
    "leczenie zależne od przyczyny",
    "leczenie obrzęku mózgu"
   ],
   "zle": [
    "punkcja przy podejrzeniu guza lub wysokiego ciśnienia śródczaszkowego",
    "zwlekanie z antybiotykiem do wyniku badań"
   ]
  },
  "przebieg": "Zależy od przyczyny: od samoistnego ustąpienia w zakażeniach wirusowych po zgon w ciągu godzin w meningokokowym.",
  "ciekawostka": "Objawy Kerniga i Brudzińskiego są mało czułe. Prosta próba dotknięcia brodą mostka przy zamkniętych ustach wykrywa więcej.",
  "zrodla": [
   {
    "tytul": "Overview of Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Acute Bacterial Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/acute-bacterial-meningitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "opony",
    "t": "Kark sztywny przy pochylaniu, objawy Kerniga i Brudzińskiego dodatnie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 1,
      "brudz": 1
     }
    }
   }
  ]
 },
 {
  "id": "bakteryjne_zapalenie_opon",
  "nazwa": "Bakteryjne zapalenie opon",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Szybko postępujące zakażenie opon i płynu. U dorosłych najczęściej pneumokoki i meningokoki, u starszych także Listeria. Antybiotyk podaje się, zanim rozpoznanie jest pewne.",
  "objawy": [
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "swiatlowstret",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "plyn": "Płyn mętny, dużo granulocytów, białko wysokie, glukoza niska; barwienie i posiew wskazują bakterię.",
   "posiewy": "Krew na posiew przed antybiotykiem, ale bez opóźniania leczenia.",
   "tk_mr": "Przed punkcją przy objawach ogniskowych, napadach, obrzęku tarczy lub zaburzeniach przytomności."
  },
  "slady": [
   "stan pogarsza się z godziny na godzinę",
   "ucho, zatoki, uraz głowy, wyciek płynu z nosa",
   "niedawna operacja neurochirurgiczna lub zastawka"
  ],
  "mylona_z": [
   "wirusowe_zapalenie_opon",
   "opryszczkowe_zapalenie_mozgu",
   "krwotok_podpajeczynowkowy",
   "ropien_mozgu"
  ],
  "pulapki": [
   "brak typowych objawów u niemowląt, osób starszych, uzależnionych od alkoholu i po operacjach głowy",
   "TK przed punkcją nie może opóźnić antybiotyku",
   "Listeria wymaga innego antybiotyku niż pneumokok"
  ],
  "leczenie": {
   "dobre": [
    "natychmiast antybiotyki dożylnie: cefalosporyna III generacji, wankomycyna, przy ryzyku Listerii ampicylina",
    "deksametazon razem z antybiotykiem",
    "leczenie obrzęku mózgu",
    "profilaktyka osób z kontaktu przy meningokokach"
   ],
   "zle": [
    "czekanie na punkcję lub TK z pierwszym antybiotykiem"
   ]
  },
  "przebieg": "Zakażenie meningokokowe zabija czasem w ciągu godzin. Po przebyciu możliwy niedosłuch, napady i zaburzenia poznawcze.",
  "ciekawostka": "Haemophilus influenzae typu b był kiedyś najczęstszą przyczyną u dzieci. Szczepionka niemal go usunęła.",
  "zrodla": [
   {
    "tytul": "Acute Bacterial Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/acute-bacterial-meningitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "opony",
    "t": "Kark sztywny, objawy oponowe dodatnie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/acute-bacterial-meningitis",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 1,
      "brudz": 1
     }
    }
   },
   {
    "b": "plyn",
    "t": "Płyn mętny: to stan nagły, antybiotyk nie czeka.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/acute-bacterial-meningitis",
    "obraz": {
     "typ": "plyn",
     "k": "metny"
    }
   }
  ]
 },
 {
  "id": "wirusowe_zapalenie_opon",
  "nazwa": "Wirusowe (aseptyczne) zapalenie opon",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Gorączka, ból głowy i sztywność karku o łagodniejszym przebiegu niż w zakażeniu bakteryjnym. Mózg nie jest zajęty, więc chory jest przytomny i bez objawów ogniskowych. Najczęściej enterowirusy, latem i wczesną jesienią.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "swiatlowstret",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bole_miesni",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "dni"
   }
  ],
  "badania": {
   "plyn": "Przewaga limfocytów, białko nieco podwyższone, glukoza zwykle bliska normy. Nie wyklucza to z całą pewnością zakażenia bakteryjnego.",
   "pcr": "PCR płynu: enterowirusy, wirusy opryszczki, półpaśca.",
   "serologia": "Przeciwciała IgM w płynie przy podejrzeniu arbowirusów."
  },
  "slady": [
   "najpierw objawy grypowe lub żołądkowe, potem ból głowy",
   "lato, wczesna jesień"
  ],
  "mylona_z": [
   "bakteryjne_zapalenie_opon",
   "neuroborelioza",
   "kleszczowe_zapalenie_mozgu",
   "infekcja_wirusowa",
   "migrena"
  ],
  "pulapki": [
   "splątanie, napady lub niedowład oznaczają zapalenie mózgu, a nie samych opon",
   "ciężko chorego leczy się jak w zakażeniu bakteryjnym do czasu jego wykluczenia",
   "nawracające epizody mogą wynikać z wirusa HSV-2"
  ],
  "leczenie": {
   "dobre": [
    "leczenie objawowe",
    "acyklowir przy podejrzeniu opryszczki lub półpaśca",
    "antybiotyk do czasu wykluczenia bakterii"
   ],
   "zle": [
    "odstawienie antybiotyku u ciężko chorego tylko dlatego, że „wygląda na wirusa”"
   ]
  },
  "przebieg": "Zwykle ustępuje samo.",
  "ciekawostka": "Nawracające zapalenie opon po HSV-2 nosi nazwisko Mollareta, a w płynie widać wtedy charakterystyczne duże komórki.",
  "zrodla": [
   {
    "tytul": "Viral Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/viral-meningitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "opony",
    "t": "Kark sztywny, ale chory przytomny i w logicznym kontakcie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/viral-meningitis",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 1,
      "brudz": 1
     }
    }
   },
   {
    "b": "plyn",
    "t": "Płyn przejrzysty, o rozpoznaniu decyduje liczba i rodzaj komórek.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/viral-meningitis",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   }
  ]
 },
 {
  "id": "krwotok_podpajeczynowkowy",
  "nazwa": "Krwotok podpajęczynówkowy",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Nagłe krwawienie do przestrzeni podpajęczynówkowej, najczęściej z pękniętego tętniaka. Najsilniejszy ból głowy w życiu osiąga szczyt w sekundach, nieraz z utratą przytomności.",
  "objawy": [
   {
    "id": "piorunujacy_bol",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "omdlenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "goraczka",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "tk_mr": "TK bez kontrastu, bardzo czuła w ciągu 6 godzin od początku bólu.",
   "punkcja": "Gdy TK nie pokazuje krwi, a podejrzenie trwa, i nie ma cech wysokiego ciśnienia śródczaszkowego.",
   "naczynia": "Angiografia, angio-TK lub angio-MR wszystkich czterech tętnic: tętniaków bywa kilka.",
   "ekg": "Zmiany potrafią naśladować zawał serca."
  },
  "slady": [
   "chory pamięta dokładny moment, w którym zabolało",
   "ból w trakcie wysiłku",
   "krótkie omdlenie na początku"
  ],
  "mylona_z": [
   "migrena",
   "bakteryjne_zapalenie_opon",
   "rcvs",
   "krwotok_srodmozgowy",
   "apopleksja_przysadki"
  ],
  "pulapki": [
   "na początku kark zwykle nie jest sztywny: sztywnieje w ciągu 24 godzin",
   "poprawa po tryptanie nie wyklucza krwotoku",
   "zmiany w EKG kierują uwagę na serce"
  ],
  "leczenie": {
   "dobre": [
    "ośrodek udarowy",
    "zabezpieczenie tętniaka: koiling lub klipsowanie",
    "nimodypina, by zapobiec skutkom skurczu naczyń",
    "ostrożna kontrola ciśnienia",
    "drenaż komorowy przy wodogłowiu"
   ],
   "zle": [
    "leki przeciwkrzepliwe i przeciwpłytkowe",
    "pozostawienie tętniaka bez zabezpieczenia"
   ]
  },
  "przebieg": "Grożą nawrót krwawienia, skurcz naczyń, wodogłowie i napady.",
  "ciekawostka": "W pierwszej dobie krew w płynie działa jak chemiczne zapalenie opon. Stąd późniejsza sztywność karku i gorączka.",
  "zrodla": [
   {
    "tytul": "Subarachnoid Hemorrhage",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "opony",
    "t": "Po kilku godzinach kark sztywnieje.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 1,
      "brudz": 1
     }
    }
   },
   {
    "b": "plyn",
    "t": "Płyn krwisty równo we wszystkich probówkach, w odróżnieniu od nakłucia naczynia.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage",
    "obraz": {
     "typ": "plyn",
     "k": "krwisty"
    }
   }
  ]
 },
 {
  "id": "infekcja_wirusowa",
  "nazwa": "Grypa i podobne infekcje",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Nagła gorączka z dreszczami, rozbicie, bóle mięśni, ból głowy i kaszel. Ból głowy ze światłowstrętem przy grypie bywa tak silny, że udaje zapalenie opon.",
  "objawy": [
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bole_miesni",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "kaszel_katar",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "swiatlowstret",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "pcr": "Badania molekularne rozróżniają typy grypy; zwykle wystarcza obraz kliniczny i sezon.",
   "parametry": "Temperatura i osłuchiwanie płuc."
  },
  "slady": [
   "chorują ludzie z całej okolicy, nie tylko jeden dom",
   "gorączka i kaszel",
   "sezon grypowy"
  ],
  "mylona_z": [
   "tlenek_wegla",
   "wirusowe_zapalenie_opon",
   "bakteryjne_zapalenie_opon"
  ],
  "pulapki": [
   "cała rodzina z bólem głowy bez gorączki i bez kaszlu: myśl o tlenku węgla",
   "w grypie ze sztywnym karkiem boli każdy ruch szyi, nie tylko pochylanie",
   "po infekcji może pojawić się zespół Guillaina-Barrégo"
  ],
  "leczenie": {
   "dobre": [
    "leczenie objawowe",
    "leki przeciwwirusowe wcześnie u chorych z grupy ryzyka",
    "szczepienie"
   ],
   "zle": [
    "antybiotyk na samą infekcję wirusową"
   ]
  },
  "przebieg": "Ostre objawy mijają w kilka dni, osłabienie i kaszel mogą trwać dłużej. Zagrożeniem jest zapalenie płuc.",
  "ciekawostka": "Typów hemaglutyniny jest 18, a neuraminidazy 11. Stąd nazwy takie jak H1N1.",
  "zrodla": [
   {
    "tytul": "Influenza",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/respiratory-viruses/influenza",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "klasterowy_bol_glowy",
  "nazwa": "Klasterowy ból głowy",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Rozdzierający, zawsze jednostronny ból w okolicy oka, z łzawieniem, zatkanym nosem i zwężoną źrenicą po tej samej stronie. Napady trwają zwykle 30–60 minut i wracają o tej samej porze.",
  "objawy": [
   {
    "id": "bol_oczodolu",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "lzawienie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "opadanie_powiek",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zwezona_zrenica",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   }
  ],
  "badania": {
   "wywiad": "Pora, długość i seryjność napadów wystarczają do rozpoznania.",
   "mr": "Raz, by wykluczyć zmianę w mózgu."
  },
  "slady": [
   "budzi się w nocy o stałej godzinie",
   "w napadzie chodzi po pokoju, uderza głową o ścianę",
   "miesiące spokoju, potem seria",
   "częściej mężczyzna, początek między 20. a 40. rokiem życia"
  ],
  "mylona_z": [
   "migrena",
   "neuralgia_trojdzielna",
   "rozwarstwienie_szyjnej",
   "choroba_zeba"
  ],
  "pulapki": [
   "zespół Hornera poza napadem każe szukać rozwarstwienia tętnicy szyjnej",
   "napady sekundowe to neuralgia lub zespół SUNCT",
   "hemikranie, w odróżnieniu od klasterowego bólu głowy, ustępują po indometacynie"
  ],
  "leczenie": {
   "dobre": [
    "w napadzie tlen przez maskę bezzwrotną lub tryptan pozajelitowo",
    "na krótko prednizon lub blokada nerwu potylicznego większego",
    "profilaktyka: werapamil, lit, topiramat, galkanezumab"
   ],
   "zle": [
    "zwykłe tabletki przeciwbólowe w napadzie: zadziałają, gdy ból już minie"
   ]
  },
  "przebieg": "Seria trwa zwykle 1–3 miesiące, potem przychodzi remisja na miesiące lub lata.",
  "ciekawostka": "Chory z migreną kładzie się w ciemności. Chory z bólem klasterowym nie potrafi usiedzieć. To jedno pytanie często rozstrzyga.",
  "zrodla": [
   {
    "tytul": "Cluster Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/cluster-headache",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "porazenie_kleszczowe",
  "nazwa": "Porażenie kleszczowe",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Rzadkie wstępujące wiotkie porażenie wywołane toksyną ze śliny kleszcza, który żeruje od kilku dni. Opisywane głównie w Ameryce Północnej. Wyjęcie kleszcza leczy.",
  "objawy": [
   {
    "id": "wstepujace_porazenie",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oczoplas",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "ogledziny": "Dokładne obejrzenie całej skóry, z owłosioną skórą głowy i fałdami."
  },
  "slady": [
   "pobyt w Ameryce Północnej, las, łąka",
   "brak apetytu i ospałość przed osłabieniem",
   "kleszcz ukryty we włosach"
  ],
  "mylona_z": [
   "guillain_barre",
   "botulizm",
   "miastenia",
   "poprzeczne_zapalenie_rdzenia"
  ],
  "pulapki": [
   "objawy rosną jeszcze 24–48 godzin po usunięciu kleszcza",
   "to toksyna, nie zakażenie: borelioza to zupełnie inna choroba"
  ],
  "leczenie": {
   "dobre": [
    "usunięcie wszystkich kleszczy",
    "wspomaganie oddechu"
   ],
   "zle": [
    "leczenie jak zespołu Guillaina-Barrégo bez obejrzenia skóry"
   ]
  },
  "przebieg": "Poprawa zaczyna się zwykle kilka godzin po usunięciu kleszcza. Nierozpoznane może zabić.",
  "ciekawostka": "To jedno z niewielu porażeń, które leczy się pęsetą: po wyjęciu kleszcza siła wraca zwykle w ciągu godzin.",
  "zrodla": [
   {
    "tytul": "Tick Paralysis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-01",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/bites-and-stings/tick-paralysis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Wiotki niedowład nóg, odruchów brak.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/bites-and-stings/tick-paralysis",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   }
  ]
 },
 {
  "id": "otepienie",
  "nazwa": "Choroba Alzheimera",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Najczęstsza przyczyna otępienia. Zaczyna się od pamięci świeżej: powtarzane pytania, zgubione rzeczy, zapomniane wizyty. Potem dochodzą język, orientacja w przestrzeni i osąd.",
  "objawy": [
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "zaburzenia_wykonawcze",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "afazja",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "testy_poznawcze": "Ocena pamięci, języka, funkcji wzrokowo-przestrzennych i wykonawczych.",
   "krew": "Szukanie odwracalnych przyczyn, między innymi niedoboru witaminy B12 i chorób tarczycy.",
   "tk_mr": "Wyklucza wodogłowie, guz i krwiak; może pokazać zanik.",
   "plyn": "Biomarkery amyloidu i białka tau w wybranych sytuacjach."
  },
  "slady": [
   "pyta trzeci raz o to samo",
   "rodzina przejmuje rachunki",
   "chód długo prawidłowy",
   "wiek"
  ],
  "mylona_z": [
   "otepienie_naczyniowe",
   "otepienie_lewy",
   "otepienie_czolowo_skroniowe",
   "wodoglowie_normotensyjne",
   "majaczenie",
   "niedobor_b12"
  ],
  "pulapki": [
   "gdy chód zepsuł się przed pamięcią, szukaj wodogłowia normotensyjnego",
   "nagłe pogorszenie to zwykle majaczenie, a nie postęp choroby",
   "depresja potrafi udawać otępienie"
  ],
  "leczenie": {
   "dobre": [
    "wsparcie chorego i opiekuna, bezpieczne otoczenie",
    "inhibitory cholinoesterazy, memantyna",
    "u wybranych chorych przeciwciała przeciw amyloidowi"
   ],
   "zle": [
    "leki cholinolityczne, które pogarszają pamięć"
   ]
  },
  "przebieg": "Postępuje przez lata, z okresami zatrzymania. Pewne rozpoznanie daje dopiero badanie tkanki mózgu.",
  "ciekawostka": "Osoby z dwiema kopiami genu APOE ε4 mają wielokrotnie większe ryzyko, a mimo to większość zachorowań nie jest dziedziczna.",
  "zrodla": [
   {
    "tytul": "Alzheimer Disease",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/alzheimer-disease",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Dementia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/dementia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Cyfry zegara ściśnięte, wskazówki ustawione źle.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/alzheimer-disease",
    "bed": {
     "rys": {
      "sp": {
       "seed": 59,
       "mala": 0.2
      },
      "zg": {
       "uklad": "sciesk",
       "wsk": "zle",
       "kolo": 0.2
      },
      "op": "Spirala płynna. W zegarze cyfry ściśnięte po jednej stronie, wskazówki ustawione źle: zawodzi planowanie."
     }
    }
   },
   {
    "b": "karty",
    "t": "Brakuje nazw zwykłych przedmiotów.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/alzheimer-disease",
    "bed": {
     "mowa": {
      "afazja": "nazywanie"
     }
    }
   }
  ]
 },
 {
  "id": "otepienie_naczyniowe",
  "nazwa": "Otępienie naczyniowe",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Pogorszenie myślenia po udarach albo z powodu choroby małych naczyń. Wcześniej niż pamięć cierpią planowanie i tempo myślenia, a w badaniu widać objawy ogniskowe.",
  "objawy": [
   {
    "id": "zaburzenia_wykonawcze",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "stopniowe_pogarszanie",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "otepienie",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "hiperrefleksja",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "babinski",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "afazja",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "tk_mr": "Zawały, zatoki lakunarne, zmiany istoty białej.",
   "testy_poznawcze": "Funkcje wykonawcze gorsze od pamięci."
  },
  "slady": [
   "przebyte udary",
   "nadciśnienie, cukrzyca, palenie",
   "pogorszenie skokami: gorzej, chwila spokoju, znów gorzej",
   "chory widzi swoje braki i jest przygnębiony"
  ],
  "mylona_z": [
   "otepienie",
   "wodoglowie_normotensyjne",
   "otepienie_lewy"
  ],
  "pulapki": [
   "choroba małych naczyń postępuje powoli i bez skoków",
   "często współistnieje z chorobą Alzheimera",
   "napadowy śmiech lub płacz może być objawem uszkodzenia dróg, a nie nastroju"
  ],
  "leczenie": {
   "dobre": [
    "leczenie czynników ryzyka naczyniowego",
    "zapobieganie kolejnym udarom",
    "inhibitory cholinoesterazy i memantyna, gdy możliwa jest też choroba Alzheimera"
   ],
   "zle": [
    "uznanie wszystkiego za „wiek” bez leczenia nadciśnienia i cukrzycy"
   ]
  },
  "przebieg": "Każdy kolejny udar dokłada ubytek. Opanowanie czynników ryzyka może spowolnić postęp.",
  "ciekawostka": "Czasem wystarczy jeden mały zawał w strategicznym miejscu, by zaburzyć myślenie.",
  "zrodla": [
   {
    "tytul": "Vascular Cognitive Impairment and Dementia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/vascular-cognitive-impairment-and-dementia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zegar źle zaplanowany: funkcje wykonawcze zawodzą przed pamięcią.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/vascular-cognitive-impairment-and-dementia",
    "bed": {
     "rys": {
      "sp": {
       "seed": 59,
       "mala": 0.2
      },
      "zg": {
       "uklad": "sciesk",
       "wsk": "zle",
       "kolo": 0.2
      },
      "op": "Spirala płynna. W zegarze cyfry ściśnięte po jednej stronie, wskazówki ustawione źle: zawodzi planowanie."
     }
    }
   },
   {
    "b": "skokowy",
    "t": "Żywe odruchy jako ślad przebytych udarów.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/vascular-cognitive-impairment-and-dementia",
    "bed": {
     "odr": {
      "sko": {
       "P": 2,
       "L": 2
      },
      "klonus": {
       "P": 1,
       "L": 1
      }
     }
    }
   }
  ]
 },
 {
  "id": "choroba_zeba",
  "nazwa": "Zapalenie miazgi zęba",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Ból zęba od próchnicy, urazu albo wielokrotnych napraw. Zimno, słodkie lub ciepło wywołuje ból; w postaci nieodwracalnej trwa on minutami albo pojawia się sam.",
  "objawy": [
   {
    "id": "bol_zeba",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "bol_szyi_twarzy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "badanie_zebow": "Próba zimna, ciepła i opukiwania, badanie żywotności miazgi.",
   "rtg": "Zdjęcie zębów, gdy trzeba szukać ropnia przy korzeniu."
  },
  "slady": [
   "ból po zimnym, gorącym lub słodkim",
   "ząb „za wysoki” przy nagryzaniu",
   "nieleczona próchnica"
  ],
  "mylona_z": [
   "neuralgia_trojdzielna",
   "klasterowy_bol_glowy"
  ],
  "pulapki": [
   "chory może pomylić szczękę z żuchwą, ale nie prawą stronę z lewą",
   "przerwa w bólu może oznaczać martwicę miazgi, a nie wyleczenie",
   "zdrowych zębów nie usuwa się z powodu bólu wywołanego dotykiem skóry"
  ],
  "leczenie": {
   "dobre": [
    "usunięcie próchnicy i wypełnienie",
    "leczenie kanałowe albo usunięcie zęba w zapaleniu nieodwracalnym",
    "antybiotyk, gdy szerzy się zakażenie"
   ],
   "zle": [
    "usuwanie kolejnych zębów bez potwierdzenia, że to one bolą"
   ]
  },
  "przebieg": "Nieleczone prowadzi do ropnia. Zakażenie z górnych zębów może dotrzeć do zatoki jamistej, opon i mózgu.",
  "ciekawostka": "W zapaleniu odwracalnym ból gaśnie 1–2 sekundy po zabraniu bodźca. Ta krótka chwila decyduje, czy wystarczy plomba.",
  "zrodla": [
   {
    "tytul": "Pulpitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/dental-disorders/common-dental-disorders/pulpitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "rwa_kulszowa",
  "nazwa": "Rwa kulszowa",
  "kategoria": "rdzen",
  "grupa": "rdzen",
  "skrot": "Ból z uciśniętego korzenia L4, L5 lub S1, który biegnie pośladkiem i tyłem nogi poniżej kolana. Najczęściej winna jest przepuklina krążka. Zwykle ustępuje bez operacji.",
  "objawy": [
   {
    "id": "bol_nogi",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "bol_krzyza",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bole_korzeniowe",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "badanie_nogi": "Unoszenie wyprostowanej nogi wywołuje ból promieniujący; ból przy unoszeniu zdrowej nogi jest bardziej swoisty.",
   "mr": "Przy ubytkach neurologicznych albo gdy ból trwa ponad 6 tygodni.",
   "emg": "Gdy obraz i objawy się nie zgadzają."
  },
  "slady": [
   "ból nasila kaszel i parcie",
   "jedna noga, nie dwie",
   "zaczęło się przy dźwiganiu"
  ],
  "mylona_z": [
   "zespol_ogona_konskiego",
   "stenoza_ledzwiowa",
   "guz_kregoslupa",
   "neuropatia_obwodowa"
  ],
  "pulapki": [
   "obie nogi, krocze albo pęcherz to już nie rwa, tylko pilny rezonans",
   "przepuklina L5/S1 może znieść odruch skokowy, a L3/L4 kolanowy",
   "ból nocny i nowotwór w wywiadzie zmieniają plan"
  ],
  "leczenie": {
   "dobre": [
    "ruch w granicach bólu, leki przeciwbólowe, fizjoterapia",
    "leki na ból neuropatyczny",
    "operacja przy postępującym niedowładzie lub bólu nie do opanowania"
   ],
   "zle": [
    "długie leżenie w łóżku",
    "operacja od razu, bez ubytków neurologicznych"
   ]
  },
  "przebieg": "U większości chorych ból mija w ciągu tygodni.",
  "ciekawostka": "Test wyprostowanej nogi można zrobić ukradkiem na siedząco: wystarczy poprosić o wyprostowanie kolana „do badania stopy”.",
  "zrodla": [
   {
    "tytul": "Lumbosacral Radiculopathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbosacral-radiculopathy",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "guz_kregoslupa",
  "nazwa": "Guz kręgosłupa lub rdzenia",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Guz w rdzeniu albo obok niego. Większość guzów zewnątrzoponowych to przerzuty z płuca, piersi, prostaty, nerki lub tarczycy, a wewnątrzoponowe są zwykle łagodne. Pierwszy jest ból, potem ubytki.",
  "objawy": [
   {
    "id": "bol_nocny",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "bol_krzyza",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "bole_korzeniowe",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "niedowlad_nog",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "poziom_czucia",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "hiperrefleksja",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "Badanie z wyboru, w trybie nagłym przy objawach ucisku rdzenia.",
   "biopsja": "Czasem potrzebna do rozpoznania rodzaju guza."
  },
  "slady": [
   "ból budzi w nocy lub nad ranem, a w ciągu dnia słabnie",
   "nowotwór w przeszłości",
   "ból stopniowo narasta mimo leków"
  ],
  "mylona_z": [
   "rwa_kulszowa",
   "ropien_nadtwardowkowy_kregoslupa",
   "stwardnienie_rozsiane",
   "jamistosc_rdzenia",
   "mielopatia_szyjna"
  ],
  "pulapki": [
   "nowy ból pleców u osoby po leczeniu nowotworu to przerzut, dopóki rezonans nie powie inaczej",
   "niedowład nóg z poziomem czucia to stan nagły",
   "guz w szyi może dać objawy i w rękach, i w nogach"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy przy ucisku rdzenia",
    "usunięcie guza, radioterapia"
   ],
   "zle": [
    "czekanie z rezonansem, gdy nogi słabną"
   ]
  },
  "przebieg": "O wyniku decyduje sprawność w chwili rozpoczęcia leczenia.",
  "ciekawostka": "Miejsce guza podpowiada jego charakter: na zewnątrz opony zwykle przerzut, wewnątrz worka oponowego zwykle guz łagodny.",
  "zrodla": [
   {
    "tytul": "Spinal Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/spinal-tumors",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruchy żywe poniżej ucisku, klonus.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/spinal-tumors",
    "bed": {
     "odr": {
      "sko": {
       "P": 2,
       "L": 2
      },
      "klonus": {
       "P": 1,
       "L": 1
      }
     }
    }
   }
  ]
 },
 {
  "id": "neuropatia_obwodowa",
  "nazwa": "Polineuropatia",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Rozlane uszkodzenie nerwów obwodowych, zwykle symetryczne i zaczynające się od stóp. Najczęstsze przyczyny to cukrzyca i alkohol, ale lista jest długa.",
  "objawy": [
   {
    "id": "rekawiczki_skarpetki",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "bole_strzelajace",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_czucia_glebokiego",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zniesione_odruchy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "hipotonia_ortostatyczna",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "emg": "EMG i badanie przewodnictwa u każdego: czy uszkodzona jest osłonka, czy akson.",
   "krew": "Glikemia, witamina B12 i inne badania dobrane do obrazu.",
   "badanie_czucia": "Granica zaburzeń przesuwa się od stóp w górę, potem dochodzą dłonie."
  },
  "slady": [
   "pieczenie stóp w nocy",
   "cukrzyca, alkohol, chemioterapia",
   "nie czuje kamyka w bucie"
  ],
  "mylona_z": [
   "cidp",
   "guillain_barre",
   "niedobor_b12",
   "zespol_ogona_konskiego",
   "rwa_kulszowa"
  ],
  "pulapki": [
   "wygórowane odruchy nie pasują do samej neuropatii: szukaj choroby rdzenia",
   "szybki postęp w dniach to zespół Guillaina-Barrégo",
   "niedowład większy niż zanik mięśni sugeruje uszkodzenie osłonki, które można leczyć"
  ],
  "leczenie": {
   "dobre": [
    "leczenie przyczyny",
    "leki na ból neuropatyczny: gabapentynoidy, leki przeciwdepresyjne",
    "leczenie immunologiczne w postaciach demielinizacyjnych",
    "ochrona stóp i rehabilitacja"
   ],
   "zle": [
    "leczenie samego bólu bez szukania przyczyny"
   ]
  },
  "przebieg": "Aksonalne naprawiają się powoli i nie do końca, demielinizacyjne często dobrze odpowiadają na leczenie.",
  "ciekawostka": "Zaczyna się od stóp z prostego powodu: najdłuższe aksony najtrudniej utrzymać.",
  "zrodla": [
   {
    "tytul": "Polyneuropathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/polyneuropathy",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruchy skokowe osłabione lub zniesione.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/polyneuropathy",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   },
   {
    "b": "romberg",
    "t": "Po zamknięciu oczu traci równowagę: brakuje czucia ułożenia.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/polyneuropathy",
    "bed": {
     "mozdzek": {
      "romberg": true
     }
    }
   }
  ]
 },
 {
  "id": "neurocysticerkoza_solium",
  "nazwa": "Neurocysticerkoza (Taenia solium)",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Larwy tasiemca uzbrojonego w mózgu po połknięciu jego jaj z ludzkim kałem. Latami nie dają objawów; gdy zamierają, wywołują zapalenie i napady padaczkowe.",
  "objawy": [
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "splatanie",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "tarcza_zastoinowa",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "tk_mr": "Torbiele, zwapnienia, wzmocnienie wokół zamierających larw.",
   "serologia": "Badanie przeciwciał uzupełnia obrazowanie.",
   "kal": "Jaja tasiemca w kale ma mniej niż połowa chorych."
  },
  "slady": [
   "pobyt w regionie, gdzie tasiemiec jest częsty",
   "domownik z tasiemcem",
   "pierwszy napad padaczkowy u dorosłego"
  ],
  "mylona_z": [
   "guz_mozgu",
   "ropien_mozgu",
   "neurocysticerkoza_crassiceps",
   "toksoplazmoza_mozgu"
  ],
  "pulapki": [
   "nie choruje się od zjedzenia wągrów w mięsie (to daje tasiemca w jelicie), tylko od połknięcia jaj",
   "lek przeciwpasożytniczy bez osłony steroidem może nasilić zapalenie",
   "leczenie zależy od liczby, miejsca i stadium torbieli"
  ],
  "leczenie": {
   "dobre": [
    "konsultacja eksperta",
    "glikokortykosteroidy i leki przeciwpadaczkowe",
    "w wybranych sytuacjach albendazol lub prazykwantel",
    "czasem operacja lub zastawka"
   ],
   "zle": [
    "odruchowe podanie leku przeciwpasożytniczego przy obrzęku mózgu"
   ]
  },
  "przebieg": "Objawy pojawiają się zwykle lata po zakażeniu.",
  "ciekawostka": "Wegetarianin też może zachorować: wystarczy jedzenie przygotowane przez nosiciela tasiemca, który nie umył rąk.",
  "zrodla": [
   {
    "tytul": "Taenia Solium (Pork Tapeworm) Infection and Cysticercosis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/cestodes-tapeworms/taenia-solium-pork-tapeworm-infection-and-cysticercosis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Helminthic Brain Infections",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/helminthic-brain-infections",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: wyładowania padaczkokształtne.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/cestodes-tapeworms/taenia-solium-pork-tapeworm-infection-and-cysticercosis",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   {
    "b": "rys",
    "t": "Mała zmiana w korze wzrokowej między napadami nie psuje rysunku.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 47
      },
      "zg": {
       "kolo": 0.2
      },
      "op": "Spirala płynna, zegar kompletny. Obok zegara dorysował małe oko i je przekreślił."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "przeciwpasozytniczy",
    "b": "Lek przeciwpasożytniczy bez przygotowania",
    "t": "Ginące larwy wywołują obrzęk mózgu. Steroid włącza się kilka dni wcześniej, a przy larwach w oku lub rdzeniu leku się nie podaje.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/cestodes-tapeworms/taenia-solium-pork-tapeworm-infection-and-cysticercosis"
   }
  ],
  "nagle": [
   {
    "n": "Ostre wodogłowie",
    "t": "Torbiel na drodze płynu mózgowo-rdzeniowego może zamknąć jego odpływ.",
    "rob": "Neurochirurg, zabezpieczenie oddechu, pilny obraz i odbarczenie komór.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/helminthic-brain-infections"
   }
  ]
 },
 {
  "id": "idiopatyczne_nadcisnienie",
  "nazwa": "Idiopatyczne nadciśnienie śródczaszkowe",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Wysokie ciśnienie śródczaszkowe bez guza i bez wodogłowia, najczęściej u kobiet w wieku rozrodczym z nadwagą. Codzienny ból głowy, a prawdziwą stawką jest wzrok.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "tarcza_zastoinowa",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "przemijajace_zaniewidzenie",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "szum_pulsacyjny",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "ubytki_pola_widzenia",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "MR z wenografią: bez guza i zakrzepicy, możliwe zwężenie zatoki poprzecznej.",
   "punkcja": "Po obrazowaniu: wysokie ciśnienie otwarcia, prawidłowy skład płynu.",
   "pole_widzenia": "Badanie pola widzenia i dna oka, także bez skarg na wzrok, a potem regularnie."
  },
  "slady": [
   "młoda kobieta, przyrost masy ciała",
   "zaciemnienia przy schylaniu",
   "tetracykliny, duże ilości witaminy A"
  ],
  "mylona_z": [
   "zakrzepica_zatok",
   "guz_mozgu",
   "migrena",
   "bakteryjne_zapalenie_opon"
  ],
  "pulapki": [
   "widzenie ginie od obwodu, więc chory długo tego nie zauważa",
   "bez wenografii łatwo przeoczyć zakrzepicę zatok",
   "obrzęk tarcz bywa jednostronny albo nie ma go wcale"
  ],
  "leczenie": {
   "dobre": [
    "zmniejszenie masy ciała",
    "acetazolamid lub topiramat",
    "gdy wzrok się pogarsza: fenestracja osłonki nerwu wzrokowego, zastawka lub stent żylny"
   ],
   "zle": [
    "leczenie samego bólu bez kontroli wzroku"
   ]
  },
  "przebieg": "Utracone widzenie zwykle nie wraca, nawet gdy ciśnienie spadnie.",
  "ciekawostka": "Dawniej chorobę nazywano „guzem rzekomym mózgu”: objawy jak przy guzie, a guza nie ma.",
  "zrodla": [
   {
    "tytul": "Idiopathic Intracranial Hypertension",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/idiopathic-intracranial-hypertension",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "plyn",
    "t": "Płyn przejrzysty, skład prawidłowy, wysokie ciśnienie otwarcia.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/idiopathic-intracranial-hypertension",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   }
  ]
 },
 {
  "id": "guz_mozgu",
  "nazwa": "Guz mózgu",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Zbiorcza hipoteza dla guzów pierwotnych i przerzutów. Ból głowy narasta i bywa najgorszy po przebudzeniu, dochodzą napady, zmiana zachowania i objawy ogniskowe zależne od miejsca.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "tarcza_zastoinowa",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "afazja",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "MR z gadolinem, ewentualnie TK z kontrastem.",
   "biopsja": "Rozpoznanie rodzaju guza i jego cech molekularnych.",
   "tk_klatki": "Przy kilku ogniskach szukaj guza pierwotnego."
  },
  "slady": [
   "pierwszy napad padaczkowy u dorosłego",
   "ból budzi nad ranem i nasila się przy parciu",
   "rodzina zauważa, że chory się zmienił"
  ],
  "mylona_z": [
   "ropien_mozgu",
   "udar_tetniczy",
   "przewlekly_krwiak_podtwardowkowy",
   "stwardnienie_rozsiane",
   "idiopatyczne_nadcisnienie"
  ],
  "pulapki": [
   "obrzęk tarczy ma tylko około jedna czwarta do jednej trzeciej chorych",
   "wymioty bez nudności mogą oznaczać wysokie ciśnienie śródczaszkowe",
   "punkcja przy guzie grozi wgłobieniem"
  ],
  "leczenie": {
   "dobre": [
    "deksametazon przy obrzęku wokół guza",
    "operacja, radioterapia, chemioterapia zależnie od rodzaju",
    "leki przeciwpadaczkowe po napadzie"
   ],
   "zle": [
    "punkcja lędźwiowa bez obrazowania",
    "steroid przed biopsją, gdy podejrzewasz chłoniaka"
   ]
  },
  "przebieg": "Zależy od rodzaju guza, miejsca i wieku.",
  "ciekawostka": "Przerzuty do mózgu są około 10 razy częstsze niż guzy pierwotne, a ponad 80% z nich jest mnogich.",
  "zrodla": [
   {
    "tytul": "Overview of Central Nervous System Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Primary Brain Lymphomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/primary-brain-lymphomas",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "pole",
    "t": "Ubytek w lewej połowie pola widzenia obu oczu przy zmianie po prawej stronie.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "bed": {
     "pole": {
      "typ": "polowicze_L"
     }
    }
   },
   {
    "b": "eeg",
    "t": "EEG: ognisko wyładowań.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   }
  ]
 },
 {
  "id": "tia",
  "nazwa": "Przemijający napad niedokrwienny (TIA)",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Nagły ogniskowy ubytek, który ustępuje bez śladu zawału w MR. Zwykle trwa krócej niż godzinę. To ostrzeżenie przed udarem, a nie jego łagodna odmiana.",
  "objawy": [
   {
    "id": "nagly_poczatek",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "afazja",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "przemijajace_zaniewidzenie",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zawroty",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "mr": "Obrazowanie dyfuzyjne bez świeżego zawału.",
   "naczynia": "Obrazowanie tętnic szyjnych i mózgowych.",
   "ekg": "Szukanie migotania przedsionków.",
   "krew": "Glikemia, bo hipoglikemia daje podobny obraz."
  },
  "slady": [
   "„już mi przeszło”",
   "ciemna zasłona na jednym oku przez kilka minut",
   "ręka, która na chwilę przestała słuchać"
  ],
  "mylona_z": [
   "migrena",
   "padaczka",
   "hipoglikemia",
   "udar_tetniczy"
  ],
  "pulapki": [
   "ustąpienie objawów nie zwalnia z diagnostyki",
   "samo omdlenie albo splątanie rzadko jest TIA",
   "aura migrenowa narasta stopniowo, a TIA zaczyna się nagle"
  ],
  "leczenie": {
   "dobre": [
    "leki przeciwpłytkowe, statyna",
    "leki przeciwkrzepliwe przy migotaniu przedsionków",
    "udrożnienie istotnie zwężonej tętnicy szyjnej"
   ],
   "zle": [
    "odesłanie do domu bez szukania przyczyny"
   ]
  },
  "przebieg": "Objawy mijają, ale ryzyko udaru pozostaje, dopóki przyczyna nie jest leczona.",
  "ciekawostka": "Zaniewidzenie na jedno oko przy TIA trwa zwykle krócej niż pięć minut. Łatwo je zlekceważyć.",
  "zrodla": [
   {
    "tytul": "Transient Ischemic Attack",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-01",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/transient-ischemic-attack",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "krwotok_srodmozgowy",
  "nazwa": "Krwotok śródmózgowy",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Krwawienie do miąższu mózgu, najczęściej z powodu nadciśnienia. Nagły ból głowy, wymioty, narastający niedowład i zaburzenia przytomności. Mały krwotok wygląda jak udar niedokrwienny.",
  "objawy": [
   {
    "id": "nagly_poczatek",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zwezona_zrenica",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   }
  ],
  "badania": {
   "tk_mr": "TK lub MR natychmiast: krew widać od razu.",
   "krew": "Glikemia przy łóżku, krzepnięcie.",
   "naczynia": "Gdy wiek lub miejsce krwawienia sugeruje malformację albo tętniak."
  },
  "slady": [
   "nieleczone nadciśnienie",
   "lek przeciwkrzepliwy",
   "początek w czasie wysiłku",
   "objawy narastają na oczach"
  ],
  "mylona_z": [
   "udar_tetniczy",
   "krwotok_podpajeczynowkowy",
   "guz_mozgu",
   "malformacja_tetniczo_zylna"
  ],
  "pulapki": [
   "bez obrazowania nie da się odróżnić go od udaru niedokrwiennego",
   "u starszych ból głowy bywa słaby lub nieobecny",
   "krwotok do móżdżku grozi szybkim wodogłowiem"
  ],
  "leczenie": {
   "dobre": [
    "odwrócenie działania leków przeciwkrzepliwych",
    "kontrolowane obniżenie ciśnienia bez wahań",
    "operacja przy dużym krwiaku móżdżku i w wybranych krwiakach płatowych",
    "drenaż komorowy przy wodogłowiu"
   ],
   "zle": [
    "leczenie trombolityczne",
    "leki przeciwpłytkowe i przeciwkrzepliwe w ostrej fazie"
   ]
  },
  "przebieg": "Duży krwotok bywa śmiertelny w ciągu dni. U osób, które przeżyją, ubytki mogą się wyraźnie cofnąć.",
  "ciekawostka": "Krwotok potrafi mniej zniszczyć tkankę niż zawał: krew rozsuwa włókna i potem się wchłania.",
  "zrodla": [
   {
    "tytul": "Intracerebral Hemorrhage",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/intracerebral-hemorrhage",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "pole",
    "t": "Ubytek w lewej połowie pola widzenia przy krwotoku po prawej stronie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/intracerebral-hemorrhage",
    "bed": {
     "pole": {
      "typ": "polowicze_L"
     }
    }
   }
  ]
 },
 {
  "id": "malformacja_tetniczo_zylna",
  "nazwa": "Malformacja tętniczo-żylna mózgu",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Kłębek naczyń, w którym krew z tętnic płynie wprost do żył. Ujawnia się krwotokiem, napadami padaczkowymi albo bólem głowy, zwykle u młodych dorosłych.",
  "objawy": [
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "nagly_poczatek",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "godziny"
   }
  ],
  "badania": {
   "mr": "MR i angio-MR często pokazują kłębek naczyń.",
   "naczynia": "Angiografia subtrakcyjna potwierdza rozpoznanie i pozwala planować leczenie.",
   "tk_mr": "TK w ostrym krwotoku."
  },
  "slady": [
   "krwotok mózgowy u młodej osoby bez nadciśnienia",
   "napady ogniskowe od lat",
   "przypadkowe znalezisko na MR"
  ],
  "mylona_z": [
   "krwotok_srodmozgowy",
   "guz_mozgu",
   "padaczka",
   "krwotok_podpajeczynowkowy"
  ],
  "pulapki": [
   "po pierwszym krwawieniu ryzyko następnego jest większe",
   "nie każdą malformację trzeba leczyć: zabieg też niesie ryzyko"
  ],
  "leczenie": {
   "dobre": [
    "po krwawieniu zwykle leczenie zabiegowe: operacja, radiochirurgia, embolizacja lub ich połączenie",
    "przy niskim ryzyku obserwacja"
   ],
   "zle": [
    "leczenie bez porównania ryzyka zabiegu i ryzyka krwawienia"
   ]
  },
  "przebieg": "Przez lata może nie dawać objawów.",
  "ciekawostka": "Wiele malformacji odkrywa się przypadkiem, przy badaniu zrobionym z zupełnie innego powodu.",
  "zrodla": [
   {
    "tytul": "Cerebral Arteriovenous Malformations (AVMs)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/cerebral-arteriovenous-malformations-avms",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: ognisko wyładowań w sąsiedztwie malformacji.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/cerebral-arteriovenous-malformations-avms",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   }
  ]
 },
 {
  "id": "pres",
  "nazwa": "Zespół odwracalnej tylnej encefalopatii (PRES)",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Ostry obrzęk mózgu, głównie w okolicach ciemieniowo-potylicznych. Splątanie, napady, zaburzenia widzenia i ból głowy po skoku ciśnienia, w rzucawce, niewydolności nerek albo przy lekach immunosupresyjnych.",
  "objawy": [
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "mr": "Obustronny podkorowy obrzęk naczyniopochodny, najczęściej ciemieniowo-potyliczny.",
   "parametry": "Ciśnienie tętnicze i jego wahania.",
   "krew": "Czynność nerek.",
   "eeg": "Gdy świadomość nie wraca: czy trwa stan padaczkowy."
  },
  "slady": [
   "ciąża lub połóg",
   "przeszczep i leki immunosupresyjne",
   "chemioterapia",
   "chory nagle nie widzi, a oczy są zdrowe"
  ],
  "mylona_z": [
   "zakrzepica_zatok",
   "rcvs",
   "udar_tetniczy",
   "opryszczkowe_zapalenie_mozgu"
  ],
  "pulapki": [
   "nazwa myli: zmiany nie zawsze są tylko z tyłu i nie zawsze w pełni odwracalne",
   "ciśnienie bywa prawidłowe",
   "może współistnieć z RCVS"
  ],
  "leczenie": {
   "dobre": [
    "usunięcie czynnika wyzwalającego",
    "ostrożne obniżanie ciśnienia",
    "leczenie napadów",
    "leczenie rzucawki i zakończenie ciąży, gdy to ona jest przyczyną"
   ],
   "zle": [
    "dalsze podawanie leku, który wywołał zespół",
    "gwałtowne wahania ciśnienia"
   ]
  },
  "przebieg": "Zwykle cofa się po usunięciu przyczyny. Ciężkie postacie z krwotokiem mogą zostawić ślad albo zabić.",
  "ciekawostka": "Oczy działają, ale kora wzrokowa nie: chory może nie widzieć mimo prawidłowego dna oka i źrenic.",
  "zrodla": [
   {
    "tytul": "Posterior Reversible Encephalopathy Syndrome: Clinical Features and Outcome",
    "wydawca": "Frontiers in Neurology",
    "aktualizacja": "2020-02",
    "url": "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2020.00071/full",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: rozlane zwolnienie czynności.",
    "zrodlo": "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2020.00071/full",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "rcvs",
  "nazwa": "Zespół odwracalnego skurczu naczyń mózgowych (RCVS)",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Nawracające piorunujące bóle głowy z odwracalnym skurczem tętnic mózgu. Wyzwala je wysiłek, seks, kąpiel, emocje, połóg i leki obkurczające naczynia.",
  "objawy": [
   {
    "id": "piorunujacy_bol",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "naczynia": "Odcinkowe zwężenia tętnic („sznur paciorków”). Na początku obraz bywa prawidłowy, trzeba go powtórzyć.",
   "tk_mr": "Wyklucza krwotok; możliwa krew na wypukłości mózgu.",
   "punkcja": "Gdy trzeba wykluczyć krwotok i zapalenie."
  },
  "slady": [
   "kilka „najgorszych bólów w życiu” w ciągu tygodnia",
   "połóg",
   "triptany, leki przeciwdepresyjne, leki na katar, marihuana"
  ],
  "mylona_z": [
   "krwotok_podpajeczynowkowy",
   "migrena",
   "zakrzepica_zatok",
   "rozwarstwienie_szyjnej",
   "apopleksja_przysadki"
  ],
  "pulapki": [
   "pierwszy piorunujący ból to krwotok podpajęczynówkowy, dopóki go nie wykluczysz",
   "prawidłowe naczynia w pierwszym tygodniu nie wykluczają RCVS",
   "tryptan podany na „migrenę” może nasilić skurcz"
  ],
  "leczenie": {
   "dobre": [
    "odstawienie czynnika wyzwalającego",
    "leczenie bólu",
    "często blokery kanału wapniowego, choć dowody są słabe",
    "obserwacja pod kątem udaru i krwotoku"
   ],
   "zle": [
    "triptany i inne leki obkurczające naczynia"
   ]
  },
  "przebieg": "U około 90% chorych bóle i skurcz ustępują w 1–3 miesiące. Mniej więcej co dziesiąty doznaje powikłań.",
  "ciekawostka": "Kilka piorunujących bólów w ciągu paru dni przemawia bardziej za RCVS niż za tętniakiem, który zwykle krwawi raz.",
  "zrodla": [
   {
    "tytul": "Reversible Cerebral Vasoconstriction Syndrome: Presentation, Diagnosis, and Treatment of a Complex Neurovascular Disorder",
    "wydawca": "Practical Neurology",
    "aktualizacja": "",
    "url": "https://practicalneurology.com/diseases-diagnoses/headache-pain/headache-horizons-reversible-cerebral-vasoconstriction-syndrome-presentation-diagnosis-and-treatment-of-a-complex-neurovascular-disorder/32145/",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Approach to the Patient With Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/approach-to-the-patient-with-headache",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "olbrzymiokomorkowe_tetnic",
  "nazwa": "Olbrzymiokomórkowe zapalenie tętnic",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Zapalenie dużych tętnic u osób starszych. Nowy ból głowy, tkliwa skroń, ból żuchwy przy żuciu i groźba nagłej ślepoty. Steroid podaje się przed potwierdzeniem.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "tkliwosc_skroni",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "chromanie_zuchwy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "przemijajace_zaniewidzenie",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "goraczka_podgoraczkowa",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "bole_miesni",
    "czestosc": "czesto",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "krew": "OB i CRP zwykle podwyższone, morfologia.",
   "naczynia": "USG tętnicy skroniowej.",
   "biopsja": "Biopsja tętnicy skroniowej; steroidu nie odkłada się do jej wyniku."
  },
  "slady": [
   "boli przy czesaniu",
   "ból i sztywność barków oraz bioder rano",
   "gorączka bez przyczyny u seniora"
  ],
  "mylona_z": [
   "napieciowy_bol_glowy",
   "choroba_zeba",
   "neuralgia_trojdzielna",
   "tia"
  ],
  "pulapki": [
   "chwilowe zaniewidzenie może wyprzedzać trwałą ślepotę",
   "leczone zbyt późno zabiera drugie oko",
   "ból żuchwy kieruje do dentysty"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy natychmiast",
    "tocilizumab",
    "czasem mała dawka kwasu acetylosalicylowego"
   ],
   "zle": [
    "czekanie ze steroidem na biopsję"
   ]
  },
  "przebieg": "Dobrze reaguje na leczenie, ale utracone widzenie zwykle nie wraca.",
  "ciekawostka": "Ból przy żuciu to „chromanie” mięśni żuchwy: ten sam mechanizm, co ból łydki u palacza.",
  "zrodla": [
   {
    "tytul": "Giant Cell Arteritis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis",
    "dostep": "2026-12-25"
   },
   {
    "tytul": "Temporal arteritis",
    "wydawca": "NHS",
    "aktualizacja": "2023-08-14",
    "url": "https://www.nhs.uk/conditions/temporal-arteritis/",
    "dostep": "2026-12-25"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Rysunki prawidłowe: choroba siedzi w tętnicach głowy, a nie w myśleniu.",
    "zrodlo": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis",
    "bed": {
     "rys": {
      "sp": {
       "seed": 63,
       "drz": 0.03
      },
      "zg": {
       "kolo": 0.15
      },
      "op": "Spirala płynna, zegar kompletny. Ręka krawcowej. Tylko kartkę przesunęła na lewą stronę."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "czekanie_biopsja",
    "b": "Biopsja przed pierwszą dawką steroidu",
    "t": "Leczenia nie odkłada się do biopsji: wycinek można pobrać nawet dwa tygodnie po jego rozpoczęciu, a utracony wzrok nie wraca.",
    "zrodlo": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis"
   }
  ],
  "nagle": [
   {
    "n": "Gaśnie drugie oko",
    "t": "Po krótkich zaniewidzeniach może szybko przyjść trwała utrata wzroku, bez leczenia także w drugim oku.",
    "rob": "Od razu steroid, przy zaburzeniach widzenia dożylnie, i pilnie okulista.",
    "zrodlo": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis"
   }
  ]
 },
 {
  "id": "zawal_rdzenia",
  "nazwa": "Zawał rdzenia kręgowego",
  "kategoria": "naczyniowe",
  "grupa": "naczyniowe",
  "skrot": "Nagły ból pleców z opasującym uciskiem, a po kilku minutach obustronny wiotki niedowład. Giną ból i temperatura, a czucie ułożenia zostaje, bo zwykle cierpi tętnica rdzeniowa przednia.",
  "objawy": [
   {
    "id": "nagly_bol_plecow",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "niedowlad_nog",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "rozszczepienie_czucia",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "poziom_czucia",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nagly_poczatek",
    "czestosc": "zawsze",
    "od": "godziny"
   }
  ],
  "badania": {
   "mr": "MR rdzenia: rozpoznanie i wykluczenie ucisku.",
   "naczynia": "Ocena aorty przy podejrzeniu rozwarstwienia."
  },
  "slady": [
   "operacja aorty",
   "miażdżyca",
   "chory pamięta minutę początku"
  ],
  "mylona_z": [
   "poprzeczne_zapalenie_rdzenia",
   "ucisk_rdzenia",
   "guillain_barre"
  ],
  "pulapki": [
   "zachowane czucie wibracji nie wyklucza ciężkiego uszkodzenia rdzenia",
   "początek w minuty odróżnia zawał od zapalenia, które narasta godzinami i dniami",
   "rozwarstwienie aorty może być przyczyną"
  ],
  "leczenie": {
   "dobre": [
    "leczenie przyczyny, jeśli jest możliwe",
    "leczenie wspomagające, opieka nad pęcherzem i skórą, rehabilitacja"
   ],
   "zle": [
    "założenie zapalenia bez oceny aorty"
   ]
  },
  "przebieg": "Część ubytków może się cofnąć po pierwszych dniach.",
  "ciekawostka": "Rdzeń ma jedną tętnicę z przodu i dwie z tyłu. Dlatego przód, z drogami ruchu i bólu, cierpi najczęściej.",
  "zrodla": [
   {
    "tytul": "Spinal Cord Infarction",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-cord-infarction",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "W ostrej fazie wiotko i bez odruchów.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-cord-infarction",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   },
   {
    "b": "usg",
    "t": "Zaleganie moczu: pęcherz nie opróżnia się.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-cord-infarction",
    "bed": {
     "pech": {
      "zaleg": 1
     }
    }
   }
  ]
 },
 {
  "id": "padaczka",
  "nazwa": "Padaczka i napady padaczkowe",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Skłonność do nawracających, niesprowokowanych napadów. Napad trwa zwykle 1–2 minuty, a po uogólnionym chory jest senny i splątany. Jeden napad to jeszcze nie padaczka.",
  "objawy": [
   {
    "id": "napady",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "przygryzienie_jezyka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "aura",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "eeg": "Wyładowania padaczkokształtne; prawidłowe EEG nie wyklucza padaczki.",
   "mr": "Szukanie blizny, guza, malformacji.",
   "krew": "Glikemia, sód i inne zaburzenia wywołujące napady."
  },
  "slady": [
   "świadek z telefonem i nagraniem",
   "przygryziony bok języka",
   "niewyspanie, alkohol, pominięta dawka leku"
  ],
  "mylona_z": [
   "zaburzenia_czynnosciowe",
   "tia",
   "hipoglikemia",
   "migrena",
   "odstawienie_alkoholu"
  ],
  "pulapki": [
   "porażenie Todda po napadzie wygląda jak udar",
   "pierwszy napad u dorosłego wymaga obrazowania",
   "napad w hipoglikemii lub odstawieniu alkoholu to objaw, a nie padaczka"
  ],
  "leczenie": {
   "dobre": [
    "zabezpieczenie chorego w napadzie, ułożenie na boku",
    "leki przeciwpadaczkowe",
    "operacja w lekoopornej padaczce ogniskowej",
    "unikanie wyzwalaczy, zakaz prowadzenia auta zgodnie z przepisami"
   ],
   "zle": [
    "wkładanie czegokolwiek do ust",
    "nagłe odstawienie leków"
   ]
  },
  "przebieg": "U większości chorych leki opanowują napady. Część wymaga leczenia do końca życia.",
  "ciekawostka": "Zapach spalenizny, którego nikt inny nie czuje, bywa napadem w płacie skroniowym.",
  "zrodla": [
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Encephalitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: iglice i fale ostre.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   }
  ]
 },
 {
  "id": "stan_padaczkowy",
  "nazwa": "Stan padaczkowy",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Napad, który nie ustaje, albo napady bez odzyskania przytomności między nimi. Postać drgawkowa po 5 minutach jest stanem nagłym. Postać niedrgawkowa wygląda jak splątanie.",
  "objawy": [
   {
    "id": "napady",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "chwiejnosc_autonomiczna",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "eeg": "Konieczne, gdy drgawki ustały, a chory się nie budzi.",
   "krew": "Glikemia natychmiast, elektrolity, stężenie leków przeciwpadaczkowych.",
   "tk_mr": "Szukanie przyczyny."
  },
  "slady": [
   "odstawione leki przeciwpadaczkowe",
   "drgania powiek albo palca u nieprzytomnego chorego"
  ],
  "mylona_z": [
   "zaburzenia_czynnosciowe",
   "majaczenie",
   "hipoglikemia",
   "encefalopatia_watrobowa"
  ],
  "pulapki": [
   "koniec drgawek nie oznacza końca napadu w mózgu",
   "za długim splątaniem może stać niedrgawkowy stan padaczkowy"
  ],
  "leczenie": {
   "dobre": [
    "drożność dróg oddechowych",
    "benzodiazepina, potem lek przeciwpadaczkowy dożylnie",
    "w opornym stanie znieczulenie i ciągłe EEG",
    "leczenie przyczyny"
   ],
   "zle": [
    "czekanie, aż „samo przejdzie”",
    "same leki zwiotczające bez EEG, które ukrywają trwający napad"
   ]
  },
  "przebieg": "Rokowanie zależy od przyczyny i od czasu trwania.",
  "ciekawostka": "Lek zwiotczający zatrzyma ciało, ale nie mózg. Bez EEG nikt nie zauważy, że napad trwa dalej.",
  "zrodla": [
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: ciągłe wyładowania mimo braku widocznych drgawek.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   }
  ]
 },
 {
  "id": "napieciowy_bol_glowy",
  "nazwa": "Napięciowy ból głowy",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Łagodny lub umiarkowany ból po obu stronach, jak ciasna opaska. Bez wymiotów, nie nasila go ruch, światło ani hałas. Badanie neurologiczne jest prawidłowe.",
  "objawy": [
   {
    "id": "ucisk_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "rzadko",
    "od": "godziny"
   }
  ],
  "badania": {
   "wywiad": "Rozpoznanie opiera się na objawach i prawidłowym badaniu.",
   "mr": "Tylko przy objawach alarmowych."
  },
  "slady": [
   "narasta w ciągu dnia, rzadko budzi ze snu",
   "stres, brak snu, ból szyi, zaciskanie zębów"
  ],
  "mylona_z": [
   "migrena",
   "bol_z_naduzywania_lekow",
   "guz_mozgu",
   "olbrzymiokomorkowe_tetnic"
  ],
  "pulapki": [
   "silny „ból napięciowy” to często migrena",
   "nowy ból po 50. roku życia wymaga szukania innej przyczyny"
  ],
  "leczenie": {
   "dobre": [
    "proste leki przeciwbólowe",
    "sen, ruch, relaksacja",
    "w postaci przewlekłej amitryptylina"
   ],
   "zle": [
    "codzienne leki przeciwbólowe"
   ]
  },
  "przebieg": "Epizod trwa od 30 minut do kilku dni. Postać przewlekła wraca przez co najmniej 15 dni w miesiącu.",
  "ciekawostka": "To najzwyklejszy z bólów głowy, a jednak największą pułapką jest jego nadrozpoznawanie.",
  "zrodla": [
   {
    "tytul": "Tension-Type Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/tension-type-headache",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "bol_z_naduzywania_lekow",
  "nazwa": "Ból głowy z nadużywania leków",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Ból przez co najmniej połowę dni w miesiącu u osoby, która od ponad 3 miesięcy regularnie bierze leki doraźne. Zwykle zaczyna się od migreny lub bólu napięciowego.",
  "objawy": [
   {
    "id": "bol_codzienny",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "czesto",
    "od": "miesiace"
   }
  ],
  "badania": {
   "wywiad": "Dokładne liczenie dni z lekiem w miesiącu, także z lekami bez recepty.",
   "mr": "Rzadko, gdy obraz jest nietypowy."
  },
  "slady": [
   "pudełko po tabletkach w każdej kieszeni",
   "ból już po przebudzeniu",
   "leki z kodeiną, tryptany, mieszanki"
  ],
  "mylona_z": [
   "migrena",
   "napieciowy_bol_glowy",
   "idiopatyczne_nadcisnienie"
  ],
  "pulapki": [
   "chory sam o tym nie powie: trzeba zapytać o liczbę dni, a nie o „czasem”",
   "po odstawieniu ból najpierw się nasila"
  ],
  "leczenie": {
   "dobre": [
    "leczenie zapobiegające pierwotnemu bólowi",
    "odstawienie nadużywanego leku, opioidów i barbituranów stopniowo",
    "edukacja, dziennik bólu"
   ],
   "zle": [
    "dokładanie kolejnego leku doraźnego"
   ]
  },
  "przebieg": "Po odstawieniu leku przez kilka dni bywa gorzej, potem ból słabnie.",
  "ciekawostka": "To ból, w którym lekarstwo jest częścią choroby.",
  "zrodla": [
   {
    "tytul": "Medication Overuse Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-07",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/medication-overuse-headache",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "popunkcyjny_bol_glowy",
  "nazwa": "Popunkcyjny ból głowy i niskie ciśnienie płynu",
  "kategoria": "napady_bole",
  "grupa": "napady_bole",
  "skrot": "Ból, który pojawia się po wstaniu i mija po położeniu się. Zwykle zaczyna się w ciągu 1–2 dni po punkcji. Może też wynikać z samoistnego wycieku płynu.",
  "objawy": [
   {
    "id": "bol_przy_wstaniu",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "wywiad": "Po punkcji rozpoznanie jest oczywiste.",
   "mr": "Z gadolinem: rozlane wzmocnienie opony, w ciężkich przypadkach opadanie mózgu."
  },
  "slady": [
   "na leżąco jak nowo narodzony",
   "niedawna punkcja lub znieczulenie",
   "bez punkcji: samoistny wyciek"
  ],
  "mylona_z": [
   "migrena",
   "bakteryjne_zapalenie_opon",
   "zakrzepica_zatok",
   "przewlekly_krwiak_podtwardowkowy"
  ],
  "pulapki": [
   "gorączka po punkcji to już nie ból popunkcyjny",
   "gdy ból przestaje zależeć od pozycji, szukaj krwiaka lub zakrzepicy"
  ],
  "leczenie": {
   "dobre": [
    "leżenie, nawodnienie, kofeina, leki przeciwbólowe",
    "łata z krwi własnej, gdy ból trwa"
   ],
   "zle": [
    "kolejna punkcja bez wskazań"
   ]
  },
  "przebieg": "Zwykle mija samo albo po łacie z krwi własnej.",
  "ciekawostka": "„Łata” to kilka mililitrów krwi chorego podanych do przestrzeni nadtwardówkowej. Skrzep uszczelnia dziurkę.",
  "zrodla": [
   {
    "tytul": "Postlumbar Puncture and Other Low–Pressure Headaches",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/postlumbar-puncture-and-other-low-pressure-headaches",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "nmosd",
  "nazwa": "Choroby ze spektrum NMO (NMOSD)",
  "kategoria": "zapalne",
  "grupa": "zapalne",
  "skrot": "Zapalenie, które wybiera nerwy wzrokowe i rdzeń. Ciężka, często obustronna utrata wzroku, długie ognisko w rdzeniu albo uporczywa czkawka i wymioty. To nie jest stwardnienie rozsiane.",
  "objawy": [
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_oka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niedowlad_nog",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "poziom_czucia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "spastycznosc",
    "czestosc": "czesto",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "Ognisko w rdzeniu na długości co najmniej 3 segmentów; mózg często bez typowych zmian.",
   "przeciwciala": "Przeciwciała przeciw akwaporynie 4 lub MOG.",
   "potencjaly": "Wzrokowe potencjały wywołane."
  },
  "slady": [
   "czkawka, której nic nie zatrzymuje",
   "bolesne napadowe skurcze",
   "ślepota na oba oczy w kilka dni"
  ],
  "mylona_z": [
   "stwardnienie_rozsiane",
   "poprzeczne_zapalenie_rdzenia",
   "adem",
   "udar_pnia"
  ],
  "pulapki": [
   "to osobna choroba z innym leczeniem niż stwardnienie rozsiane, więc przeciwciała bada się przed wyborem leku",
   "rzuty zostawiają większe ubytki niż w stwardnieniu rozsianym"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy i plazmafereza w rzucie",
    "leczenie immunosupresyjne, na przykład rytuksymab lub ekulizumab"
   ],
   "zle": [
    "leczenie „jak stwardnienia rozsianego” bez badania przeciwciał"
   ]
  },
  "przebieg": "Kolejne rzuty sumują niesprawność, dlatego zapobieganie im jest najważniejsze.",
  "ciekawostka": "Uporczywa czkawka może być pierwszym rzutem: w dnie komory czwartej leży ośrodek wymiotów pełen akwaporyny.",
  "zrodla": [
   {
    "tytul": "Neuromyelitis Optica Spectrum Disorder (NMOSD)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/neuromyelitis-optica-spectrum-disorder-nmosd",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruchy wygórowane, klonus.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/neuromyelitis-optica-spectrum-disorder-nmosd",
    "bed": {
     "odr": {
      "sko": {
       "P": 2,
       "L": 2
      },
      "klonus": {
       "P": 1,
       "L": 1
      }
     }
    }
   }
  ]
 },
 {
  "id": "adem",
  "nazwa": "Ostre rozsiane zapalenie mózgu i rdzenia (ADEM)",
  "kategoria": "zapalne",
  "grupa": "zapalne",
  "skrot": "Jednorazowa ostra demielinizacja, zwykle po infekcji, rzadko po szczepieniu. W kilka dni pojawiają się liczne ubytki naraz i zaburzenia świadomości. Częściej u dzieci, ale bywa u dorosłych.",
  "objawy": [
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "niedowlad_nog",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "mr": "Duże, słabo odgraniczone ogniska w istocie białej, podobnego wieku.",
   "plyn": "Nieco komórek i białka; prążki oligoklonalne znacznie rzadziej niż w stwardnieniu rozsianym.",
   "przeciwciala": "Przeciwciała przeciw MOG."
  },
  "slady": [
   "infekcja 1–3 tygodnie wcześniej",
   "kilka objawów naraz i senność"
  ],
  "mylona_z": [
   "stwardnienie_rozsiane",
   "opryszczkowe_zapalenie_mozgu",
   "nmosd",
   "kleszczowe_zapalenie_mozgu"
  ],
  "pulapki": [
   "do czasu wykluczenia opryszczki podaje się acyklowir",
   "prawidłowy wczesny MR nie wyklucza choroby",
   "kolejny rzut po miesiącach podważa rozpoznanie"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy",
    "immunoglobuliny lub plazmafereza, gdy brak poprawy"
   ],
   "zle": [
    "leczenie przewlekłe jak w stwardnieniu rozsianym po jednym epizodzie"
   ]
  },
  "przebieg": "Zwykle jednofazowe. U dorosłych częściej niż u dzieci zostają ubytki.",
  "ciekawostka": "Wszystkie ogniska są w tym samym wieku, bo choroba uderza raz. W stwardnieniu rozsianym są z różnych lat.",
  "zrodla": [
   {
    "tytul": "Clinical Presentation and Outcomes of Acute Disseminated Encephalomyelitis in Adults Worldwide: Systematic Review and Meta-Analysis",
    "wydawca": "Frontiers in Immunology",
    "aktualizacja": "2022-06",
    "url": "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2022.870867/full",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Demyelinating Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/overview-of-demyelinating-disorders",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Encephalitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: rozlane fale wolne.",
    "zrodlo": "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2022.870867/full",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "poprzeczne_zapalenie_rdzenia",
  "nazwa": "Ostre poprzeczne zapalenie rdzenia",
  "kategoria": "zapalne",
  "grupa": "zapalne",
  "skrot": "Zapalenie jednego lub kilku segmentów rdzenia. W godziny lub dni narasta niedowład obu nóg, opasujący ucisk, poziom czucia i kłopot z oddaniem moczu.",
  "objawy": [
   {
    "id": "niedowlad_nog",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "poziom_czucia",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_krzyza",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "niedowlad_czterokonczynowy",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "mr": "MR rdzenia: obrzęk; najpierw wyklucza ucisk.",
   "plyn": "Komórki jednojądrzaste, nieco więcej białka.",
   "przeciwciala": "Akwaporyna 4 i MOG."
  },
  "slady": [
   "opaska wokół klatki lub brzucha",
   "infekcja w ostatnich tygodniach",
   "choroba autoimmunologiczna"
  ],
  "mylona_z": [
   "ucisk_rdzenia",
   "guillain_barre",
   "zawal_rdzenia",
   "stwardnienie_rozsiane",
   "nmosd"
  ],
  "pulapki": [
   "na początku nogi bywają wiotkie jak w zespole Guillaina-Barrégo, ale poziom czucia i pęcherz wskazują na rdzeń",
   "bez pilnego MR można przeoczyć ucisk"
  ],
  "leczenie": {
   "dobre": [
    "leczenie przyczyny",
    "glikokortykosteroidy, czasem plazmafereza",
    "cewnikowanie pęcherza, zapobieganie odleżynom i zakrzepom"
   ],
   "zle": [
    "leczenie bez wykluczenia ucisku rdzenia"
   ]
  },
  "przebieg": "Im szybszy początek, tym gorsze rokowanie. U części chorych to pierwszy epizod stwardnienia rozsianego.",
  "ciekawostka": "Granicę czucia można wyznaczyć zwykłym patyczkiem: linia na skórze pokazuje segment rdzenia.",
  "zrodla": [
   {
    "tytul": "Acute Transverse Myelitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/acute-transverse-myelitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "W ostrej fazie odruchy osłabione, po dniach stają się żywe.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/acute-transverse-myelitis",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   },
   {
    "b": "usg",
    "t": "Pęcherz przepełniony, duże zaleganie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/acute-transverse-myelitis",
    "bed": {
     "pech": {
      "zaleg": 1
     }
    }
   }
  ]
 },
 {
  "id": "limbiczne_zapalenie_mozgu",
  "nazwa": "Limbiczne zapalenie mózgu (anty-LGI1)",
  "kategoria": "zapalne",
  "grupa": "zapalne",
  "skrot": "Autoimmunologiczne zapalenie układu limbicznego. W tygodnie giną świeża pamięć i dawny charakter, pojawiają się napady, także bardzo krótkie skurcze twarzy i ręki. Częsta jest hiponatremia.",
  "objawy": [
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "zawsze",
    "od": "tygodnie"
   },
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "dystonia",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "objawy_psychotyczne",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "zaburzenia_snu",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "mr": "Zmiany w przyśrodkowych częściach płatów skroniowych; bywa prawidłowy.",
   "przeciwciala": "Przeciwciała przeciw LGI1 w surowicy i płynie, panel innych przeciwciał.",
   "eeg": "Napady i zwolnienie nad płatami skroniowymi.",
   "krew": "Niski sód u około połowy chorych."
  },
  "slady": [
   "ręka i kącik ust szarpią na sekundę, wiele razy dziennie",
   "mężczyzna około sześćdziesiątki",
   "niski sód bez przyczyny"
  ],
  "mylona_z": [
   "otepienie",
   "opryszczkowe_zapalenie_mozgu",
   "cjd",
   "psychoza",
   "anty_nmdar"
  ],
  "pulapki": [
   "szybkie „otępienie” w tygodnie wymaga badania przeciwciał, bo to da się leczyć",
   "krótkie skurcze słabo reagują na leki przeciwpadaczkowe",
   "prawidłowy płyn i MR nie wykluczają choroby"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy, immunoglobuliny, plazmafereza",
    "leki immunosupresyjne przy nawrotach",
    "poszukiwanie nowotworu"
   ],
   "zle": [
    "czekanie na „typowy” MR"
   ]
  },
  "przebieg": "Dobrze reaguje na wczesne leczenie, ale zdarzają się nawroty i trwałe luki w pamięci.",
  "ciekawostka": "Krótki, jednostronny skurcz twarzy i ręki jest tak charakterystyczny, że powinien od razu skierować na badanie przeciwciał.",
  "zrodla": [
   {
    "tytul": "Clinical Features and Therapeutic Effects of Anti-leucine-rich Glioma Inactivated 1 Encephalitis: A Systematic Review",
    "wydawca": "Frontiers in Neurology",
    "aktualizacja": "2022-01",
    "url": "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2021.791014/full",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Hyponatremia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "The importance of early immunotherapy in patients with faciobrachial dystonic seizures",
    "wydawca": "Brain",
    "aktualizacja": "2018-02",
    "url": "https://academic.oup.com/brain/article/141/2/348/4774624",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "LGI1/CASPR2-antibody encephalitis",
    "wydawca": "Encephalitis International",
    "aktualizacja": "2025-04",
    "url": "https://www.encephalitis.info/types-of-encephalitis/autoimmune-encephalitis/lgi1-caspr2-antibody-encephalitis/",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-26"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: czynność napadowa nad okolicą skroniową.",
    "zrodlo": "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2021.791014/full",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   {
    "b": "rys",
    "t": "Zegar niedokończony: chory zapomniał polecenia.",
    "zrodlo": "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2021.791014/full",
    "bed": {
     "rys": {
      "sp": {
       "seed": 17,
       "atak": 0.35,
       "drz": 0.25
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "brak",
       "kolo": 0.7
      },
      "op": "Spirala chwiejna. Zegar niedokończony: brakuje połowy cyfr i wskazówek."
     }
    }
   },
   {
    "b": "patrz",
    "t": "Sekundowy skurcz ręki i tej samej strony twarzy, wiele razy dziennie, przy zachowanej przytomności.",
    "zrodlo": "https://academic.oup.com/brain/article/141/2/348/4774624",
    "bed": {
     "napad": "P"
    }
   }
  ],
  "szkodzi": [
   {
    "id": "szybki_sod",
    "b": "Szybkie wyrównanie niskiego sodu",
    "t": "Zbyt szybkie podniesienie sodu może trwale uszkodzić pień mózgu (zespół demielinizacji osmotycznej).",
    "zrodlo": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia"
   }
  ],
  "nagle": [
   {
    "n": "Duży napad drgawkowy",
    "t": "Po tygodniach krótkich skurczów mogą dołączyć napady uogólnione.",
    "rob": "Ułożyć na boku, chronić głowę, podać tlen, mierzyć czas, przerwać napad lekiem.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders"
   }
  ]
 },
 {
  "id": "opryszczkowe_zapalenie_mozgu",
  "nazwa": "Opryszczkowe zapalenie mózgu",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Ostre zakażenie HSV, które zajmuje głównie płaty skroniowe. Gorączka, ból głowy, dziwne zachowanie, omamy węchowe, afazja i napady. Nieleczone zwykle zabija, więc acyklowir podaje się przy samym podejrzeniu.",
  "objawy": [
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "omamy_wechowe",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "afazja",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "pcr_plynu": "PCR HSV w płynie; bardzo wczesny wynik ujemny może wymagać powtórzenia.",
   "mr": "Zmiany w płatach skroniowych i przyśrodkowej części płatów czołowych.",
   "eeg": "Nieprawidłowości nad płatem skroniowym."
  },
  "slady": [
   "zapach zgniłych jaj lub spalonego mięsa",
   "rodzina mówi: zachowuje się jak nie on",
   "gorączka i pierwszy napad"
  ],
  "mylona_z": [
   "bakteryjne_zapalenie_opon",
   "kleszczowe_zapalenie_mozgu",
   "anty_nmdar",
   "limbiczne_zapalenie_mozgu",
   "majaczenie"
  ],
  "pulapki": [
   "zmiana zachowania z gorączką to nie psychiatria",
   "opryszczka na ustach niczego nie dowodzi",
   "nawrót objawów po leczeniu może być zapaleniem autoimmunologicznym"
  ],
  "leczenie": {
   "dobre": [
    "acyklowir dożylnie od razu",
    "leki przeciwpadaczkowe, leczenie obrzęku mózgu"
   ],
   "zle": [
    "czekanie z acyklowirem na PCR lub MR"
   ]
  },
  "przebieg": "Wczesne leczenie ratuje życie, ale często zostają zaburzenia pamięci.",
  "ciekawostka": "Ten sam wirus daje zwykle tylko „zimno” na wardze. Dlaczego czasem atakuje mózg, nadal nie wiadomo do końca.",
  "zrodla": [
   {
    "tytul": "Encephalitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: wyładowania nad płatem skroniowym.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   {
    "b": "opony",
    "t": "Kark może być sztywny.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "bed": {
     "opony": {
      "kark": 1,
      "kernig": 1,
      "brudz": 1
     }
    }
   }
  ]
 },
 {
  "id": "ropien_mozgu",
  "nazwa": "Ropień mózgu",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Zbiornik ropy w mózgu, z ucha, zatok, zęba, rany albo z krwi. Ból głowy, senność, wymioty, napady i objawy ogniskowe narastają w dni lub tygodnie. Gorączki może nie być.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "goraczka",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "tarcza_zastoinowa",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "mr": "Z kontrastem i dyfuzją: pierścieniowe wzmocnienie, obrzęk.",
   "posiewy": "Posiew ropy z aspiracji.",
   "tk_mr": "TK z kontrastem, gdy MR nie jest dostępny."
  },
  "slady": [
   "przewlekłe zapalenie ucha lub zatok",
   "ropień zęba",
   "wada serca",
   "uraz albo operacja głowy"
  ],
  "mylona_z": [
   "guz_mozgu",
   "przerzuty_mozgu",
   "bakteryjne_zapalenie_opon",
   "toksoplazmoza_mozgu"
  ],
  "pulapki": [
   "brak gorączki nie wyklucza ropnia",
   "na obrazie może wyglądać jak guz",
   "narasta w dni i tygodnie, więc łatwo go przeoczyć na początku"
  ],
  "leczenie": {
   "dobre": [
    "antybiotyki: zwykle ceftriakson z metronidazolem, przy podejrzeniu gronkowca wankomycyna",
    "aspiracja stereotaktyczna lub drenaż",
    "glikokortykosteroid przy dużym obrzęku"
   ],
   "zle": [
    "zwlekanie z obrazowaniem, bo „nie ma gorączki”"
   ]
  },
  "przebieg": "Uleczalny, ale może zostawić ubytki i napady.",
  "ciekawostka": "Obrazowanie dyfuzyjne pomaga odróżnić gęstą ropę od martwicy w guzie, choć na zwykłym skanie wyglądają podobnie.",
  "zrodla": [
   {
    "tytul": "Brain Abscess",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Brain abscess",
    "wydawca": "NHS",
    "url": "https://www.nhs.uk/conditions/brain-abscess/",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Brain abscess",
    "wydawca": "MedlinePlus",
    "url": "https://medlineplus.gov/ency/article/000783.htm",
    "dostep": "2026-12-26"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: ognisko fal wolnych.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   },
   {
    "b": "rys",
    "t": "Zegar niedbały, z odstępami: chory jest spowolniały i nieuważny.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess",
    "bed": {
     "rys": {
      "sp": {
       "seed": 29,
       "drz": 0.2
      },
      "zg": {
       "kolo": 0.4
      },
      "op": "Spirala równa, zegar niedbały."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "punkcja_przy_ropniu",
    "b": "Punkcja lędźwiowa",
    "t": "Przy ropniu mózgu punkcji się nie robi: może wywołać wgłobienie, a płyn i tak nie wskaże rozpoznania.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess"
   }
  ],
  "nagle": [
   {
    "n": "wgłobienie mózgu",
    "t": "Senność, wymioty, zwolnienie tętna i nierówne źrenice, gdy ropień z obrzękiem spycha mózg.",
    "rob": "Drożność dróg oddechowych, leki zmniejszające obrzęk, pilna pomoc neurochirurga.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess"
   }
  ]
 },
 {
  "id": "gruzlicze_zapalenie_opon",
  "nazwa": "Gruźlicze i przewlekłe zapalenie opon",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Zapalenie opon, które rozwija się tygodniami, najczęściej na podstawie mózgu. Prowadzi do porażeń nerwów czaszkowych, wodogłowia i udarów z zapalenia naczyń.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "podwojne_widzenie",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "porazenie_twarzowe",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "zaburzenia_sluchu",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "plyn": "Potrzeba kilku próbek: prątków jest mało. Barwienie, posiew, badania genetyczne.",
   "mr": "Wzmocnienie opon na podstawie mózgu, wodogłowie.",
   "tk_klatki": "Ślady gruźlicy w płucach."
  },
  "slady": [
   "leczenie biologiczne, na przykład infliksymabem",
   "HIV",
   "pobyt w regionie z gruźlicą",
   "nocne poty"
  ],
  "mylona_z": [
   "neuroborelioza",
   "neurokila",
   "bakteryjne_zapalenie_opon",
   "wirusowe_zapalenie_opon",
   "guz_mozgu"
  ],
  "pulapki": [
   "niska glukoza w płynie z limfocytami to nie „wirus”",
   "ujemny pierwszy posiew nie wyklucza gruźlicy",
   "podobnie przebiegają zakażenia grzybicze i rozsiew nowotworu do opon"
  ],
  "leczenie": {
   "dobre": [
    "leki przeciwprątkowe zaczynane przy silnym podejrzeniu",
    "glikokortykosteroidy",
    "drenaż przy wodogłowiu"
   ],
   "zle": [
    "odkładanie leczenia do wyniku posiewu, który trwa tygodnie"
   ]
  },
  "przebieg": "Nieleczone zabija. Późne leczenie zostawia ubytki.",
  "ciekawostka": "Przewlekłym nazywa się zapalenie opon, które trwa co najmniej 4 tygodnie.",
  "zrodla": [
   {
    "tytul": "Subacute and Chronic Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/subacute-and-chronic-meningitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "plyn",
    "t": "Płyn może wyglądać na przejrzysty mimo ciężkiej choroby.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/subacute-and-chronic-meningitis",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   }
  ]
 },
 {
  "id": "pml",
  "nazwa": "Postępująca wieloogniskowa leukoencefalopatia (PML)",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Zniszczenie istoty białej przez obudzony wirus JC u osoby z obniżoną odpornością. Niezdarność, niedowład, zaburzenia mowy i widzenia narastają tygodniami, bez gorączki.",
  "objawy": [
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "afazja",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "ubytki_pola_widzenia",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "otepienie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "napady",
    "czestosc": "rzadko",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "mr": "Zmiany istoty białej, słabo lub wcale niewzmacniające się.",
   "pcr_plynu": "DNA wirusa JC w płynie.",
   "hiv": "Test HIV."
  },
  "slady": [
   "zaawansowane HIV",
   "natalizumab lub inne leczenie immunosupresyjne",
   "najpierw tylko niezdarna ręka"
  ],
  "mylona_z": [
   "stwardnienie_rozsiane",
   "udar_tetniczy",
   "glejak",
   "chloniak_oun",
   "toksoplazmoza_mozgu"
  ],
  "pulapki": [
   "nowy objaw u leczonego natalizumabem to nie zawsze rzut stwardnienia rozsianego",
   "po odbudowie odporności może dojść do gwałtownego pogorszenia"
  ],
  "leczenie": {
   "dobre": [
    "odbudowa odporności: leczenie HIV, odstawienie leku immunosupresyjnego",
    "leczenie wspomagające"
   ],
   "zle": [
    "kontynuowanie leku, który obniżył odporność"
   ]
  },
  "przebieg": "Zwykle postępuje i często kończy się śmiercią w ciągu miesięcy.",
  "ciekawostka": "Wirusa JC nosi większość ludzi. Groźny staje się dopiero wtedy, gdy odporność przestaje go pilnować.",
  "zrodla": [
   {
    "tytul": "Progressive Multifocal Leukoencephalopathy (PML)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-07",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/progressive-multifocal-leukoencephalopathy-pml",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "pole",
    "t": "Ubytek w prawej połowie pola widzenia.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/progressive-multifocal-leukoencephalopathy-pml",
    "bed": {
     "pole": {
      "typ": "polowicze_P"
     }
    }
   }
  ]
 },
 {
  "id": "toksoplazmoza_mozgu",
  "nazwa": "Toksoplazmoza mózgu",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Uaktywnienie pasożyta Toxoplasma gondii u osoby z ciężko obniżoną odpornością, zwykle w HIV. Gorączka, ból głowy, splątanie, napady i objawy ogniskowe, a na obrazie zmiany pierścieniowe.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "mr": "Zwykle kilka zmian wzmacniających się pierścieniowo.",
   "serologia": "Przeciwciała świadczą o dawnym zakażeniu.",
   "hiv": "Test HIV i liczba limfocytów CD4."
  },
  "slady": [
   "HIV bez leczenia",
   "kot, niedogotowane mięso"
  ],
  "mylona_z": [
   "chloniak_oun",
   "ropien_mozgu",
   "przerzuty_mozgu",
   "neurocysticerkoza_solium"
  ],
  "pulapki": [
   "w HIV główny sobowtór to chłoniak",
   "brak poprawy po leczeniu przemawia za biopsją",
   "sama obecność przeciwciał nie dowodzi choroby"
  ],
  "leczenie": {
   "dobre": [
    "pirymetamina z sulfadiazyną lub klindamycyną",
    "leczenie HIV",
    "leki przeciwpadaczkowe po napadach"
   ],
   "zle": [
    "steroid bez potrzeby, bo utrudnia odróżnienie chłoniaka"
   ]
  },
  "przebieg": "Reaguje na leczenie; bez odbudowy odporności nawraca.",
  "ciekawostka": "Pasożyt rozmnaża się płciowo tylko w jelicie kota. Człowiek jest dla niego ślepą uliczką.",
  "zrodla": [
   {
    "tytul": "Toxoplasmosis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/extraintestinal-protozoa/toxoplasmosis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Helminthic Brain Infections",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/helminthic-brain-infections",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "tezec",
  "nazwa": "Tężec",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Zatrucie toksyną laseczki tężca z zabrudzonej rany. Zaczyna się szczękościskiem, potem przychodzą bolesne skurcze całego ciała po byle bodźcu. Chory jest przytomny.",
  "objawy": [
   {
    "id": "szczekoscisk",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "bolesne_skurcze",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "dysfagia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "chwiejnosc_autonomiczna",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "wywiad": "Rozpoznanie jest kliniczne: rana, brak szczepień, szczękościsk przy jasnej świadomości."
  },
  "slady": [
   "zardzewiały gwóźdź, ziemia w ranie",
   "dawno nieszczepiony",
   "skurcz po trzaśnięciu drzwiami",
   "uśmiech, który nie jest uśmiechem"
  ],
  "mylona_z": [
   "bakteryjne_zapalenie_opon",
   "choroba_zeba",
   "zaburzenia_czynnosciowe",
   "odstawienie_alkoholu",
   "wscieklizna"
  ],
  "pulapki": [
   "rana bywa tak mała, że nikt jej nie pamięta",
   "świadomość jest zachowana, w odróżnieniu od napadów padaczkowych",
   "przebycie tężca nie daje odporności"
  ],
  "leczenie": {
   "dobre": [
    "immunoglobulina przeciwtężcowa",
    "oczyszczenie rany, metronidazol",
    "benzodiazepiny, wentylacja mechaniczna, ciche i ciemne otoczenie",
    "szczepienie"
   ],
   "zle": [
    "głośne, jasne otoczenie i zbędne bodźce"
   ]
  },
  "przebieg": "Ciężki, wymaga tygodni intensywnej terapii. Zapobiega mu szczepienie.",
  "ciekawostka": "Skrzywiony grymas ma nazwę risus sardonicus, uśmiech sardoniczny.",
  "zrodla": [
   {
    "tytul": "Tetanus",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/tetanus",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "polio",
  "nazwa": "Poliomyelitis",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Zakażenie wirusem, który niszczy komórki ruchowe rdzenia. Zwykle przebiega bezobjawowo; rzadko daje niesymetryczny wiotki niedowład z gorączką, bez zaburzeń czucia. Szczepienia niemal je usunęły.",
  "objawy": [
   {
    "id": "niedowlad_asymetryczny",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zniesione_odruchy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "sztywnosc_karku",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "bole_miesni",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "rzadko",
    "od": "dni"
   },
   {
    "id": "dysfagia",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "wymazy": "Wirus w wymazach z gardła i w dwóch próbkach stolca pobranych w odstępie doby.",
   "plyn": "Obraz jak w wirusowym zapaleniu opon."
  },
  "slady": [
   "osoba nieszczepiona",
   "podróż w rejon, gdzie wirus krąży",
   "najpierw „grypa żołądkowa”, potem noga"
  ],
  "mylona_z": [
   "guillain_barre",
   "botulizm",
   "poprzeczne_zapalenie_rdzenia",
   "porazenie_kleszczowe"
  ],
  "pulapki": [
   "brak symetrii i gorączka odróżniają je od zespołu Guillaina-Barrégo",
   "podobny obraz dają inne enterowirusy i wirus Zachodniego Nilu"
  ],
  "leczenie": {
   "dobre": [
    "leczenie wspomagające, oddech",
    "zgłoszenie do służb sanitarnych",
    "rehabilitacja"
   ],
   "zle": [
    "czekanie z zgłoszeniem do czasu potwierdzenia"
   ]
  },
  "przebieg": "Około dwóch trzecich chorych z porażeniem zostaje z trwałym osłabieniem.",
  "ciekawostka": "Po dziesiątkach lat osłabienie może wrócić. Nazywa się to zespołem poporażennym.",
  "zrodla": [
   {
    "tytul": "Poliomyelitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/enteroviruses/poliomyelitis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruch zniesiony po stronie niedowładu; czucie zachowane.",
    "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/enteroviruses/poliomyelitis",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   }
  ]
 },
 {
  "id": "wscieklizna",
  "nazwa": "Wścieklizna",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Wirusowe zapalenie mózgu po ugryzieniu przez zakażone zwierzę. Najpierw mrowienie w miejscu ugryzienia, potem pobudzenie, ślinotok i skurcze gardła na widok wody. Po wystąpieniu objawów prawie zawsze śmiertelna.",
  "objawy": [
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "wodowstret",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "slinienie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "objawy_psychotyczne",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zaburzenia_snu",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "wstepujace_porazenie",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "biopsja_skory": "Skóra karku: badanie immunofluorescencyjne lub PCR.",
   "pcr": "PCR śliny, płynu lub tkanki."
  },
  "slady": [
   "ugryzienie w podróży, nietoperz w sypialni",
   "swędzi stara, zagojona rana"
  ],
  "mylona_z": [
   "tezec",
   "opryszczkowe_zapalenie_mozgu",
   "guillain_barre",
   "psychoza"
  ],
  "pulapki": [
   "postać porażenna, u jednej piątej chorych, udaje zespół Guillaina-Barrégo",
   "od ugryzienia mogą minąć miesiące"
  ],
  "leczenie": {
   "dobre": [
    "po narażeniu: dokładne umycie rany, szczepionka i immunoglobulina, zanim pojawią się objawy",
    "po wystąpieniu objawów leczenie wspomagające"
   ],
   "zle": [
    "obserwowanie rany bez profilaktyki"
   ]
  },
  "przebieg": "Profilaktyka podana na czas prawie zawsze chroni. Choroba objawowa prawie zawsze zabija.",
  "ciekawostka": "Wodowstręt to nie lęk, tylko bolesny skurcz gardła. Z czasem wystarcza sam widok szklanki.",
  "zrodla": [
   {
    "tytul": "Rabies",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/rabies",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "woda",
    "t": "Próba picia wywołuje bolesny skurcz gardła: przerwij natychmiast.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/rabies",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   }
  ]
 },
 {
  "id": "ropien_nadtwardowkowy_kregoslupa",
  "nazwa": "Ropień nadtwardówkowy kręgosłupa",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Ropa uciskająca rdzeń lub korzenie. Silny ból pleców, tkliwość przy opukiwaniu i gorączka, a potem niedowład nóg i zatrzymanie moczu. O sprawności decydują godziny.",
  "objawy": [
   {
    "id": "bol_krzyza",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "tkliwosc_kregoslupa",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bole_korzeniowe",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niedowlad_nog",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "znieczulenie_siodlowe",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "mr": "Natychmiast, przed pojawieniem się ubytków.",
   "posiewy": "Krew i ropa.",
   "krew": "Wskaźniki zapalne."
  },
  "slady": [
   "narkotyki dożylne, cukrzyca, niedawna infekcja skóry lub zabieg stomatologiczny",
   "ból gorszy na leżąco"
  ],
  "mylona_z": [
   "rwa_kulszowa",
   "guz_kregoslupa",
   "zespol_ogona_konskiego",
   "poprzeczne_zapalenie_rdzenia"
  ],
  "pulapki": [
   "pełna triada: ból, gorączka, niedowład, pojawia się późno, więc nie czekaj na nią"
  ],
  "leczenie": {
   "dobre": [
    "antybiotyki dożylne obejmujące gronkowca",
    "pilny drenaż chirurgiczny przy ubytkach"
   ],
   "zle": [
    "leczenie „korzonków” bez pomiaru temperatury"
   ]
  },
  "przebieg": "Sprawność po leczeniu zależy od tego, jaka była przed operacją.",
  "ciekawostka": "Zwykłe opukanie kręgosłupa jest tu cenniejsze niż wiele drogich badań: tkliwość w jednym punkcie to sygnał alarmowy.",
  "zrodla": [
   {
    "tytul": "Spinal Epidural Abscess",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-epidural-abscess",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "usg",
    "t": "Zaleganie moczu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-epidural-abscess",
    "bed": {
     "pech": {
      "zaleg": 1
     }
    }
   }
  ]
 },
 {
  "id": "otepienie_czolowo_skroniowe",
  "nazwa": "Otępienie czołowo-skroniowe",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Otępienie, które zaczyna się od charakteru albo języka, a nie od pamięci. Zwykle między 55. a 65. rokiem życia. Chory traci zahamowania, empatię i higienę albo słowa.",
  "objawy": [
   {
    "id": "zmiana_osobowosci",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "apatia",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "zaburzenia_wykonawcze",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "afazja",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zanik_miesni",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "mr": "Zanik płatów czołowych i skroniowych, często niesymetryczny.",
   "testy_poznawcze": "Funkcje wykonawcze i język gorsze niż pamięć i orientacja w przestrzeni."
  },
  "slady": [
   "kradzież w sklepie u nauczyciela",
   "codziennie ten sam spacer",
   "nagły apetyt na słodycze",
   "brak wstydu"
  ],
  "mylona_z": [
   "otepienie",
   "psychoza",
   "guz_mozgu",
   "neurokila"
  ],
  "pulapki": [
   "często trafia najpierw do psychiatry",
   "prawidłowa pamięć nie wyklucza otępienia",
   "osłabienie mięśni i drżenia pęczkowe każą szukać SLA"
  ],
  "leczenie": {
   "dobre": [
    "leczenie objawowe, bezpieczeństwo, opieka nad rodziną",
    "terapia mowy"
   ],
   "zle": [
    "zakładanie, że to choroba Alzheimera, bo „to przecież otępienie”"
   ]
  },
  "przebieg": "Postępuje przez lata.",
  "ciekawostka": "Zegar bywa narysowany dobrze: przestrzeń zostaje, a gubi się osąd.",
  "zrodla": [
   {
    "tytul": "Frontotemporal Dementia (FTD)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/frontotemporal-dementia-ftd",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Dementia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/dementia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zegar prawidłowy mimo wyraźnej zmiany zachowania: funkcje przestrzenne długo się trzymają.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/frontotemporal-dementia-ftd",
    "bed": {
     "rys": {
      "sp": {
       "seed": 71,
       "drz": 0.02
      },
      "zg": {
       "kolo": 0.12
      },
      "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
     }
    }
   }
  ]
 },
 {
  "id": "otepienie_lewy",
  "nazwa": "Otępienie z ciałami Lewy’ego",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Otępienie z wahaniami uwagi, wyraźnymi omamami wzrokowymi i parkinsonizmem. Myślenie i ruch zawodzą prawie równocześnie, w odstępie mniejszym niż rok.",
  "objawy": [
   {
    "id": "wahania_dnia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "omamy_wzrokowe",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "parkinsonizm",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "krzyk_przez_sen",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "upadki",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "hipotonia_ortostatyczna",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "omdlenie",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "testy_poznawcze": "Uwaga i funkcje wzrokowo-przestrzenne gorsze niż pamięć.",
   "mr": "Wyklucza inne przyczyny.",
   "datscan": "Obrazowanie transportera dopaminy odróżnia od choroby Alzheimera."
  },
  "slady": [
   "widzi dzieci w pokoju i nie bardzo się boi",
   "bije partnera przez sen od lat",
   "jednego dnia bystry, drugiego nieobecny"
  ],
  "mylona_z": [
   "otepienie",
   "parkinson",
   "majaczenie",
   "psychoza"
  ],
  "pulapki": [
   "klasyczne leki przeciwpsychotyczne mogą wywołać ciężką, nawet śmiertelną sztywność",
   "wahania stanu wyglądają jak majaczenie",
   "sztywność jest symetryczna, a drżenie skąpe"
  ],
  "leczenie": {
   "dobre": [
    "rywastygmina i inne inhibitory cholinoesterazy",
    "ostrożnie lewodopa",
    "bezpieczne otoczenie"
   ],
   "zle": [
    "haloperydol i podobne leki na omamy"
   ]
  },
  "przebieg": "Postępuje przez lata, z dużymi wahaniami.",
  "ciekawostka": "Krzyki i kopniaki przez sen mogą wyprzedzać otępienie o wiele lat.",
  "zrodla": [
   {
    "tytul": "Dementia with Lewy Bodies and Parkinson Disease Dementia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/dementia-with-lewy-bodies-and-parkinson-disease-dementia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zegar się rozpada: zawodzi przestrzeń, nie tylko pamięć.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/dementia-with-lewy-bodies-and-parkinson-disease-dementia",
    "bed": {
     "rys": {
      "sp": {
       "seed": 23,
       "atak": 0.5
      },
      "zg": {
       "uklad": "poza",
       "wsk": "zle",
       "kolo": 1
      },
      "op": "Spirala traci kształt. Cyfry zegara rozrzucone, część poza tarczą."
     }
    }
   }
  ]
 },
 {
  "id": "parkinson",
  "nazwa": "Choroba Parkinsona",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Powolna utrata neuronów dopaminowych. Drżenie spoczynkowe jednej ręki, sztywność, spowolnienie, drobne pismo i cichy głos. Dobra odpowiedź na lewodopę wspiera rozpoznanie.",
  "objawy": [
   {
    "id": "drzenie_spoczynkowe",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "sztywnosc_miesni",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "parkinsonizm",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "zaparcia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "krzyk_przez_sen",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "upadki",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "hipotonia_ortostatyczna",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "proba_lewodopy": "Wyraźna poprawa po lewodopie.",
   "mr": "Gdy obraz jest nietypowy."
  },
  "slady": [
   "jedna ręka nie macha przy chodzeniu",
   "pismo coraz mniejsze",
   "dawna utrata węchu i zaparcia"
  ],
  "mylona_z": [
   "drzenie_samoistne",
   "psp",
   "msa",
   "otepienie_lewy",
   "wodoglowie_normotensyjne"
  ],
  "pulapki": [
   "leki przeciwpsychotyczne i metoklopramid dają taki sam obraz",
   "wczesne upadki, brak reakcji na lewodopę lub szybkie omdlenia sugerują inny parkinsonizm",
   "nie każdy chory drży"
  ],
  "leczenie": {
   "dobre": [
    "lewodopa z karbidopą lub benserazydem, agoniści dopaminy, inhibitory MAO-B",
    "ruch i rehabilitacja",
    "głęboka stymulacja mózgu u wybranych chorych"
   ],
   "zle": [
    "nagłe odstawienie lewodopy",
    "metoklopramid na nudności"
   ]
  },
  "przebieg": "Postępuje przez wiele lat. Po latach skuteczność leków w ciągu dnia zaczyna się wahać.",
  "ciekawostka": "Drżenie znika podczas snu i słabnie przy ruchu. Szklankę chory często niesie pewniej, niż trzyma rękę na kolanie.",
  "zrodla": [
   {
    "tytul": "Parkinson Disease",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/parkinson-disease",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Secondary and Atypical Parkinsonism",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/secondary-and-atypical-parkinsonism",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Spirala i pismo drobne, coraz mniejsze: mikrografia.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/parkinson-disease",
    "bed": {
     "rys": {
      "sp": {
       "seed": 47,
       "mala": 0.6
      },
      "zg": {
       "kolo": 0.2,
       "wsk": "dobre"
      },
      "op": "Spirala drobna i ściśnięta, ku końcowi coraz ciaśniejsza. Zegar mały, ale kompletny."
     }
    }
   }
  ]
 },
 {
  "id": "psp",
  "nazwa": "Postępujące porażenie nadjądrowe (PSP)",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Parkinsonizm z wczesnymi upadkami do tyłu i utratą dowolnego patrzenia w dół. Sztywny jest tułów, a lewodopa pomaga mało.",
  "objawy": [
   {
    "id": "upadki",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "porazenie_spojrzenia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "parkinsonizm",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "dysfagia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "mr": "Wyklucza inne choroby, może pokazać zanik śródmózgowia.",
   "badanie_oczu": "Spojrzenie w dół słabe na polecenie, ale zachowane przy biernym ruchu głowy."
  },
  "slady": [
   "nie trafia stopą na schody",
   "plami krawat przy jedzeniu",
   "wyprostowany, zdziwiony wyraz twarzy"
  ],
  "mylona_z": [
   "parkinson",
   "msa",
   "wodoglowie_normotensyjne",
   "otepienie_naczyniowe"
  ],
  "pulapki": [
   "upadki w pierwszym roku nie pasują do choroby Parkinsona",
   "odruch oczny przy ruchu głowy jest zachowany, bo uszkodzenie leży powyżej jąder"
  ],
  "leczenie": {
   "dobre": [
    "leczenie objawowe, czasem lewodopa lub amantadyna",
    "fizjoterapia, zapobieganie upadkom i zachłyśnięciu"
   ],
   "zle": [
    "zwiększanie leków bez efektu"
   ]
  },
  "przebieg": "Większość chorych traci samodzielność w ciągu około 5 lat.",
  "ciekawostka": "Pacjent skarży się na schody, a nie na oczy: po prostu nie może spojrzeć pod nogi.",
  "zrodla": [
   {
    "tytul": "Progressive Supranuclear Palsy (PSP)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/progressive-supranuclear-palsy-psp",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "woda",
    "t": "Krztuszenie przy piciu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/progressive-supranuclear-palsy-psp",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   }
  ]
 },
 {
  "id": "msa",
  "nazwa": "Zanik wieloukładowy (MSA)",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Parkinsonizm albo niezborność móżdżkowa razem z wczesną niewydolnością autonomiczną: spadkami ciśnienia, omdleniami i kłopotami z pęcherzem. Słabo odpowiada na lewodopę.",
  "objawy": [
   {
    "id": "hipotonia_ortostatyczna",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "omdlenie",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "parkinsonizm",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zaparcia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "krzyk_przez_sen",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "lata"
   }
  ],
  "badania": {
   "parametry": "Ciśnienie na leżąco i po wstaniu.",
   "mr": "Zanik mostu, móżdżku lub skorupy."
  },
  "slady": [
   "mdleje po wstaniu",
   "głos wysoki, ściśnięty",
   "problemy z erekcją lata przed innymi objawami"
  ],
  "mylona_z": [
   "parkinson",
   "psp",
   "otepienie_lewy",
   "wodoglowie_normotensyjne"
  ],
  "pulapki": [
   "leki na Parkinsona dodatkowo obniżają ciśnienie",
   "nietrzymanie moczu i zły chód mylą z wodogłowiem"
  ],
  "leczenie": {
   "dobre": [
    "leczenie objawów: ciśnienia, pęcherza, zaparć",
    "próba lewodopy",
    "rehabilitacja"
   ],
   "zle": [
    "leki obniżające ciśnienie z rozpędu"
   ]
  },
  "przebieg": "Postępuje szybciej niż choroba Parkinsona.",
  "ciekawostka": "Kiedyś były to trzy osobne choroby. Dopiero później okazało się, że to jedna.",
  "zrodla": [
   {
    "tytul": "Multiple System Atrophy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/autonomic-nervous-system/multiple-system-atrophy",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "chod",
    "t": "Chód na szerokiej podstawie, niezborny.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/autonomic-nervous-system/multiple-system-atrophy",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   },
   {
    "b": "usg",
    "t": "Zaleganie po mikcji.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/autonomic-nervous-system/multiple-system-atrophy",
    "bed": {
     "pech": {
      "zaleg": 1
     }
    }
   }
  ]
 },
 {
  "id": "huntington",
  "nazwa": "Choroba Huntingtona",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Dziedziczna choroba z pląsawicą, zmianami nastroju i otępieniem. Zaczyna się zwykle około 35.–40. roku życia. Dziecko chorego ma 50% ryzyka odziedziczenia genu.",
  "objawy": [
   {
    "id": "plasawica",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zaburzenia_wykonawcze",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "ruchy_mimowolne",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "objawy_psychotyczne",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "genetyka": "Liczba powtórzeń CAG; badanie po poradnictwie genetycznym.",
   "mr": "Zanik jąder ogoniastych."
  },
  "slady": [
   "wiercenie się, grymasy, chód jak marionetka",
   "ojciec „zmarł w zakładzie”",
   "drażliwość przed ruchami"
  ],
  "mylona_z": [
   "wilson",
   "zaburzenia_czynnosciowe",
   "otepienie_czolowo_skroniowe",
   "psychoza"
  ],
  "pulapki": [
   "zmiana charakteru wyprzedza ruchy o lata",
   "wywiad rodzinny bywa ukrywany",
   "ryzyko samobójstwa jest wyraźnie podwyższone"
  ],
  "leczenie": {
   "dobre": [
    "leczenie objawowe pląsawicy i depresji",
    "opieka zespołu, plany na przyszłość",
    "poradnictwo dla rodziny"
   ],
   "zle": [
    "badanie genetyczne bez rozmowy i zgody"
   ]
  },
  "przebieg": "Postępuje przez lata, aż do pełnej zależności.",
  "ciekawostka": "Im więcej powtórzeń CAG w genie, tym wcześniej zaczyna się choroba.",
  "zrodla": [
   {
    "tytul": "Huntington Disease",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/huntington-disease",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Spirala szarpana przez ruchy mimowolne.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/huntington-disease",
    "bed": {
     "rys": {
      "sp": {
       "seed": 29,
       "atak": 0.7
      },
      "zg": {
       "kolo": 0.6,
       "wsk": "dobre"
      },
      "op": "Spirala z szerokimi wychyleniami, linie się przecinają. Zegar rozplanowany dobrze, kreska niepewna."
     }
    }
   }
  ]
 },
 {
  "id": "sla",
  "nazwa": "Stwardnienie zanikowe boczne (SLA)",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Postępujące zwyrodnienie górnego i dolnego neuronu ruchowego. Osłabienie, zaniki i drżenia pęczkowe łączą się z żywymi odruchami. Czucie jest prawidłowe.",
  "objawy": [
   {
    "id": "zanik_miesni",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "hiperrefleksja",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "dysfagia",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "spastycznosc",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "babinski",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "emg": "Odnerwienie w wielu okolicach; przewodnictwo czuciowe prawidłowe.",
   "mr": "Wyklucza ucisk rdzenia i zmiany w mózgu.",
   "spirometria": "Pojemność życiowa w obserwacji."
  },
  "slady": [
   "jedna ręka niezdarna, guziki",
   "skurcze nocne",
   "język, który „pełza”",
   "śmiech i płacz nie do powstrzymania"
  ],
  "mylona_z": [
   "mielopatia_szyjna",
   "miastenia",
   "zapalenie_miesni",
   "guz_kregoslupa"
  ],
  "pulapki": [
   "zaburzenia czucia lub pęcherza każą szukać innej choroby",
   "mielopatia szyjna daje podobny obraz, a można ją operować"
  ],
  "leczenie": {
   "dobre": [
    "opieka zespołu, wspomaganie oddechu i żywienia",
    "ryluzol, edarawon",
    "leczenie spastyczności i ślinienia"
   ],
   "zle": [
    "operacja kręgosłupa „na próbę”"
   ]
  },
  "przebieg": "Postępuje nieubłaganie, u większości chorych w ciągu kilku lat prowadzi do niewydolności oddechowej.",
  "ciekawostka": "Mięśnie oczu i zwieracze trzymają się najdłużej. Dlatego chorzy mogą sterować komputerem wzrokiem.",
  "zrodla": [
   {
    "tytul": "Amyotrophic Lateral Sclerosis (ALS) and Other Motor Neuron Diseases (MNDs)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/amyotrophic-lateral-sclerosis-als-and-other-motor-neuron-diseases-mnds",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "licz",
    "t": "Pojemność życiowa spada: czas na rozmowę o wentylacji.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/amyotrophic-lateral-sclerosis-als-and-other-motor-neuron-diseases-mnds",
    "bed": {
     "odd": {
      "glos": 1,
      "vc": "niska"
     }
    }
   },
   {
    "b": "woda",
    "t": "Krztuszenie przy wodzie.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/amyotrophic-lateral-sclerosis-als-and-other-motor-neuron-diseases-mnds",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   },
   {
    "b": "dwuglowy",
    "t": "Odruch żywy mimo zaniku mięśnia.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/amyotrophic-lateral-sclerosis-als-and-other-motor-neuron-diseases-mnds",
    "bed": {
     "odr": {
      "bic": {
       "P": 2,
       "L": 2
      }
     }
    }
   }
  ]
 },
 {
  "id": "cjd",
  "nazwa": "Choroba Creutzfeldta-Jakoba",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Choroba prionowa: otępienie, które rozwija się w tygodnie lub miesiące, z miokloniami i niezbornością. Zwykle występuje sporadycznie, po 40. roku życia. Leczenia przyczynowego nie ma.",
  "objawy": [
   {
    "id": "otepienie",
    "czestosc": "zawsze",
    "od": "tygodnie"
   },
   {
    "id": "mioklonie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "mr": "Dyfuzja: jasna wstążka kory lub jądra podstawy.",
   "plyn": "RT-QuIC wykrywa priony; białko 14-3-3 nie jest swoiste.",
   "eeg": "Okresowe wyładowania."
  },
  "slady": [
   "w święta był zdrowy, na Wielkanoc nie poznaje domu",
   "podskakuje na głośny dźwięk"
  ],
  "mylona_z": [
   "limbiczne_zapalenie_mozgu",
   "otepienie",
   "encefalopatia_watrobowa",
   "otepienie_lewy"
  ],
  "pulapki": [
   "najpierw wyklucz to, co uleczalne: zapalenie autoimmunologiczne, zakażenie, niedobory",
   "zwykła sterylizacja narzędzi nie niszczy prionów"
  ],
  "leczenie": {
   "dobre": [
    "opieka paliatywna, leczenie mioklonii",
    "szczególne zasady przy narzędziach neurochirurgicznych"
   ],
   "zle": [
    "biopsja mózgu bez zabezpieczenia narzędzi"
   ]
  },
  "przebieg": "Kończy się śmiercią, najczęściej w ciągu miesięcy.",
  "ciekawostka": "Zakaźne jest tu samo białko o złym kształcie. Nie ma w nim ani DNA, ani RNA.",
  "zrodla": [
   {
    "tytul": "Creutzfeldt-Jakob Disease (CJD)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/prion-diseases/creutzfeldt-jakob-disease-cjd",
    "dostep": "2026-12-25"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-25"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: okresowe ostre fale.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/prion-diseases/creutzfeldt-jakob-disease-cjd",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   {
    "b": "rys",
    "t": "Zegar się rozpada, a miesiąc temu był dobry.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/prion-diseases/creutzfeldt-jakob-disease-cjd",
    "bed": {
     "rys": {
      "sp": {
       "seed": 23,
       "atak": 0.5
      },
      "zg": {
       "uklad": "poza",
       "wsk": "zle",
       "kolo": 1
      },
      "op": "Spirala traci kształt. Cyfry zegara rozrzucone, część poza tarczą."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "biopsja_priony",
    "b": "Biopsja mózgu przy podejrzeniu choroby prionowej",
    "t": "Biopsja zwykle nie jest potrzebna, a zwykła sterylizacja nie niszczy prionów na narzędziach.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/prion-diseases/creutzfeldt-jakob-disease-cjd"
   }
  ],
  "nagle": [
   {
    "n": "Napad drgawkowy",
    "t": "W przebiegu choroby mogą wystąpić napady, a zrywy mięśni wywołuje hałas.",
    "rob": "Ułożyć na boku, podłożyć coś miękkiego pod głowę, nic nie wkładać do ust, zapewnić ciszę.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders"
   }
  ]
 },
 {
  "id": "drzenie_samoistne",
  "nazwa": "Drżenie samoistne",
  "kategoria": "zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "skrot": "Drżenie rąk przy trzymaniu i ruchu, zwykle po obu stronach, często rodzinne. W spoczynku ręce są spokojne. Poza drżeniem badanie jest prawidłowe.",
  "objawy": [
   {
    "id": "drzenie_zamiarowe",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "drzenie",
    "czestosc": "zawsze",
    "od": "lata"
   }
  ],
  "badania": {
   "wywiad": "Rodzina, leki, kawa, nadczynność tarczycy.",
   "krew": "Hormony tarczycy.",
   "mr": "Przy nagłym początku lub objawach towarzyszących."
  },
  "slady": [
   "zupa rozlewa się z łyżki",
   "łyk wina uspokaja ręce",
   "głowa kiwa „nie, nie”"
  ],
  "mylona_z": [
   "parkinson",
   "wilson",
   "stwardnienie_rozsiane"
  ],
  "pulapki": [
   "drżenie spoczynkowe i sztywność to Parkinson",
   "drżenie u młodej osoby wymaga wykluczenia choroby Wilsona",
   "leki, na przykład walproinian i leki rozszerzające oskrzela, też wywołują drżenie"
  ],
  "leczenie": {
   "dobre": [
    "propranolol lub prymidon",
    "głęboka stymulacja mózgu w ciężkich przypadkach",
    "unikanie kofeiny"
   ],
   "zle": [
    "lewodopa bez objawów parkinsonizmu"
   ]
  },
  "przebieg": "Powoli narasta, nie skraca życia, ale potrafi utrudnić je na co dzień.",
  "ciekawostka": "Poproś o narysowanie spirali: ząbkowana linia mówi więcej niż opis słowny.",
  "zrodla": [
   {
    "tytul": "Tremor",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/tremor",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Spirala w regularnych ząbkach, zegar rozplanowany prawidłowo.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/tremor",
    "bed": {
     "rys": {
      "sp": {
       "seed": 31,
       "drz": 0.95
      },
      "zg": {
       "drz": 0.9,
       "kolo": 0.3
      },
      "op": "Spirala cała w regularnych ząbkach: wyraźne drżenie. Zegar rozplanowany dobrze, ale kreska drży."
     }
    }
   }
  ]
 },
 {
  "id": "cidp",
  "nazwa": "Przewlekła zapalna polineuropatia demielinizacyjna (CIDP)",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Kuzynka zespołu Guillaina-Barrégo, która nie zatrzymuje się po miesiącu. Symetryczne osłabienie mięśni bliższych i dalszych narasta ponad 8 tygodni albo nawraca. Odruchy znikają. Leczy się dobrze.",
  "objawy": [
   {
    "id": "nawroty_oslabienia",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "oslabienie_proksymalne",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zniesione_odruchy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "miesiace"
   }
  ],
  "badania": {
   "emg": "Cechy demielinizacji w badaniu przewodnictwa.",
   "plyn": "Dużo białka przy prawidłowej liczbie komórek."
  },
  "slady": [
   "najpierw wyglądało na zespół Guillaina-Barrégo, a potem wróciło",
   "schody i mycie włosów"
  ],
  "mylona_z": [
   "guillain_barre",
   "neuropatia_obwodowa",
   "niedobor_b12",
   "zapalenie_miesni"
  ],
  "pulapki": [
   "granicą jest czas: postęp dłuższy niż 2 miesiące",
   "osłabienie bliższych mięśni nie pasuje do zwykłej neuropatii cukrzycowej"
  ],
  "leczenie": {
   "dobre": [
    "immunoglobuliny, glikokortykosteroidy, plazmafereza",
    "leki immunosupresyjne",
    "w wybranych przypadkach nowsze leki biologiczne"
   ],
   "zle": [
    "uznanie za „neuropatię cukrzycową” bez badania przewodnictwa"
   ]
  },
  "przebieg": "Przebieg powolny albo z nawrotami. Wielu chorych wymaga leczenia podtrzymującego.",
  "ciekawostka": "Steroid szkodzi w zespole Guillaina-Barrégo, a pomaga w CIDP. Różnicę robi czas trwania.",
  "zrodla": [
   {
    "tytul": "Chronic Inflammatory Demyelinating Polyneuropathy (CIDP)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/chronic-inflammatory-demyelinating-polyneuropathy-cidp",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruchy zniesione, także w rękach.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/chronic-inflammatory-demyelinating-polyneuropathy-cidp",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   }
  ]
 },
 {
  "id": "lambert_eaton",
  "nazwa": "Zespół Lamberta-Eatona",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Przeciwciała blokują kanały wapniowe i z nerwu uwalnia się za mało acetylocholiny. Słabe uda, suche usta, brak odruchów. Po krótkim wysiłku siła na chwilę rośnie. U połowy chorych kryje się za tym rak drobnokomórkowy płuca.",
  "objawy": [
   {
    "id": "oslabienie_proksymalne",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "suchosc_ust",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "suchosc_poprawa",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zniesione_odruchy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zaparcia",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "opadanie_powiek",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "miesiace"
   }
  ],
  "badania": {
   "emg": "Przy szybkiej stymulacji lub po wysiłku odpowiedź wyraźnie rośnie.",
   "przeciwciala": "Przeciw kanałom wapniowym typu P/Q.",
   "tk_klatki": "Poszukiwanie raka płuca, powtarzane w czasie."
  },
  "slady": [
   "palacz, który nie wstaje z niskiego fotela",
   "uścisk dłoni mocnieje przy trzymaniu",
   "suchość w ustach"
  ],
  "mylona_z": [
   "miastenia",
   "botulizm",
   "zapalenie_miesni",
   "cidp"
  ],
  "pulapki": [
   "w miastenii wysiłek osłabia, tu na chwilę wzmacnia",
   "prawidłowe pierwsze TK klatki nie zamyka poszukiwań"
  ],
  "leczenie": {
   "dobre": [
    "leczenie nowotworu",
    "leki poprawiające przewodnictwo w złączu",
    "leczenie immunologiczne"
   ],
   "zle": [
    "zakończenie diagnostyki na rozpoznaniu choroby złącza"
   ]
  },
  "przebieg": "Zależy od nowotworu. Zespół może wyprzedzać jego wykrycie.",
  "ciekawostka": "To odwrotność miastenii w badaniu EMG: odpowiedź po wysiłku rośnie, zamiast maleć.",
  "zrodla": [
   {
    "tytul": "Disorders of Neuromuscular Transmission",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "emg",
    "t": "Odpowiedź rośnie przy szybkiej stymulacji: przyrost, nie spadek.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission",
    "obraz": {
     "typ": "emg",
     "k": "wzrost"
    }
   },
   {
    "b": "skokowy",
    "t": "Odruch słaby lub nieobecny, po wysiłku na chwilę wraca.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission",
    "bed": {
     "odr": {
      "sko": {
       "P": 0,
       "L": 0
      }
     }
    }
   }
  ]
 },
 {
  "id": "zapalenie_miesni",
  "nazwa": "Zapalenia mięśni (idiopatyczne miopatie zapalne)",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Autoimmunologiczne osłabienie mięśni ud i barków. W zapaleniu skórno-mięśniowym dochodzi fioletowa wysypka powiek i grudki na stawach dłoni. Czucie i odruchy są zwykle zachowane.",
  "objawy": [
   {
    "id": "oslabienie_proksymalne",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "bole_miesni",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "wysypka_powiek",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "dusznosc_wysilkowa",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "krew": "Kinaza kreatynowa podwyższona, przeciwciała swoiste.",
   "emg": "Obraz miopatyczny.",
   "mr": "Obrzęk mięśni, wskazuje miejsce biopsji.",
   "biopsja": "Gdy brak typowych zmian skórnych."
  },
  "slady": [
   "nie sięga na górną półkę",
   "wstaje, podpierając się rękami",
   "cienie na powiekach, które nie są makijażem"
  ],
  "mylona_z": [
   "miastenia",
   "lambert_eaton",
   "sla",
   "cidp",
   "dystrofia_miotoniczna"
  ],
  "pulapki": [
   "statyny i niedoczynność tarczycy też osłabiają mięśnie",
   "u dorosłych z postacią skórno-mięśniową szukaj nowotworu",
   "mocz ciemny jak herbata to rozpad mięśni"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy i leki immunosupresyjne",
    "rehabilitacja",
    "badanie w kierunku nowotworu"
   ],
   "zle": [
    "leczenie wtrętowego zapalenia mięśni dużymi ilościami steroidu mimo braku efektu"
   ]
  },
  "przebieg": "U wielu chorych poprawa po leczeniu, częste nawroty.",
  "ciekawostka": "Grudki na knykciach omijają przestrzenie między stawami. W toczniu bywa odwrotnie.",
  "zrodla": [
   {
    "tytul": "Idiopathic Inflammatory Myopathies",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-04",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/systemic-rheumatic-diseases/idiopathic-inflammatory-myopathies",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "dystrofia_miotoniczna",
  "nazwa": "Dystrofia miotoniczna",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Najczęstsza z dystrofii ujawniających się u dorosłych, dziedziczna. Dłoń nie chce się rozluźnić po uścisku, słabną twarz, dłonie i stopy, a do tego dochodzą zaćma i zaburzenia rytmu serca.",
  "objawy": [
   {
    "id": "miotonia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "opadanie_powiek",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zaparcia",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "opadajaca_stopa",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "genetyka": "Badanie DNA potwierdza rozpoznanie.",
   "emg": "Wyładowania miotoniczne.",
   "ekg": "Zaburzenia przewodzenia, kontrolowane co roku."
  },
  "slady": [
   "nie puszcza klamki",
   "wczesna zaćma i łysienie czołowe",
   "rodzic z tym samym uściskiem dłoni"
  ],
  "mylona_z": [
   "miastenia",
   "zapalenie_miesni",
   "sla"
  ],
  "pulapki": [
   "groźniejsze od słabych rąk bywa serce",
   "chory rzadko sam skarży się na „niepuszczanie” dłoni, trzeba o nie zapytać"
  ],
  "leczenie": {
   "dobre": [
    "leczenie objawowe miotonii, kontrola serca, ortezy",
    "poradnictwo genetyczne"
   ],
   "zle": [
    "pominięcie kontroli serca"
   ]
  },
  "przebieg": "Postępuje powoli przez dziesięciolecia.",
  "ciekawostka": "W kolejnych pokoleniach choroba często zaczyna się wcześniej i ciężej.",
  "zrodla": [
   {
    "tytul": "Myotonic Dystrophy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2024-01",
    "url": "https://www.msdmanuals.com/professional/pediatrics/inherited-muscular-disorders/myotonic-dystrophy",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Anaesthetic guidance for patients with Myotonic Dystrophy",
    "wydawca": "Scottish Muscle Network, NHS Scotland",
    "aktualizacja": "2026-03",
    "url": "https://www.nn.nhs.scot/smn/wp-content/uploads/sites/25/2023/07/NSD610-018.14-SMN-Anaesthetic-guidance-for-patients-with-Myotonic-Dystrophy.pdf",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Myotonic Dystrophy: Medical Management",
    "wydawca": "Muscular Dystrophy Association",
    "aktualizacja": "",
    "url": "https://www.mda.org/disease/myotonic-dystrophy/medical-management/adult-dm1-dm2-juvenile-dm1",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Myotonic Dystrophy: Causes and Inheritance",
    "wydawca": "Muscular Dystrophy Association",
    "aktualizacja": "",
    "url": "https://www.mda.org/disease/myotonic-dystrophy/causes-inheritance",
    "dostep": "2026-12-26"
   }
  ],
  "przy_lozku": [
   {
    "b": "woda",
    "t": "Krztuszenie przy piciu.",
    "zrodlo": "https://www.msdmanuals.com/professional/pediatrics/inherited-muscular-disorders/myotonic-dystrophy",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   },
   {
    "b": "uscisk",
    "t": "Po mocnym uścisku palce prostują się dopiero po kilku sekundach (miotonia).",
    "zrodlo": "https://www.msdmanuals.com/professional/pediatrics/inherited-muscular-disorders/myotonic-dystrophy",
    "bed": {
     "uscisk": 1
    }
   },
   {
    "b": "emg",
    "n": "EMG: wyładowania miotoniczne",
    "t": "Po rozluźnieniu mięsień nie milknie od razu, zapis narasta i opada.",
    "zrodlo": "https://www.msdmanuals.com/professional/pediatrics/inherited-muscular-disorders/myotonic-dystrophy",
    "obraz": {
     "typ": "emg",
     "k": "miotonia"
    }
   },
   {
    "b": "ekg",
    "t": "Wydłużony odstęp między skurczem przedsionków a skurczem komór: zwolnione przewodzenie.",
    "zrodlo": "https://www.mda.org/disease/myotonic-dystrophy/medical-management/adult-dm1-dm2-juvenile-dm1",
    "obraz": {
     "typ": "ekg",
     "k": "blok"
    }
   },
   {
    "b": "rys",
    "t": "Rysunek zwykle prawidłowy, za to ołówek trudno odłożyć.",
    "zrodlo": "https://www.msdmanuals.com/professional/pediatrics/inherited-muscular-disorders/myotonic-dystrophy",
    "bed": {
     "rys": {
      "sp": {
       "seed": 53
      },
      "zg": {},
      "op": "Rysunek poprawny. Potem pan Eryk oddaje ołówek. Oddaje go. Oddaje. Oddał."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "suksametonium",
    "b": "Suksametonium i zwykłe znieczulenie",
    "t": "Lek zwiotczający może wywołać skurcz miotoniczny: szczęka się zaciska, klatka sztywnieje i nie da się wentylować. Po zabiegu grozi niewydolność oddechu.",
    "zrodlo": "https://www.nn.nhs.scot/smn/wp-content/uploads/sites/25/2023/07/NSD610-018.14-SMN-Anaesthetic-guidance-for-patients-with-Myotonic-Dystrophy.pdf"
   }
  ],
  "nagle": [
   {
    "n": "Blok serca",
    "t": "Choroba uszkadza układ przewodzący serca. Blok może się ujawnić omdleniem albo nagłą śmiercią.",
    "rob": "Położyć płasko, wezwać zespół reanimacyjny, przygotować stymulację.",
    "zrodlo": "https://www.mda.org/disease/myotonic-dystrophy/medical-management/adult-dm1-dm2-juvenile-dm1"
   }
  ]
 },
 {
  "id": "ciesn_nadgarstka",
  "nazwa": "Zespół cieśni nadgarstka",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Ucisk nerwu pośrodkowego w nadgarstku. Mrowieją kciuk, palec wskazujący, środkowy i połowa serdecznego, głównie w nocy. Strząsanie dłoni przynosi ulgę.",
  "objawy": [
   {
    "id": "mrowienia_dloni",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "mrowienia",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "zanik_klebu",
    "czestosc": "rzadko",
    "od": "lata"
   },
   {
    "id": "niezgrabne_dlonie",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "badanie_reki": "Objaw Tinela, próba Phalena, ucisk na nerw.",
   "emg": "Badanie przewodnictwa przy wątpliwościach i przed operacją."
  },
  "slady": [
   "budzi się i strząsa ręce",
   "praca przy taśmie",
   "ciąża, cukrzyca, niedoczynność tarczycy"
  ],
  "mylona_z": [
   "mielopatia_szyjna",
   "neuropatia_obwodowa",
   "niedobor_b12",
   "udar_tetniczy"
  ],
  "pulapki": [
   "obustronne drętwienie dłoni z niezgrabnością to może być rdzeń szyjny",
   "mały palec nie należy do nerwu pośrodkowego"
  ],
  "leczenie": {
   "dobre": [
    "poprawa ergonomii, szyna na noc",
    "wstrzyknięcie steroidu",
    "operacyjne odbarczenie przy osłabieniu i zaniku"
   ],
   "zle": [
    "czekanie, gdy zanika kłąb kciuka"
   ]
  },
  "przebieg": "Zwykle dobre. Utrwalony zanik może się nie cofnąć.",
  "ciekawostka": "Pytanie „co robisz z ręką, gdy cię budzi?” bywa trafniejsze niż badanie młotkiem.",
  "zrodla": [
   {
    "tytul": "Carpal Tunnel Syndrome",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/carpal-tunnel-syndrome",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "porazenie_bella",
  "nazwa": "Porażenie Bella",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Nagłe jednostronne porażenie całej połowy twarzy, razem z czołem. Rozwija się w 48–72 godziny, często po bólu za uchem. Rozpoznaje się je po wykluczeniu innych przyczyn.",
  "objawy": [
   {
    "id": "porazenie_twarzowe",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "bol_za_uchem",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "lzawienie",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "wywiad": "Nagły początek, brak innych objawów neurologicznych.",
   "serologia": "Borelioza w rejonach z kleszczami.",
   "mr": "Gdy porażenie narasta powoli albo dochodzą inne objawy."
  },
  "slady": [
   "łza ścieka, powieka nie domyka się",
   "jedzenie bez smaku",
   "dźwięki zbyt głośne po jednej stronie"
  ],
  "mylona_z": [
   "udar_tetniczy",
   "neuroborelioza",
   "nerwiak_przedsionkowy",
   "guillain_barre"
  ],
  "pulapki": [
   "sprawne czoło oznacza uszkodzenie ośrodkowe, czyli możliwy udar",
   "pęcherzyki w uchu to półpasiec",
   "obustronne porażenie to nie Bell"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy podane wcześnie",
    "krople i opatrunek na oko"
   ],
   "zle": [
    "pozostawienie niedomykającego się oka bez ochrony"
   ]
  },
  "przebieg": "U większości chorych twarz wraca do sprawności w ciągu miesięcy.",
  "ciekawostka": "Czoło dostaje nerwy z obu półkul. Dlatego po udarze zwykle marszczy się nadal.",
  "zrodla": [
   {
    "tytul": "Facial Nerve Palsy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/facial-nerve-palsy",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "porazenie_strzalkowego",
  "nazwa": "Neuropatia nerwu strzałkowego (opadająca stopa)",
  "kategoria": "nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "skrot": "Ucisk nerwu przy głowie strzałki. Stopa opada i zahacza o podłogę, drętwieje jej grzbiet. Zdarza się po długim klęczeniu, zakładaniu nogi na nogę i po schudnięciu.",
  "objawy": [
   {
    "id": "opadajaca_stopa",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "dni"
   }
  ],
  "badania": {
   "badanie_nogi": "Słabe unoszenie i odwracanie stopy na zewnątrz, zachowane odwracanie do środka.",
   "emg": "Miejsce uszkodzenia."
  },
  "slady": [
   "szybkie odchudzanie",
   "gips",
   "noc w dziwnej pozycji",
   "brak bólu pleców"
  ],
  "mylona_z": [
   "rwa_kulszowa",
   "udar_tetniczy",
   "sla"
  ],
  "pulapki": [
   "korzeń L5 daje podobny obraz, ale osłabia też odwodzenie biodra i odwracanie stopy do środka",
   "opadająca stopa z żywymi odruchami pochodzi z mózgu lub rdzenia"
  ],
  "leczenie": {
   "dobre": [
    "usunięcie ucisku, orteza, ćwiczenia",
    "operacja, gdy przyczyną jest guz lub trwały ucisk"
   ],
   "zle": [
    "operacja kręgosłupa z powodu nerwu uciśniętego w kolanie"
   ]
  },
  "przebieg": "Po przemijającym ucisku zwykle wraca do sprawności w tygodnie lub miesiące.",
  "ciekawostka": "Nerw leży tu tuż pod skórą na kości. Wystarczy skrzyżowana noga.",
  "zrodla": [
   {
    "tytul": "Mononeuropathies",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-07",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/mononeuropathies",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbosacral Radiculopathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbosacral-radiculopathy",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "mielopatia_szyjna",
  "nazwa": "Mielopatia szyjna",
  "kategoria": "rdzen",
  "grupa": "rdzen",
  "skrot": "Powolny ucisk rdzenia w zwyrodniałej szyi. Najpierw niezgrabne dłonie i sztywny chód, potem spastyczność i pęcherz. Ból szyi może być niewielki.",
  "objawy": [
   {
    "id": "niezgrabne_dlonie",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "spastycznosc",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "hiperrefleksja",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "babinski",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "lhermitte",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "nietrzymanie_moczu",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zanik_miesni",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "mr": "MR szyi: ucisk rdzenia i zmiana sygnału.",
   "emg": "Pomaga odróżnić SLA."
  },
  "slady": [
   "guziki, klucze, coraz brzydsze pismo",
   "nogi jak z drewna",
   "pogorszenie po upadku"
  ],
  "mylona_z": [
   "sla",
   "ciesn_nadgarstka",
   "stwardnienie_rozsiane",
   "wodoglowie_normotensyjne",
   "niedobor_b12"
  ],
  "pulapki": [
   "łatwo ją wziąć za cieśń nadgarstka i „wiek”",
   "niewielki uraz szyi może wywołać nagły zespół środkowy rdzenia"
  ],
  "leczenie": {
   "dobre": [
    "odbarczenie operacyjne przy istotnym lub postępującym ucisku",
    "obserwacja łagodnych postaci"
   ],
   "zle": [
    "czekanie, gdy chód i dłonie się pogarszają"
   ]
  },
  "przebieg": "Postępuje skokami. Operacja przede wszystkim zatrzymuje pogarszanie.",
  "ciekawostka": "Odruchy podpowiadają piętro: osłabione tam, gdzie jest ucisk, a wygórowane poniżej.",
  "zrodla": [
   {
    "tytul": "Cervical Spondylosis and Spondylotic Cervical Myelopathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/cervical-spondylosis-and-spondylotic-cervical-myelopathy",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruchy skokowe wygórowane, klonus.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/cervical-spondylosis-and-spondylotic-cervical-myelopathy",
    "bed": {
     "odr": {
      "sko": {
       "P": 2,
       "L": 2
      },
      "klonus": {
       "P": 1,
       "L": 1
      }
     }
    }
   },
   {
    "b": "dwuglowy",
    "t": "Odruch dwugłowy żywy: ucisk leży powyżej.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/cervical-spondylosis-and-spondylotic-cervical-myelopathy",
    "bed": {
     "odr": {
      "bic": {
       "P": 2,
       "L": 2
      }
     }
    }
   }
  ]
 },
 {
  "id": "stenoza_ledzwiowa",
  "nazwa": "Stenoza kanału lędźwiowego",
  "kategoria": "rdzen",
  "grupa": "rdzen",
  "skrot": "Zwężenie kanału w lędźwiach. Ból i drętwienie pośladków oraz nóg pojawiają się przy staniu i chodzeniu, a mijają po pochyleniu się lub usiąściu.",
  "objawy": [
   {
    "id": "chromanie_neurogenne",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "bol_krzyza",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "mr": "MR lędźwi; wynik musi pasować do objawów.",
   "badanie_nogi": "Tętno na stopach, żeby wykluczyć chorobę tętnic."
  },
  "slady": [
   "opiera się na wózku sklepowym i idzie dalej",
   "pod górę lżej niż w dół",
   "rowerem jeździ bez bólu"
  ],
  "mylona_z": [
   "rwa_kulszowa",
   "zespol_ogona_konskiego",
   "neuropatia_obwodowa"
  ],
  "pulapki": [
   "w chromaniu naczyniowym wystarczy stanąć, tu trzeba się pochylić",
   "zwężenie na MR ma wiele osób bez objawów"
  ],
  "leczenie": {
   "dobre": [
    "fizjoterapia, leki przeciwbólowe",
    "odbarczenie przy nasilonych objawach"
   ],
   "zle": [
    "operacja samego obrazu MR"
   ]
  },
  "przebieg": "Często stabilna przez lata.",
  "ciekawostka": "Kanał jest szerszy w zgięciu. Dlatego pomaga wózek w supermarkecie.",
  "zrodla": [
   {
    "tytul": "Lumbar Spinal Stenosis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbar-spinal-stenosis",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "jamistosc_rdzenia",
  "nazwa": "Jamistość rdzenia",
  "kategoria": "rdzen",
  "grupa": "rdzen",
  "skrot": "Jama z płynem w środku rdzenia. Niszczy krzyżujące się włókna bólu i temperatury, więc powstaje „peleryna” bez bólu na barkach i ramionach, a dotyk zostaje. Dłonie słabną i chudną.",
  "objawy": [
   {
    "id": "rozszczepienie_czucia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "bezbolesne_oparzenia",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zanik_miesni",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "spastycznosc",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "oczoplas",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "mr": "MR całego rdzenia i pogranicza czaszkowo-szyjnego, z kontrastem."
  },
  "slady": [
   "blizny po oparzeniach, których nie pamięta",
   "dawny uraz kręgosłupa",
   "skrzywienie kręgosłupa"
  ],
  "mylona_z": [
   "sla",
   "mielopatia_szyjna",
   "guz_kregoslupa",
   "chiari"
  ],
  "pulapki": [
   "badanie samego dotyku niczego nie wykryje: sprawdź też ból i temperaturę",
   "za jamą może kryć się guz rdzenia"
  ],
  "leczenie": {
   "dobre": [
    "odbarczenie i leczenie przyczyny, na przykład malformacji Chiariego lub guza"
   ],
   "zle": [
    "sama obserwacja, gdy ubytki narastają"
   ]
  },
  "przebieg": "Postępuje powoli. Operacja rzadko cofa utrwalone ubytki.",
  "ciekawostka": "Włókna bólu krzyżują się tuż przy kanale środkowym. To pierwsze miejsce, które niszczy jama.",
  "zrodla": [
   {
    "tytul": "Syrinx of the Spinal Cord or Brain Stem",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/syrinx-of-the-spinal-cord-or-brain-stem",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Craniocervical Junction Abnormalities",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/craniocervical-junction-abnormalities/craniocervical-junction-abnormalities",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "chiari",
  "nazwa": "Malformacja Chiariego",
  "kategoria": "rdzen",
  "grupa": "rdzen",
  "skrot": "Migdałki móżdżku schodzą przez otwór wielki do kanału kręgowego. Ból potylicy przy kaszlu, zawroty, oczopląs, krztuszenie się. Często towarzyszy jej jamistość rdzenia.",
  "objawy": [
   {
    "id": "bol_potylicy",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zawroty",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "oczoplas",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "mrowienia",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zaburzenia_sluchu",
    "czestosc": "czasem",
    "od": "lata"
   }
  ],
  "badania": {
   "mr": "Położenie migdałków i jamistość rdzenia."
  },
  "slady": [
   "ból od śmiechu i kichnięcia",
   "młody dorosły ze „zwykłymi” bólami głowy"
  ],
  "mylona_z": [
   "jamistosc_rdzenia",
   "stwardnienie_rozsiane",
   "idiopatyczne_nadcisnienie",
   "popunkcyjny_bol_glowy"
  ],
  "pulapki": [
   "obniżone migdałki bez objawów to znalezisko, a nie choroba",
   "mogą też opaść przy niskim ciśnieniu płynu, a wtedy operacja szkodzi"
  ],
  "leczenie": {
   "dobre": [
    "obserwacja przy braku objawów",
    "odbarczenie tylnego dołu czaszki, gdy są powtarzalne objawy neurologiczne"
   ],
   "zle": [
    "operacja bez objawów"
   ]
  },
  "przebieg": "Po operacji typu I większość chorych odczuwa poprawę.",
  "ciekawostka": "W dużym przeglądzie badań MR typ I znaleziono mniej więcej u jednej na tysiąc trzysta osób.",
  "zrodla": [
   {
    "tytul": "Chiari Malformations",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2023-04",
    "url": "https://patient.info/doctor/neurology/chiari-malformations",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Craniocervical Junction Abnormalities",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/craniocervical-junction-abnormalities/craniocervical-junction-abnormalities",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Syrinx of the Spinal Cord or Brain Stem",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/syrinx-of-the-spinal-cord-or-brain-stem",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Posterior fossa decompression with duraplasty in Chiari surgery: A technical note",
    "wydawca": "Revista da Associação Médica Brasileira",
    "aktualizacja": "2017",
    "url": "https://www.scielo.br/j/ramb/a/Q7LPkvwJshnVLHCN8dtLhtf/?lang=en",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Lumbar Puncture (Spinal Tap)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture-spinal-tap",
    "dostep": "2026-12-26"
   }
  ],
  "przy_lozku": [
   {
    "b": "czucie",
    "t": "Przy jamie w rdzeniu: na barkach i rękach brak czucia bólu i temperatury, dotyk zachowany.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/syrinx-of-the-spinal-cord-or-brain-stem",
    "bed": {
     "czucie": {
      "wzor": "peleryna",
      "mod": "bol"
     }
    }
   },
   {
    "b": "dwuglowy",
    "t": "Przy jamie w rdzeniu szyjnym odruchy w rękach słabną albo znikają.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/syrinx-of-the-spinal-cord-or-brain-stem",
    "bed": {
     "odr": {
      "bic": {
       "P": 0,
       "L": 0
      }
     }
    }
   },
   {
    "b": "rys",
    "t": "Słaba dłoń gorzej prowadzi ołówek, liczenie i układ cyfr bez zarzutu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/syrinx-of-the-spinal-cord-or-brain-stem",
    "bed": {
     "rys": {
      "sp": {
       "seed": 29,
       "drz": 0.2
      },
      "zg": {
       "kolo": 0.3
      },
      "op": "Zegar kompletny, linia miejscami drży: słaba dłoń gorzej prowadzi ołówek. Głowa liczy bez zarzutu."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "punkcja_chiari",
    "b": "Punkcja lędźwiowa przy zatkanym otworze wielkim",
    "t": "Upust płynu na dole może wcisnąć migdałki głębiej w otwór wielki. Najpierw obraz podstawy czaszki.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture-spinal-tap"
   }
  ],
  "nagle": [
   {
    "n": "Omdlenie i zaburzenia oddechu",
    "t": "Ucisk na pień mózgu może powodować omdlenia przy kaszlu i bezdechy.",
    "rob": "Udrożnić drogi oddechowe z głową w osi, wspomagać oddech, pilnie wezwać neurochirurga.",
    "zrodlo": "https://patient.info/doctor/neurology/chiari-malformations"
   }
  ]
 },
 {
  "id": "ucisk_rdzenia",
  "nazwa": "Ostry ucisk rdzenia",
  "kategoria": "rdzen",
  "grupa": "rdzen",
  "skrot": "Stan nagły: przerzut, ropień, krwiak lub krążek uciska rdzeń. Ból pleców wyprzedza niedowład nóg, poziom czucia i zatrzymanie moczu.",
  "objawy": [
   {
    "id": "bol_krzyza",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niedowlad_nog",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "poziom_czucia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bole_korzeniowe",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "babinski",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "hiperrefleksja",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "niedowlad_czterokonczynowy",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "mr": "Natychmiast, całego kręgosłupa.",
   "biopsja": "Gdy guz pierwotny nie jest znany."
  },
  "slady": [
   "nowotwór w wywiadzie",
   "nogi miękną od wczoraj",
   "kłopot z oddaniem moczu"
  ],
  "mylona_z": [
   "poprzeczne_zapalenie_rdzenia",
   "guillain_barre",
   "zawal_rdzenia",
   "zespol_ogona_konskiego",
   "guz_kregoslupa"
  ],
  "pulapki": [
   "w ostrej fazie nogi są wiotkie i bez odruchów",
   "prawidłowy MR lędźwi nie wystarcza, bo ucisk może być wyżej",
   "zaburzenia czucia mogą zacząć się w kroczu"
  ],
  "leczenie": {
   "dobre": [
    "glikokortykosteroidy przy ucisku nowotworowym",
    "pilna operacja lub radioterapia",
    "antybiotyki przy ropniu"
   ],
   "zle": [
    "odkładanie MR do rana"
   ]
  },
  "przebieg": "O wyniku decyduje, czy chory chodził przed leczeniem.",
  "ciekawostka": "Opukanie kręgosłupa pomaga: wyraźna tkliwość przemawia za przerzutem, ropniem lub krwiakiem.",
  "zrodla": [
   {
    "tytul": "Spinal Cord Compression",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-cord-compression",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Spinal Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/spinal-tumors",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "skokowy",
    "t": "Odruchy wygórowane poniżej ucisku.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-cord-compression",
    "bed": {
     "odr": {
      "sko": {
       "P": 2,
       "L": 2
      },
      "klonus": {
       "P": 1,
       "L": 1
      }
     }
    }
   },
   {
    "b": "usg",
    "t": "Zaleganie moczu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/spinal-cord-compression",
    "bed": {
     "pech": {
      "zaleg": 1
     }
    }
   }
  ]
 },
 {
  "id": "glejak",
  "nazwa": "Glejaki",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Pierwotne guzy tkanki glejowej, od wolno rosnących po glejaka wielopostaciowego. Zaczynają się napadem, zmianą zachowania, bólem głowy lub narastającym ubytkiem ogniskowym.",
  "objawy": [
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "afazja",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "MR z gadolinem.",
   "biopsja": "Histopatologia i cechy molekularne, na przykład IDH i MGMT."
  },
  "slady": [
   "pierwszy napad po czterdziestce",
   "słowa uciekają od kilku tygodni"
  ],
  "mylona_z": [
   "przerzuty_mozgu",
   "chloniak_oun",
   "ropien_mozgu",
   "udar_tetniczy",
   "stwardnienie_rozsiane"
  ],
  "pulapki": [
   "ujemne TK bez kontrastu nie wyklucza guza",
   "glejak o małej złośliwości może się nie wzmacniać"
  ],
  "leczenie": {
   "dobre": [
    "możliwie szerokie, bezpieczne usunięcie",
    "radioterapia",
    "chemioterapia, na przykład temozolomid",
    "deksametazon przy obrzęku"
   ],
   "zle": [
    "usuwanie za wszelką cenę z obszarów mowy i ruchu"
   ]
  },
  "przebieg": "Zależy od typu, cech molekularnych, wieku i zakresu operacji.",
  "ciekawostka": "Dziś o nazwie guza decydują geny, a nie tylko wygląd pod mikroskopem.",
  "zrodla": [
   {
    "tytul": "Gliomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-07",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/gliomas",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Central Nervous System Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: ognisko napadowe.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/gliomas",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   {
    "b": "karty",
    "t": "Trudność z nazywaniem przedmiotów.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/gliomas",
    "bed": {
     "mowa": {
      "afazja": "nazywanie"
     }
    }
   }
  ]
 },
 {
  "id": "przerzuty_mozgu",
  "nazwa": "Przerzuty do mózgu",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Najczęstsze guzy mózgu u dorosłych. Zwykle mnogie, z dużym obrzękiem. Pochodzą głównie z płuca, piersi, skóry (czerniak), nerki i jelita grubego.",
  "objawy": [
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "mr": "MR z kontrastem: liczba i położenie zmian.",
   "tk_klatki": "Poszukiwanie guza pierwotnego, najpierw w płucach.",
   "biopsja": "Gdy guz pierwotny nie jest znany."
  },
  "slady": [
   "nowotwór sprzed lat",
   "kaszel i chudnięcie",
   "nagłe pogorszenie po krwawieniu do zmiany"
  ],
  "mylona_z": [
   "glejak",
   "ropien_mozgu",
   "toksoplazmoza_mozgu",
   "udar_tetniczy"
  ],
  "pulapki": [
   "przerzut bywa pierwszym objawem raka",
   "pojedyncza zmiana wymaga potwierdzenia, bo może być ropniem lub glejakiem"
  ],
  "leczenie": {
   "dobre": [
    "deksametazon przy obrzęku",
    "operacja pojedynczej zmiany, radiochirurgia, radioterapia",
    "leczenie układowe"
   ],
   "zle": [
    "punkcja lędźwiowa przy efekcie masy"
   ]
  },
  "przebieg": "Zależy od rodzaju nowotworu i skuteczności leczenia układowego.",
  "ciekawostka": "Zmian w mózgu jest zwykle więcej niż jedna: ponad 80% przerzutów jest mnogich.",
  "zrodla": [
   {
    "tytul": "Overview of Central Nervous System Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "chod",
    "t": "Chód niezborny przy zmianie w móżdżku.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   }
  ]
 },
 {
  "id": "oponiak",
  "nazwa": "Oponiak",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Guz opon, zwykle łagodny i wolno rosnący. Uciska mózg z zewnątrz, więc latami nie daje objawów. Częstszy u kobiet i w starszym wieku.",
  "objawy": [
   {
    "id": "napady",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "otepienie",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "mr": "MR z kontrastem: jednorodnie wzmacniający się guz przylegający do opony."
  },
  "slady": [
   "powolna obojętność u starszej osoby",
   "utrata węchu",
   "przypadkowe znalezisko po urazie"
  ],
  "mylona_z": [
   "otepienie",
   "przerzuty_mozgu",
   "glejak"
  ],
  "pulapki": [
   "oponiak w linii środkowej może udawać otępienie",
   "mały, przypadkowy guz zwykle wystarczy obserwować"
  ],
  "leczenie": {
   "dobre": [
    "obserwacja małych bezobjawowych",
    "usunięcie objawowych lub rosnących",
    "radiochirurgia"
   ],
   "zle": [
    "operacja każdego przypadkowego oponiaka"
   ]
  },
  "przebieg": "Zwykle dobre po całkowitym usunięciu. Bywają nawroty.",
  "ciekawostka": "To jeden z nielicznych guzów mózgu, które częściej mają kobiety.",
  "zrodla": [
   {
    "tytul": "Meningiomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/meningiomas",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Central Nervous System Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: ognisko nad uciśniętą korą.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/meningiomas",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   }
  ]
 },
 {
  "id": "chloniak_oun",
  "nazwa": "Pierwotny chłoniak ośrodkowego układu nerwowego",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Chłoniak ograniczony do mózgu, płynu lub oka. Szybko narastają zmiana zachowania, splątanie i objawy ogniskowe. Częstszy przy obniżonej odporności i w starszym wieku.",
  "objawy": [
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "mr": "Zmiana mocno się wzmacnia i ogranicza dyfuzję.",
   "biopsja": "Stereotaktyczna, najlepiej przed podaniem steroidu.",
   "plyn": "Komórki chłoniaka, DNA wirusa Epsteina-Barr.",
   "hiv": "Test HIV."
  },
  "slady": [
   "zmiana „znikła” po steroidzie",
   "HIV, przeszczep",
   "męty w oku"
  ],
  "mylona_z": [
   "toksoplazmoza_mozgu",
   "glejak",
   "przerzuty_mozgu",
   "pml"
  ],
  "pulapki": [
   "steroid podany przed biopsją może dać fałszywie ujemny wynik",
   "poprawa po steroidzie nie wyklucza nowotworu"
  ],
  "leczenie": {
   "dobre": [
    "chemioterapia z metotreksatem",
    "radioterapia lub leczenie konsolidujące",
    "steroid po biopsji"
   ],
   "zle": [
    "steroid przed biopsją bez pilnej potrzeby",
    "próba szerokiego wycięcia"
   ]
  },
  "przebieg": "Zwykle dobrze odpowiada na początku, ale często nawraca.",
  "ciekawostka": "Nazywany guzem duchem, bo po steroidzie potrafi zniknąć z obrazu, by potem wrócić.",
  "zrodla": [
   {
    "tytul": "Primary Brain Lymphomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/primary-brain-lymphomas",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Primary CNS Lymphoma Treatment",
    "wydawca": "National Cancer Institute",
    "url": "https://www.cancer.gov/types/lymphoma/hp/primary-cns-lymphoma-treatment-pdq",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Central nervous system (CNS) lymphoma",
    "wydawca": "Lymphoma Action",
    "url": "https://lymphoma-action.org.uk/types-lymphoma/central-nervous-system-cns-lymphoma",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Biopsy for brain and spinal cord tumours",
    "wydawca": "Cancer Research UK",
    "url": "https://www.cancerresearchuk.org/about-cancer/brain-tumours/getting-diagnosed/tests/biopsy",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zegar niedokończony: chory traci wątek.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/primary-brain-lymphomas",
    "bed": {
     "rys": {
      "sp": {
       "seed": 17,
       "atak": 0.35,
       "drz": 0.25
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "brak",
       "kolo": 0.7
      },
      "op": "Spirala chwiejna. Zegar niedokończony: brakuje połowy cyfr i wskazówek."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "steroid_przed_biopsja",
    "b": "Steroid przed biopsją",
    "t": "Steroid niszczy część komórek chłoniaka, zmiana blednie, a biopsja może wyjść fałszywie ujemna.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/primary-brain-lymphomas"
   }
  ],
  "nagle": [
   {
    "n": "napad drgawkowy",
    "t": "Guz drażni korę mózgu i może wywołać napad.",
    "rob": "Pozycja na boku, ochrona głowy, lek przerywający napad, gdy nie mija.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders"
   }
  ]
 },
 {
  "id": "gruczolak_przysadki",
  "nazwa": "Gruczolak przysadki",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Zwykle łagodny guz przysadki. Daje objawy hormonalne albo uciska skrzyżowanie wzrokowe i zabiera widzenie z boków. Guz wydzielający prolaktynę leczy się tabletkami.",
  "objawy": [
   {
    "id": "ubytki_pola_widzenia",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_miesiaczkowania",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "mlekotok",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "mr": "MR przysadki z kontrastem.",
   "hormony": "Prolaktyna przed decyzją o operacji, pozostałe osie hormonalne.",
   "pole_widzenia": "Perymetria."
  },
  "slady": [
   "obija się o framugi po obu stronach",
   "za ciasna obrączka i większe buty",
   "niepłodność"
  ],
  "mylona_z": [
   "apopleksja_przysadki",
   "idiopatyczne_nadcisnienie",
   "migrena"
  ],
  "pulapki": [
   "prolaktynę podnoszą też leki przeciwpsychotyczne i ciąża",
   "nagły ból głowy z utratą wzroku to krwotok do guza"
  ],
  "leczenie": {
   "dobre": [
    "agonista dopaminy w guzie wydzielającym prolaktynę",
    "operacja przez nos w innych objawowych guzach",
    "uzupełnienie hormonów",
    "radioterapia"
   ],
   "zle": [
    "operacja bez oznaczenia prolaktyny"
   ]
  },
  "przebieg": "Zwykle dobre. Widzenie może się poprawić po odbarczeniu.",
  "ciekawostka": "Neurochirurg dochodzi do przysadki przez nos.",
  "zrodla": [
   {
    "tytul": "Pituitary Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/pituitary-tumors",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "pole",
    "t": "Ubytek pól skroniowych po obu stronach.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/pituitary-tumors",
    "bed": {
     "pole": {
      "typ": "skroniowe"
     }
    }
   }
  ]
 },
 {
  "id": "nerwiak_przedsionkowy",
  "nazwa": "Nerwiak przedsionkowy (osłoniak)",
  "kategoria": "guzy",
  "grupa": "guzy",
  "skrot": "Łagodny guz osłonki ósmego nerwu. Powoli zabiera słuch w jednym uchu, dzwoni w nim i zaburza równowagę. Duży uciska nerw trójdzielny, twarzowy i pień mózgu.",
  "objawy": [
   {
    "id": "niedosluch_jednostronny",
    "czestosc": "zawsze",
    "od": "lata"
   },
   {
    "id": "szum_uszny",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "lata"
   },
   {
    "id": "zawroty",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "porazenie_twarzowe",
    "czestosc": "rzadko",
    "od": "lata"
   },
   {
    "id": "bol_napadowy_twarzy",
    "czestosc": "rzadko",
    "od": "lata"
   }
  ],
  "badania": {
   "audiometria": "Niedosłuch czuciowo-nerwowy po jednej stronie.",
   "mr": "MR z gadolinem kąta mostowo-móżdżkowego."
  },
  "slady": [
   "przekłada telefon do drugiego ucha",
   "szum tylko po jednej stronie"
  ],
  "mylona_z": [
   "bppv",
   "porazenie_bella",
   "neuralgia_trojdzielna",
   "stwardnienie_rozsiane"
  ],
  "pulapki": [
   "jednostronny niedosłuch to wskazanie do MR, a nie „wiek”",
   "guzy po obu stronach sugerują nerwiakowłókniakowatość typu 2"
  ],
  "leczenie": {
   "dobre": [
    "obserwacja małych",
    "radiochirurgia lub mikrochirurgia rosnących i objawowych"
   ],
   "zle": [
    "aparat słuchowy bez wyjaśnienia przyczyny"
   ]
  },
  "przebieg": "Rośnie powoli. Słuch bywa trudny do uratowania.",
  "ciekawostka": "Nazwa „nerwiak nerwu słuchowego” myli: guz prawie zawsze wyrasta z części przedsionkowej, odpowiedzialnej za równowagę.",
  "zrodla": [
   {
    "tytul": "Vestibular Schwannoma",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-07",
    "url": "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/vestibular-schwannoma",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "romberg",
    "t": "Po zamknięciu oczu chwieje się.",
    "zrodlo": "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/vestibular-schwannoma",
    "bed": {
     "mozdzek": {
      "romberg": true
     }
    }
   }
  ]
 },
 {
  "id": "wstrzasnienie_mozgu",
  "nazwa": "Wstrząśnienie mózgu",
  "kategoria": "urazy",
  "grupa": "urazy",
  "skrot": "Przemijające zaburzenie czynności mózgu po urazie: splątanie, niepamięć, czasem utrata przytomności. Obraz TK jest prawidłowy. Ból głowy i trudność ze skupieniem mijają zwykle w tygodnie.",
  "objawy": [
   {
    "id": "uraz_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "niepamiec",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zawroty",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "czesto",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "tk_mr": "TK u chorych z grupy ryzyka: obniżony GCS, dłuższa utrata przytomności, leki przeciwkrzepliwe, objawy ogniskowe.",
   "badanie_neurologiczne": "Powtarzane w obserwacji."
  },
  "slady": [
   "trzeci raz pyta, co się stało",
   "zawodnik chce wrócić na boisko"
  ],
  "mylona_z": [
   "krwiak_nadtwardowkowy",
   "stluczenie_mozgu",
   "przewlekly_krwiak_podtwardowkowy",
   "upojenie_alkoholowe"
  ],
  "pulapki": [
   "pogarszanie się po poprawie to krwiak do czasu wykluczenia",
   "utrata przytomności nie jest konieczna do rozpoznania"
  ],
  "leczenie": {
   "dobre": [
    "obserwacja, odpoczynek, stopniowy powrót do nauki i sportu"
   ],
   "zle": [
    "powrót do gry tego samego dnia"
   ]
  },
  "przebieg": "Zwykle ustępuje w ciągu tygodni. Kolejne urazy w okresie gojenia są groźniejsze.",
  "ciekawostka": "Najsilniejszym czynnikiem ryzyka wstrząśnienia jest wcześniejsze wstrząśnienie.",
  "zrodla": [
   {
    "tytul": "Sports-Related Concussion (SRC)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/sports-related-concussion-src",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Traumatic Brain Injury (TBI)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "chod",
    "t": "Chód niepewny, chwiejny.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/sports-related-concussion-src",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   }
  ]
 },
 {
  "id": "stluczenie_mozgu",
  "nazwa": "Stłuczenie mózgu",
  "kategoria": "urazy",
  "grupa": "urazy",
  "skrot": "Ognisko zmiażdżonej i ukrwionej kory, najczęściej w płatach czołowych i skroniowych. Obraz waha się od niemal prawidłowego po śpiączkę. Zmiany mogą się powiększać w pierwszych dobach.",
  "objawy": [
   {
    "id": "uraz_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "objawy_ogniskowe",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "niepamiec",
    "czestosc": "czesto",
    "od": "godziny"
   }
  ],
  "badania": {
   "tk_mr": "Drobne ogniska krwi w korze; kontrolne TK, bo mogą się zlewać."
  },
  "slady": [
   "uderzenie w potylicę, a stłuczenie z przodu",
   "drażliwość drugiego dnia"
  ],
  "mylona_z": [
   "ostry_krwiak_podtwardowkowy",
   "wstrzasnienie_mozgu",
   "dai",
   "krwotok_srodmozgowy"
  ],
  "pulapki": [
   "pierwsze TK może nie pokazać pełnej skali",
   "stłuczenie leży często po stronie przeciwnej do uderzenia"
  ],
  "leczenie": {
   "dobre": [
    "obserwacja, dobre utlenowanie i ciśnienie",
    "leczenie nadciśnienia śródczaszkowego",
    "operacja przy narastającym efekcie masy"
   ],
   "zle": [
    "niedotlenienie i spadki ciśnienia"
   ]
  },
  "przebieg": "Zależy od rozległości i wieku. Możliwe napady i zmiany zachowania.",
  "ciekawostka": "Mózg potrafi stłuc się po stronie przeciwnej do uderzenia, gdy odbije się od czaszki.",
  "zrodla": [
   {
    "tytul": "Traumatic Brain Injury (TBI)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: miejscowe zwolnienie.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "krwiak_nadtwardowkowy",
  "nazwa": "Krwiak nadtwardówkowy",
  "kategoria": "urazy",
  "grupa": "urazy",
  "skrot": "Krew między kością a oponą twardą, zwykle po złamaniu kości skroniowej i uszkodzeniu tętnicy oponowej środkowej. Po chwili poprawy chory gwałtownie się pogarsza.",
  "objawy": [
   {
    "id": "uraz_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "przerwa_jasna",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nierowne_zrenice",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "tk_mr": "TK: soczewkowata zmiana, która nie przekracza szwów.",
   "badanie_neurologiczne": "GCS i źrenice, powtarzane."
  },
  "slady": [
   "„już mu przeszło”, a godzinę później nie można go dobudzić",
   "siniak na skroni"
  ],
  "mylona_z": [
   "ostry_krwiak_podtwardowkowy",
   "wstrzasnienie_mozgu",
   "upojenie_alkoholowe"
  ],
  "pulapki": [
   "klasyczną przerwę jasną ma mniej niż jedna trzecia chorych",
   "szeroka źrenica pojawia się po stronie krwiaka, niedowład zwykle po przeciwnej",
   "zwolnienie tętna z nadciśnieniem to późny sygnał"
  ],
  "leczenie": {
   "dobre": [
    "pilna kraniotomia i usunięcie dużego lub objawowego krwiaka",
    "obserwacja i kontrolne TK małego krwiaka u przytomnego chorego"
   ],
   "zle": [
    "otwieranie opony bez wskazań",
    "punkcja lędźwiowa"
   ]
  },
  "przebieg": "Dobre, jeśli operacja wyprzedzi wgłobienie.",
  "ciekawostka": "Opona u osób starszych mocno przyrasta do kości, dlatego krwiak nadtwardówkowy jest u nich rzadszy.",
  "zrodla": [
   {
    "tytul": "pi_edh",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2023-04",
    "url": "https://patient.info/doctor/neurology/extradural-haematoma-pro",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Traumatic Brain Injury (TBI)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "ostry_krwiak_podtwardowkowy",
  "nazwa": "Ostry krwiak podtwardówkowy",
  "kategoria": "urazy",
  "grupa": "urazy",
  "skrot": "Krew pod oponą twardą, zwykle z zerwanych żył mostkowych. Często towarzyszy jej stłuczenie mózgu, dlatego rokowanie jest gorsze niż w krwiaku nadtwardówkowym.",
  "objawy": [
   {
    "id": "uraz_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nierowne_zrenice",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "afazja",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "tk_mr": "Sierpowata zmiana, która przekracza szwy; ważne przesunięcie linii środkowej.",
   "krew": "Krzepnięcie, INR."
  },
  "slady": [
   "warfaryna albo inny lek przeciwkrzepliwy",
   "upadek z własnej wysokości",
   "alkohol"
  ],
  "mylona_z": [
   "krwiak_nadtwardowkowy",
   "udar_tetniczy",
   "stluczenie_mozgu",
   "krwotok_srodmozgowy"
  ],
  "pulapki": [
   "u osoby starszej na leku przeciwkrzepliwym wystarczy błahy uraz",
   "przerwa jasna może wystąpić i tutaj"
  ],
  "leczenie": {
   "dobre": [
    "odwrócenie działania leku przeciwkrzepliwego",
    "kraniotomia z otwarciem opony",
    "obserwacja małych, bezobjawowych"
   ],
   "zle": [
    "opóźnienie operacji przy wgłobieniu"
   ]
  },
  "przebieg": "Poważne, zwłaszcza u osób starszych i w śpiączce.",
  "ciekawostka": "U osób starszych mózg jest nieco mniejszy, więc żyły mostkowe są napięte i łatwiej się zrywają.",
  "zrodla": [
   {
    "tytul": "pi_sdh",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2025-01",
    "url": "https://patient.info/doctor/neurology/subdural-haematoma-pro",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Traumatic Brain Injury (TBI)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "karty",
    "t": "Zaburzenia nazywania przy krwiaku nad półkulą dominującą.",
    "zrodlo": "https://patient.info/doctor/neurology/subdural-haematoma-pro",
    "bed": {
     "mowa": {
      "afazja": "nazywanie"
     }
    }
   }
  ]
 },
 {
  "id": "przewlekly_krwiak_podtwardowkowy",
  "nazwa": "Przewlekły krwiak podtwardówkowy",
  "kategoria": "urazy",
  "grupa": "urazy",
  "skrot": "Płynna krew zebrana tygodniami po drobnym, często zapomnianym urazie. Splątanie, ból głowy, zaburzenia chodu i niedowład u starszej osoby. Leczenie jest zwykle skuteczne.",
  "objawy": [
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "upadki",
    "czestosc": "czesto",
    "od": "tygodnie"
   },
   {
    "id": "afazja",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "tk_mr": "TK: sierpowata, ciemna lub mieszana zmiana, czasem po obu stronach.",
   "krew": "Krzepnięcie."
  },
  "slady": [
   "upadek trzy tygodnie temu",
   "alkohol, leki przeciwkrzepliwe",
   "stan zmienny z dnia na dzień"
  ],
  "mylona_z": [
   "otepienie",
   "udar_tetniczy",
   "majaczenie",
   "wodoglowie_normotensyjne",
   "guz_mozgu"
  ],
  "pulapki": [
   "rodzina nie pamięta urazu, trzeba dopytać",
   "krwiaki po obu stronach nie przesuwają linii środkowej",
   "„nagłe otępienie” wymaga TK"
  ],
  "leczenie": {
   "dobre": [
    "otwory trepanacyjne, płukanie i dren",
    "odstawienie lub odwrócenie leków przeciwkrzepliwych",
    "czasem embolizacja tętnicy oponowej środkowej"
   ],
   "zle": [
    "rozległa kraniotomia jako pierwszy wybór",
    "uznanie za otępienie bez TK"
   ]
  },
  "przebieg": "Zwykle dobre. Nawroty u 5–30% operowanych.",
  "ciekawostka": "To jedna z niewielu przyczyn „otępienia”, które ustępuje po małym zabiegu.",
  "zrodla": [
   {
    "tytul": "pi_sdh",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2025-01",
    "url": "https://patient.info/doctor/neurology/subdural-haematoma-pro",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Traumatic Brain Injury (TBI)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "W zegarze brakuje połowy: zaniedbywanie strony.",
    "zrodlo": "https://patient.info/doctor/neurology/subdural-haematoma-pro",
    "bed": {
     "rys": {
      "sp": {
       "seed": 37
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "dobre",
       "kolo": 0.2
      },
      "op": "Spirala prawidłowa. W zegarze brakuje cyfr po jednej stronie."
     }
    }
   }
  ]
 },
 {
  "id": "dai",
  "nazwa": "Rozlany uraz aksonalny",
  "kategoria": "urazy",
  "grupa": "urazy",
  "skrot": "Rozerwanie włókien w całym mózgu przez gwałtowne szarpnięcie z obrotem. Chory jest nieprzytomny ponad 6 godzin, a TK wygląda niewinnie.",
  "objawy": [
   {
    "id": "uraz_glowy",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "niepamiec",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czesto",
    "od": "miesiace"
   }
  ],
  "badania": {
   "tk_mr": "TK może być prawidłowe albo pokazać drobne ogniska krwi.",
   "mr": "Liczne mikrokrwawienia w istocie białej, ciele modzelowatym i pniu."
  },
  "slady": [
   "wypadek przy dużej prędkości",
   "stan chorego dużo gorszy niż obraz TK"
  ],
  "mylona_z": [
   "stluczenie_mozgu",
   "stan_padaczkowy",
   "upojenie_alkoholowe"
  ],
  "pulapki": [
   "rozdźwięk między śpiączką a „ładnym” TK to wskazówka, a nie powód do uspokojenia",
   "wyklucz napady, leki i alkohol"
  ],
  "leczenie": {
   "dobre": [
    "intensywna terapia: tlen, ciśnienie, kontrola ciśnienia śródczaszkowego",
    "długa rehabilitacja"
   ],
   "zle": [
    "szukanie krwiaka do operacji na siłę"
   ]
  },
  "przebieg": "Od dobrego powrotu po trwałe zaburzenia świadomości. Poprawa trwa miesiącami.",
  "ciekawostka": "Nie trzeba uderzenia w głowę. Wystarczy gwałtowne wyhamowanie z obrotem.",
  "zrodla": [
   {
    "tytul": "Traumatic Brain Injury (TBI)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: rozlane zwolnienie.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "hipoglikemia",
  "nazwa": "Hipoglikemia",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Za mało cukru dla mózgu. Zimny pot, drżenie i głód, a potem splątanie, dziwne zachowanie, napad, śpiączka. U starszych potrafi dać niedowład i afazję jak udar.",
  "objawy": [
   {
    "id": "poty_drzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "niedowlad_polowiczy",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "afazja",
    "czestosc": "rzadko",
    "od": "godziny"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "krew": "Glikemia z palca, od razu, u każdego z zaburzeniami przytomności lub „udarem”."
  },
  "slady": [
   "cukrzyca i insulina",
   "pominięty posiłek",
   "pen w kieszeni",
   "alkohol"
  ],
  "mylona_z": [
   "udar_tetniczy",
   "padaczka",
   "upojenie_alkoholowe",
   "majaczenie",
   "psychoza"
  ],
  "pulapki": [
   "beta-bloker i długa cukrzyca odbierają objawy ostrzegawcze",
   "po lekach pobudzających wydzielanie insuliny spadek może wrócić po godzinach"
  ],
  "leczenie": {
   "dobre": [
    "glukoza doustnie u przytomnego, dożylnie lub glukagon u nieprzytomnego",
    "szukanie przyczyny",
    "obserwacja"
   ],
   "zle": [
    "jedzenie podawane nieprzytomnemu",
    "diagnostyka udaru bez pomiaru glikemii"
   ]
  },
  "przebieg": "Szybko odwracalna, jeśli nie trwa długo. Przedłużona uszkadza mózg.",
  "ciekawostka": "Najtańszy test w neurologii: kropla krwi z palca, zanim zacznie się cokolwiek innego.",
  "zrodla": [
   {
    "tytul": "Hypoglycemia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: zwolnienie, które cofa się po podaniu glukozy.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "hiponatremia",
  "nazwa": "Hiponatremia",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Za mało sodu względem wody. Gdy rozwija się szybko, mózg puchnie: ból głowy, splątanie, napady, śpiączka. Przewlekła daje ospałość, upadki i złą koncentrację.",
  "objawy": [
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "upadki",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "dni"
   }
  ],
  "badania": {
   "krew": "Sód i osmolalność surowicy.",
   "mocz": "Osmolalność i sód w moczu.",
   "badanie_ogolne": "Ocena nawodnienia: odwodniony, prawidłowy czy obrzęknięty."
  },
  "slady": [
   "tiazyd, lek przeciwdepresyjny, karbamazepina",
   "maraton i litry wody",
   "rak płuca",
   "stan po operacji głowy"
  ],
  "mylona_z": [
   "majaczenie",
   "padaczka",
   "limbiczne_zapalenie_mozgu",
   "demielinizacja_osmotyczna"
  ],
  "pulapki": [
   "zbyt szybkie wyrównanie grozi demielinizacją osmotyczną",
   "po krwotoku podpajęczynówkowym ograniczanie płynów może zaszkodzić"
  ],
  "leczenie": {
   "dobre": [
    "leczenie przyczyny",
    "hipertoniczna sól przy ciężkich objawach, pod ścisłą kontrolą",
    "powolne wyrównywanie"
   ],
   "zle": [
    "szybkie wyrównanie przewlekłej hiponatremii",
    "płyny hipotoniczne"
   ]
  },
  "przebieg": "Zależy od przyczyny i ostrożności leczenia.",
  "ciekawostka": "Mózg w kilka dni przyzwyczaja się do niskiego sodu. Dlatego nie wolno go zaskoczyć nagłą poprawą.",
  "zrodla": [
   {
    "tytul": "Hyponatremia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "EEG: rozlane fale wolne.",
    "zrodlo": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "demielinizacja_osmotyczna",
  "nazwa": "Zespół osmotycznej demielinizacji",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Uszkodzenie osłonki mielinowej, zwłaszcza w moście, po zbyt szybkim wyrównaniu niskiego sodu. Chory najpierw się poprawia, a po kilku dniach traci mowę, połykanie i ruch.",
  "objawy": [
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "dysfagia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "niedowlad_czterokonczynowy",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "porazenie_galek",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "mr": "Zmiana w moście; na początku obraz może być prawidłowy.",
   "krew": "Przebieg stężeń sodu z ostatnich dni."
  },
  "slady": [
   "alkohol, niedożywienie, choroba wątroby",
   "„sód ładnie poszedł w górę” w jeden dzień"
  ],
  "mylona_z": [
   "udar_pnia",
   "guillain_barre",
   "hiponatremia",
   "wernicke"
  ],
  "pulapki": [
   "między błędem a objawami mijają dni, więc łatwo przeoczyć związek",
   "przytomny chory w zespole zamknięcia porusza tylko oczami"
  ],
  "leczenie": {
   "dobre": [
    "zapobieganie: powolne wyrównywanie sodu",
    "przy zbyt szybkim wzroście ponowne ostrożne obniżenie",
    "leczenie wspomagające"
   ],
   "zle": [
    "szybkie wyrównanie sodu w przewlekłej hiponatremii"
   ]
  },
  "przebieg": "Uszkodzenie bywa trwałe, ale część chorych wyraźnie się poprawia.",
  "ciekawostka": "W zespole zamknięcia zostaje ruch oczu w górę i w dół. Zawsze poproś nieruchomego chorego: spójrz w górę.",
  "zrodla": [
   {
    "tytul": "Hyponatremia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "woda",
    "t": "Krztuszenie przy piciu, zaburzenia połykania.",
    "zrodlo": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia",
    "bed": {
     "polyk": {
      "typ": "kaszel"
     }
    }
   }
  ]
 },
 {
  "id": "encefalopatia_watrobowa",
  "nazwa": "Encefalopatia wątrobowa",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Mózg zatruwany przez substancje, których chora wątroba nie usuwa. Odwrócony sen, zmiana zachowania, trzepotanie rąk, splątanie, śpiączka. Napad zwykle coś wyzwala.",
  "objawy": [
   {
    "id": "trzepotanie_rak",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zaburzenia_snu",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "objawy_watrobowe",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "ataksja",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "krew": "Próby wątrobowe, elektrolity, glikemia, morfologia; amoniak pomocniczo.",
   "eeg": "Rozlane zwolnienie.",
   "tk_mr": "Wyklucza krwiak: przy marskości o niego łatwo.",
   "posiewy": "Szukanie zakażenia, także w płynie z brzucha."
  },
  "slady": [
   "krwawienie z przewodu pokarmowego, zaparcie, infekcja, lek nasenny lub moczopędny",
   "żółte białkówki"
  ],
  "mylona_z": [
   "majaczenie",
   "odstawienie_alkoholu",
   "wernicke",
   "przewlekly_krwiak_podtwardowkowy",
   "wilson"
  ],
  "pulapki": [
   "samo stężenie amoniaku nie rozstrzyga",
   "objawy ogniskowe to nie encefalopatia, tylko wskazanie do TK"
  ],
  "leczenie": {
   "dobre": [
    "usunięcie przyczyny",
    "laktuloza, ryfaksymina",
    "żywienie bez głodzenia"
   ],
   "zle": [
    "leki uspokajające",
    "drastyczne ograniczanie białka"
   ]
  },
  "przebieg": "Zwykle odwracalna, gdy znajdzie się wyzwalacz. Nawraca.",
  "ciekawostka": "Poproś o wyciągnięcie rąk jak przy zatrzymywaniu ruchu: dłonie „machają” na pożegnanie.",
  "zrodla": [
   {
    "tytul": "Portosystemic Encephalopathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-08",
    "url": "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/portosystemic-encephalopathy",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zegar i spirala rozjeżdżają się: prosty test do codziennego śledzenia poprawy.",
    "zrodlo": "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/portosystemic-encephalopathy",
    "bed": {
     "rys": {
      "sp": {
       "seed": 17,
       "atak": 0.35,
       "drz": 0.25
      },
      "zg": {
       "uklad": "polowa",
       "wsk": "brak",
       "kolo": 0.7
      },
      "op": "Spirala chwiejna. Zegar niedokończony: brakuje połowy cyfr i wskazówek."
     }
    }
   },
   {
    "b": "eeg",
    "t": "EEG: rozlane zwolnienie.",
    "zrodlo": "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/portosystemic-encephalopathy",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   }
  ]
 },
 {
  "id": "niedobor_b12",
  "nazwa": "Niedobór witaminy B12 (zwyrodnienie sznurowe rdzenia)",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Uszkodzenie sznurów tylnych i bocznych rdzenia oraz nerwów. Mrowienie stóp, utrata czucia ułożenia i niepewny chód po ciemku, potem spastyczność i zaburzenia pamięci. Może wystąpić bez anemii.",
  "objawy": [
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_czucia_glebokiego",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zniesione_odruchy",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "babinski",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "spastycznosc",
    "czestosc": "czasem",
    "od": "lata"
   },
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "objawy_psychotyczne",
    "czestosc": "rzadko",
    "od": "miesiace"
   }
  ],
  "badania": {
   "krew": "Witamina B12, a przy wyniku granicznym kwas metylomalonowy; morfologia, kwas foliowy.",
   "mr": "Zmiany w sznurach tylnych rdzenia."
  },
  "slady": [
   "dieta wegańska bez suplementów",
   "operacja żołądka",
   "metformina",
   "podtlenek azotu",
   "chwieje się pod prysznicem z zamkniętymi oczami"
  ],
  "mylona_z": [
   "neuropatia_obwodowa",
   "mielopatia_szyjna",
   "neurokila",
   "stwardnienie_rozsiane",
   "otepienie"
  ],
  "pulapki": [
   "prawidłowa morfologia nie wyklucza choroby",
   "sam kwas foliowy poprawi krew, a nerwy dalej będą się niszczyć",
   "stężenie B12 bywa prawidłowe po podtlenku azotu: wtedy homocysteina i kwas metylomalonowy"
  ],
  "leczenie": {
   "dobre": [
    "witamina B12, przy ubytkach neurologicznych pozajelitowo",
    "leczenie przyczyny wchłaniania",
    "odstawienie podtlenku azotu"
   ],
   "zle": [
    "sam kwas foliowy"
   ]
  },
  "przebieg": "Wczesne leczenie cofa objawy, późne tylko je zatrzymuje.",
  "ciekawostka": "Zapasy B12 w wątrobie starczają na lata. Dlatego kłopoty zaczynają się długo po zmianie diety.",
  "zrodla": [
   {
    "tytul": "Vitamin B12 Deficiency",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-b12-deficiency",
    "dostep": "2026-12-25"
   },
   {
    "tytul": "Subacute Combined Degeneration",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/subacute-combined-degeneration",
    "dostep": "2026-12-25"
   },
   {
    "tytul": "Clinical Practice Guide: Nitrous Oxide-Induced Subacute Combined Degeneration of the Cord",
    "wydawca": "Association of British Neurologists",
    "aktualizacja": "2023-02",
    "url": "https://cdn.ymaws.com/www.theabn.org/resource/collection/6750BAE6-4CBC-4DDB-A684-116E03BFE634/23-02-22_ABN_N2O_SACD.pdf",
    "dostep": "2026-12-25"
   },
   {
    "tytul": "FDA Advises Consumers Not to Inhale Nitrous Oxide Products",
    "wydawca": "FDA",
    "aktualizacja": "2025-06-04",
    "url": "https://www.fda.gov/food/alerts-advisories-safety-information/fda-advises-consumers-not-inhale-nitrous-oxide-products",
    "dostep": "2026-12-25"
   }
  ],
  "przy_lozku": [
   {
    "b": "romberg",
    "t": "Po zamknięciu oczu pada: brakuje czucia ułożenia.",
    "zrodlo": "https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-b12-deficiency",
    "bed": {
     "mozdzek": {
      "romberg": true
     }
    }
   },
   {
    "b": "chod",
    "t": "Chód niepewny, gorszy po ciemku.",
    "zrodlo": "https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-b12-deficiency",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   },
   {
    "b": "rys",
    "t": "Ręce zwykle sprawniejsze niż nogi: rysunek prawie prawidłowy.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/subacute-combined-degeneration",
    "bed": {
     "rys": {
      "sp": {
       "seed": 67,
       "atak": 0.12
      },
      "zg": {
       "kolo": 0.2
      },
      "op": "Spirala prawie płynna, zegar kompletny. Ręce i głowa pracują dobrze: kłopot jest niżej."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "n2o_znieczulenie",
    "b": "Znieczulenie podtlenkiem azotu przy niedoborze B12",
    "t": "Podtlenek azotu unieczynnia witaminę B12. Przy jej niedoborze nawet jedno znieczulenie może wywołać uszkodzenie rdzenia.",
    "zrodlo": "https://cdn.ymaws.com/www.theabn.org/resource/collection/6750BAE6-4CBC-4DDB-A684-116E03BFE634/23-02-22_ABN_N2O_SACD.pdf"
   }
  ],
  "nagle": [
   {
    "n": "Uduszenie po wdychaniu gazu",
    "t": "Wdychanie podtlenku azotu grozi niedotlenieniem, utratą przytomności i śmiercią, zwłaszcza z maską lub w zamkniętym pomieszczeniu.",
    "rob": "Odsunąć źródło gazu, świeże powietrze, udrożnić drogi oddechowe, tlen.",
    "zrodlo": "https://www.fda.gov/food/alerts-advisories-safety-information/fda-advises-consumers-not-inhale-nitrous-oxide-products"
   }
  ]
 },
 {
  "id": "metanol",
  "nazwa": "Zatrucie metanolem",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Trucizna z podrabianego alkoholu, rozpuszczalników i płynu do spryskiwaczy. Kilkanaście godzin po wypiciu, już po „wytrzeźwieniu”, przychodzą zamglone widzenie, ból głowy i ciężka kwasica.",
  "objawy": [
   {
    "id": "zamglone_widzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zawroty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "zapach_alkoholu",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "gazometria": "Kwasica metaboliczna.",
   "krew": "Stężenie metanolu, luka osmolalna; wyniki nie mogą opóźniać leczenia.",
   "dno_oka": "Obrzęk i przekrwienie tarczy."
  },
  "slady": [
   "alkohol z nieznanego źródła",
   "kilka osób naraz"
  ],
  "mylona_z": [
   "upojenie_alkoholowe",
   "migrena",
   "idiopatyczne_nadcisnienie",
   "hipoglikemia"
  ],
  "pulapki": [
   "kilkanaście godzin bez objawów usypia czujność",
   "podany równocześnie etanol opóźnia zatrucie"
  ],
  "leczenie": {
   "dobre": [
    "fomepizol lub etanol jako odtrutka",
    "hemodializa",
    "leczenie kwasicy",
    "ostrzeżenie innych, którzy pili"
   ],
   "zle": [
    "czekanie na wynik stężenia",
    "odesłanie „do wytrzeźwienia”"
   ]
  },
  "przebieg": "Wczesne leczenie ratuje życie i wzrok. Późne: ślepota lub śmierć.",
  "ciekawostka": "Odtrutką może być zwykły alkohol: zajmuje enzym, który zamieniłby metanol w truciznę.",
  "zrodla": [
   {
    "tytul": "Symptoms and Treatment of Specific Poisons",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons",
    "dostep": "2026-12-25"
   },
   {
    "tytul": "Toxic Alcohol Poisoning (Clinical Guidelines for Operations)",
    "wydawca": "UK Defence Medical Command",
    "aktualizacja": "2026-07-01",
    "url": "https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/urgent-and-emergency-care-guidelines/toxic-alcohol-poisoning/",
    "dostep": "2026-12-25"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Niezborność i słaby wzrok: linia faluje, cyfry się ściskają.",
    "zrodlo": "https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/urgent-and-emergency-care-guidelines/toxic-alcohol-poisoning/",
    "bed": {
     "rys": {
      "sp": {
       "seed": 61,
       "atak": 0.4
      },
      "zg": {
       "uklad": "sciesk",
       "wsk": "zle",
       "kolo": 0.5
      },
      "op": "Spirala faluje. Cyfry zegara ściśnięte, rysował z nosem przy kartce."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "wytrzezwienie",
    "b": "Kroplówka i czekanie, aż chory wytrzeźwieje",
    "t": "Metanol zatruwa dopiero po przerobieniu przez organizm. Objawy narastają godzinami, więc odtrutkę podaje się bez zwłoki, przy samym podejrzeniu.",
    "zrodlo": "https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/urgent-and-emergency-care-guidelines/toxic-alcohol-poisoning/"
   }
  ],
  "nagle": [
   {
    "n": "Załamanie oddechu",
    "t": "Ciężkie zatrucie metanolem osłabia oddech i pogłębia kwasicę.",
    "rob": "Zabezpieczyć oddech, wezwać intensywną terapię, podać odtrutkę, przygotować dializę.",
    "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons"
   }
  ]
 },
 {
  "id": "olow",
  "nazwa": "Zatrucie ołowiem",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Przewlekłe zatrucie ze starych farb, ceramiki, amunicji lub pracy. U dorosłych bóle brzucha, zaparcia, zmiana nastroju i opadająca dłoń. U dzieci cierpi rozwój, a ciężkie zatrucie daje encefalopatię.",
  "objawy": [
   {
    "id": "bol_brzucha",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zaparcia",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "opadajaca_dlon",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "bol_glowy",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "drzenie",
    "czestosc": "czasem",
    "od": "miesiace"
   },
   {
    "id": "napady",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "krew": "Stężenie ołowiu we krwi pełnej, morfologia z rozmazem.",
   "wywiad": "Praca, hobby, remont, naczynia, leki ludowe."
  },
  "slady": [
   "renowacja starego domu",
   "strzelnica",
   "kolorowa ceramika z podróży",
   "dziecko zjada płatki farby"
  ],
  "mylona_z": [
   "neuropatia_obwodowa",
   "porazenie_strzalkowego",
   "sla",
   "otepienie"
  ],
  "pulapki": [
   "osłabienie bez zaburzeń czucia mylone jest z SLA",
   "bóle brzucha prowadzą do chirurga zamiast do toksykologa"
  ],
  "leczenie": {
   "dobre": [
    "usunięcie źródła",
    "leczenie chelatujące według stężenia i objawów",
    "zbadanie domowników"
   ],
   "zle": [
    "chelatacja bez usunięcia źródła"
   ]
  },
  "przebieg": "Część zmian, zwłaszcza u dzieci, jest trwała.",
  "ciekawostka": "Nie ustalono bezpiecznego stężenia ołowiu we krwi.",
  "zrodla": [
   {
    "tytul": "Lead Poisoning",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/lead-poisoning",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "upojenie_alkoholowe",
  "nazwa": "Upojenie alkoholowe",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Bełkotliwa mowa, zataczanie się, oczopląs, senność. Groźne samo w sobie, gdy tłumi oddech, a jeszcze groźniejsze, gdy zasłania krwiak, hipoglikemię lub zatrucie metanolem.",
  "objawy": [
   {
    "id": "zapach_alkoholu",
    "czestosc": "zawsze",
    "od": "godziny"
   },
   {
    "id": "ataksja",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "dyzartria",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "oczoplas",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "rzadko",
    "od": "godziny"
   }
  ],
  "badania": {
   "krew": "Glikemia i elektrolity, stężenie alkoholu.",
   "tk_mr": "Przy urazie głowy, objawach ogniskowych lub braku poprawy w oczekiwanym czasie."
  },
  "slady": [
   "rana na głowie pod włosami",
   "znajomi mówią, że wypił niewiele"
  ],
  "mylona_z": [
   "krwiak_nadtwardowkowy",
   "ostry_krwiak_podtwardowkowy",
   "hipoglikemia",
   "metanol",
   "wernicke"
  ],
  "pulapki": [
   "„pijany” to rozpoznanie dopiero po wykluczeniu reszty",
   "stan powinien się poprawiać z godziny na godzinę, a jeśli nie, to szukaj dalej"
  ],
  "leczenie": {
   "dobre": [
    "drożność dróg oddechowych, ułożenie na boku, nawodnienie, tiamina",
    "obserwacja z powtarzaniem GCS"
   ],
   "zle": [
    "pozostawienie bez nadzoru „żeby się wyspał”"
   ]
  },
  "przebieg": "Zwykle mija w godziny.",
  "ciekawostka": "Osoba przyzwyczajona do alkoholu może rozmawiać przy stężeniu, które innego pozbawi przytomności.",
  "zrodla": [
   {
    "tytul": "Alcohol Toxicity and Withdrawal",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcohol-toxicity-and-withdrawal",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "chod",
    "t": "Chód niezborny, na szerokiej podstawie.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcohol-toxicity-and-withdrawal",
    "bed": {
     "mozdzek": {
      "chod": "ataktyczny"
     }
    }
   }
  ]
 },
 {
  "id": "odstawienie_alkoholu",
  "nazwa": "Alkoholowy zespół abstynencyjny i majaczenie drżenne",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Pobudzenie układu nerwowego po odstawieniu alkoholu. Najpierw drżenie, poty i lęk, potem napady, a po 2–3 dobach majaczenie z omamami, gorączką i szybkim tętnem.",
  "objawy": [
   {
    "id": "drzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "poty_drzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "omamy_wzrokowe",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "splatanie",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "chwiejnosc_autonomiczna",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "goraczka",
    "czestosc": "czasem",
    "od": "dni"
   }
  ],
  "badania": {
   "wywiad": "Kiedy był ostatni kieliszek.",
   "krew": "Glikemia, elektrolity, magnez, wątroba.",
   "tk_mr": "Przy pierwszym napadzie, urazie lub objawach ogniskowych."
  },
  "slady": [
   "trzecia doba po operacji lub przyjęciu do szpitala",
   "widzi owady na kołdrze",
   "myśli, że jest w pracy"
  ],
  "mylona_z": [
   "majaczenie",
   "padaczka",
   "psychoza",
   "wernicke",
   "hipoglikemia"
  ],
  "pulapki": [
   "pacjent nie wspomni o alkoholu, dopóki nie zapytasz",
   "równocześnie może mieć zapalenie opon, krwiak lub encefalopatię Wernickego"
  ],
  "leczenie": {
   "dobre": [
    "benzodiazepiny, w ciężkich przypadkach oddział intensywnej terapii",
    "tiamina, płyny, elektrolity"
   ],
   "zle": [
    "lek przeciwpsychotyczny zamiast benzodiazepiny",
    "glukoza bez tiaminy"
   ]
  },
  "przebieg": "Łagodne objawy mijają w dni. Majaczenie drżenne bez leczenia może zabić.",
  "ciekawostka": "Mózg przyzwyczajony do hamulca po jego puszczeniu przyspiesza. Stąd drżenie, napady i pot.",
  "zrodla": [
   {
    "tytul": "Alcohol Toxicity and Withdrawal",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcohol-toxicity-and-withdrawal",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Spirala cała w ząbkach: drżenie.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcohol-toxicity-and-withdrawal",
    "bed": {
     "rys": {
      "sp": {
       "seed": 31,
       "drz": 0.95
      },
      "zg": {
       "drz": 0.9,
       "kolo": 0.3
      },
      "op": "Spirala cała w regularnych ząbkach: wyraźne drżenie. Zegar rozplanowany dobrze, ale kreska drży."
     }
    }
   }
  ]
 },
 {
  "id": "kryza_cholinergiczna",
  "nazwa": "Przełom cholinergiczny",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Nadmiar acetylocholiny po środkach owadobójczych albo po przedawkowaniu leków na miastenię. Ślinotok, łzawienie, wąskie źrenice, wolne tętno, drżenia pęczkowe i niewydolność oddechowa.",
  "objawy": [
   {
    "id": "slinienie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "zwezona_zrenica",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "drzenie_pecz",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "niewydolnosc_oddechowa",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "splatanie",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "czasem",
    "od": "godziny"
   }
  ],
  "badania": {
   "wywiad": "Oprysk, magazyn, leki na miastenię.",
   "krew": "Aktywność cholinoesterazy; nie czekaj na wynik."
  },
  "slady": [
   "rolnik po oprysku",
   "mokry od potu i śliny",
   "zapach czosnku lub benzyny z ubrania"
  ],
  "mylona_z": [
   "miastenia",
   "botulizm",
   "stan_padaczkowy",
   "tezec"
  ],
  "pulapki": [
   "w miastenii osłabienie z przedawkowania leku wygląda jak przełom miasteniczny",
   "ubranie chorego może zatruć personel",
   "osłabienie potrafi wrócić po dobie lub później"
  ],
  "leczenie": {
   "dobre": [
    "odkażenie i zdjęcie ubrania",
    "atropina, pralidoksym",
    "wspomaganie oddechu, benzodiazepiny przy drgawkach"
   ],
   "zle": [
    "kontakt bez rękawic",
    "dokładanie leków na miastenię w niejasnym osłabieniu"
   ]
  },
  "przebieg": "Zależy od dawki trucizny i szybkości leczenia oddechu.",
  "ciekawostka": "Botulizm to lustrzane odbicie: suche usta i szerokie źrenice, bo acetylocholiny brakuje.",
  "zrodla": [
   {
    "tytul": "Organophosphate Poisoning and Carbamate Poisoning",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/organophosphate-poisoning-and-carbamate-poisoning",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Disorders of Neuromuscular Transmission",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "zaburzenia_czynnosciowe",
  "nazwa": "Czynnościowe zaburzenia neurologiczne",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Prawdziwe, nieudawane objawy: niedowład, drżenie, napady, utrata czucia, wynikające z zaburzonego działania, a nie z uszkodzenia układu nerwowego. Rozpoznaje się je po dodatnich objawach, a nie przez samo wykluczanie.",
  "objawy": [
   {
    "id": "niezgodnosc_objawow",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "oslabienie_ogolne",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "mrowienia",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "drzenie",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zaburzenia_widzenia",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "dysfagia",
    "czestosc": "czasem",
    "od": "dni"
   },
   {
    "id": "zatrzymanie_moczu",
    "czestosc": "rzadko",
    "od": "dni"
   }
  ],
  "badania": {
   "badanie_neurologiczne": "Objaw Hoovera: słaba noga naciska podłoże, gdy unosisz drugą. Drżenie ustaje przy odwróceniu uwagi.",
   "eeg": "Prawidłowy zapis w trakcie napadu.",
   "mr": "Tyle badań, ile trzeba, i ani jednego więcej."
  },
  "slady": [
   "oczy zaciśnięte w czasie napadu",
   "granica drętwienia dokładnie w linii środkowej",
   "objaw zaczął się po stresie albo po drobnym urazie"
  ],
  "mylona_z": [
   "stwardnienie_rozsiane",
   "padaczka",
   "stan_padaczkowy",
   "udar_tetniczy"
  ],
  "pulapki": [
   "chory może mieć równocześnie padaczkę lub stwardnienie rozsiane",
   "stres w wywiadzie niczego nie dowodzi",
   "to nie symulacja"
  ],
  "leczenie": {
   "dobre": [
    "życzliwe wyjaśnienie rozpoznania i pokazanie dodatnich objawów",
    "fizjoterapia, terapia poznawczo-behawioralna"
   ],
   "zle": [
    "„nic panu nie jest”",
    "kolejne badania i leki bez wskazań"
   ]
  },
  "przebieg": "Zmienny. Wczesne, dobrze wyjaśnione rozpoznanie poprawia rokowanie.",
  "ciekawostka": "Objaw Hoovera można pokazać choremu. Zobaczenie, że noga działa, bywa początkiem leczenia.",
  "zrodla": [
   {
    "tytul": "Functional Neurological Symptom Disorder",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/somatic-symptom-and-related-disorders/functional-neurological-symptom-disorder",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Functional Limb Weakness",
    "wydawca": "neurosymptoms.org (J. Stone)",
    "aktualizacja": "",
    "url": "https://neurosymptoms.org/en/symptoms/fnd-symptoms/functional-limb-weakness/",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Functional/Dissociative Seizures",
    "wydawca": "neurosymptoms.org (J. Stone)",
    "aktualizacja": "",
    "url": "https://neurosymptoms.org/en/symptoms/fnd-symptoms/functional-dissociative-seizures/",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "Physiotherapy and Exercise",
    "wydawca": "neurosymptoms.org (J. Stone)",
    "aktualizacja": "",
    "url": "https://neurosymptoms.org/en/treatment/physiotherapy-exercise/",
    "dostep": "2026-12-26"
   },
   {
    "tytul": "FND is not imagined",
    "wydawca": "neurosymptoms.org (J. Stone)",
    "aktualizacja": "",
    "url": "https://neurosymptoms.org/en/causes/fnd-is-not-imagined/",
    "dostep": "2026-12-26"
   }
  ],
  "przy_lozku": [
   {
    "b": "hoover",
    "t": "Słaba noga nie naciska na polecenie, a naciska z pełną siłą, gdy chory unosi drugą.",
    "zrodlo": "https://neurosymptoms.org/en/symptoms/fnd-symptoms/functional-limb-weakness/",
    "bed": {
     "hoover": "L"
    }
   },
   {
    "b": "chod",
    "t": "Noga ciągnięta za sobą po podłodze, bez zataczania półkola.",
    "zrodlo": "https://neurosymptoms.org/en/symptoms/fnd-symptoms/functional-limb-weakness/",
    "bed": {
     "mozdzek": {
      "chod": "wleczony",
      "strona": "L"
     }
    }
   },
   {
    "b": "rys",
    "t": "Spirala i zegar prawidłowe.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/somatic-symptom-and-related-disorders/functional-neurological-symptom-disorder",
    "bed": {
     "rys": {
      "sp": {
       "seed": 71
      },
      "zg": {},
      "op": "Spirala i zegar bez zarzutu. Na środku zegara Oliwia dorysowała kopertę."
     }
    }
   }
  ],
  "szkodzi": [
   {
    "id": "kolejne_badania",
    "b": "Kolejne badania bez wskazań",
    "t": "Powtarzanie badań utrwala lęk i odwleka leczenie. Przypadkowe, nieistotne znaleziska potrafią nasilić objawy.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/somatic-symptom-and-related-disorders/functional-neurological-symptom-disorder"
   }
  ],
  "nagle": [
   {
    "n": "Napad czynnościowy",
    "t": "Drżenie całego ciała, oczy zwykle zamknięte, saturacja prawidłowa. Leki przeciwpadaczkowe nie działają, a w dużych dawkach zagrażają oddechowi.",
    "rob": "Zostać przy chorym, chronić przed urazem, mówić spokojnie, obserwować oddech.",
    "zrodlo": "https://neurosymptoms.org/en/symptoms/fnd-symptoms/functional-dissociative-seizures/"
   }
  ]
 },
 {
  "id": "psychoza",
  "nazwa": "Pierwotna psychoza (schizofrenia)",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Omamy, urojenia i rozkojarzenie bez choroby mózgu, którą da się wykazać. Zaczyna się zwykle w młodości, przy jasnej świadomości i orientacji. W neurologii rozpoznaje się ją na końcu, a nie na początku.",
  "objawy": [
   {
    "id": "glosy",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "objawy_psychotyczne",
    "czestosc": "zawsze",
    "od": "miesiace"
   },
   {
    "id": "zmiana_osobowosci",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "zaburzenia_koncentracji",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "pobudzenie",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "badanie_neurologiczne": "Prawidłowe.",
   "krew": "Szukanie przyczyn somatycznych i toksycznych.",
   "eeg": "Prawidłowe.",
   "mr": "Przy nietypowym obrazie lub objawach neurologicznych."
  },
  "slady": [
   "miesiące wycofania przed pierwszymi głosami",
   "krewny z tą samą chorobą",
   "orientacja zachowana"
  ],
  "mylona_z": [
   "anty_nmdar",
   "limbiczne_zapalenie_mozgu",
   "wilson",
   "neurokila",
   "majaczenie",
   "otepienie_lewy"
  ],
  "pulapki": [
   "napady, gorączka, wahania świadomości, ruchy mimowolne lub późny wiek oznaczają, że to nie jest pierwotna psychoza",
   "omamy wzrokowe częściej mają przyczynę organiczną"
  ],
  "leczenie": {
   "dobre": [
    "leki przeciwpsychotyczne wcześnie, psychoterapia, wsparcie rodziny",
    "ocena ryzyka samobójstwa"
   ],
   "zle": [
    "etykieta „psychiatryczny” przed badaniem neurologicznym"
   ]
  },
  "przebieg": "Różny: od trwałej poprawy po nawroty i niesprawność.",
  "ciekawostka": "W majaczeniu gubi się uwaga i orientacja. W schizofrenii chory zwykle wie, jaki jest dzień.",
  "zrodla": [
   {
    "tytul": "Schizophrenia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-01",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/schizophrenia-and-related-disorders/schizophrenia",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zegar i spirala prawidłowe, orientacja zachowana.",
    "zrodlo": "https://www.msdmanuals.com/professional/psychiatric-disorders/schizophrenia-and-related-disorders/schizophrenia",
    "bed": {
     "rys": {
      "sp": {
       "seed": 71,
       "drz": 0.02
      },
      "zg": {
       "kolo": 0.12
      },
      "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
     }
    }
   }
  ]
 },
 {
  "id": "bppv",
  "nazwa": "Łagodne położeniowe zawroty głowy (BPPV)",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Kryształki z ucha wewnętrznego trafiają do kanału półkolistego. Każdy obrót w łóżku wywołuje krótkie, gwałtowne wirowanie. Słuch jest prawidłowy, a leczenie to manewr, nie tabletka.",
  "objawy": [
   {
    "id": "zawroty_polozeniowe",
    "czestosc": "zawsze",
    "od": "dni"
   },
   {
    "id": "nudnosci_wymioty",
    "czestosc": "czesto",
    "od": "dni"
   },
   {
    "id": "oczoplas",
    "czestosc": "czesto",
    "od": "godziny"
   }
  ],
  "badania": {
   "proba_dix_hallpike": "Po krótkiej chwili pojawia się męczliwy oczopląs z zawrotami.",
   "mr": "Tylko gdy oczopląs jest nietypowy albo są objawy z pnia."
  },
  "slady": [
   "budzik, obrót w łóżku i sufit wiruje",
   "sięganie na górną półkę"
  ],
  "mylona_z": [
   "udar_pnia",
   "nerwiak_przedsionkowy",
   "migrena",
   "stwardnienie_rozsiane"
  ],
  "pulapki": [
   "zawroty ciągłe, dwojenie, dyzartria lub niemożność stania wskazują na pień albo móżdżek",
   "oczopląs pionowy, który się nie męczy, jest ośrodkowy"
  ],
  "leczenie": {
   "dobre": [
    "manewr repozycyjny, na przykład Epleya"
   ],
   "zle": [
    "długie przyjmowanie leków na zawroty, które spowalniają powrót równowagi"
   ]
  },
  "przebieg": "Ustępuje po manewrze lub samoistnie. Może nawracać.",
  "ciekawostka": "Leczenie trwa kilka minut i polega na przetoczeniu kryształków tam, skąd się wyrwały.",
  "zrodla": [
   {
    "tytul": "Benign Paroxysmal Positional Vertigo",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/benign-paroxysmal-positional-vertigo",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "guz_pancoasta",
  "nazwa": "Guz szczytu płuca (Pancoasta)",
  "kategoria": "nasladowcy",
  "grupa": "nasladowcy",
  "skrot": "Nowotwór szczytu płuca, który nacieka splot ramienny i nerwy współczulne. Zaczyna się bólem barku i ręki, często bez kaszlu, a potrafi dać zespół Hornera.",
  "objawy": [
   {
    "id": "zwezona_zrenica",
    "czestosc": "czasem",
    "od": "tygodnie"
   },
   {
    "id": "opadanie_powiek",
    "czestosc": "czasem",
    "od": "tygodnie"
   }
  ],
  "badania": {
   "obrazowanie": "RTG i TK klatki piersiowej; rezonans pokazuje struktury górnego otworu klatki przed operacją."
  },
  "slady": [
   "ból barku leczony miesiącami jak zwyrodnienie",
   "słabnący chwyt i zanik drobnych mięśni dłoni",
   "mrowienie po wewnętrznej stronie ramienia",
   "chrypka"
  ],
  "mylona_z": [
   "rozwarstwienie_szyjnej"
  ],
  "pulapki": [
   "brak kaszlu i duszności opóźnia rozpoznanie",
   "ból barku i ręki bywa leczony jako choroba stawu albo kręgosłupa szyjnego"
  ],
  "leczenie": {
   "dobre": [
    "zależnie od zaawansowania: chemioterapia z napromienianiem przed operacją, potem resekcja"
   ],
   "zle": [
    "długie leczenie „barku” bez zdjęcia klatki piersiowej"
   ]
  },
  "przebieg": "Rośnie miejscowo i nacieka splot ramienny, żebra i naczynia. Rokowanie poprawiło się, odkąd łączy się leczenie przedoperacyjne z operacją.",
  "ciekawostka": "Oko, dłoń i bark mogą chorować z powodu jednego miejsca: szczytu płuca, tuż pod obojczykiem.",
  "zrodla": [
   {
    "tytul": "Pancoast's Syndrome (C. Tidy)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2023-04-21",
    "url": "https://patient.info/doctor/history-examination/pancoasts-syndrome",
    "dostep": "2026-12-24"
   }
  ],
  "przy_lozku": []
 },
 {
  "id": "insulinoma",
  "nazwa": "Insulinoma (guz trzustki wydzielający insulinę)",
  "kategoria": "metaboliczne",
  "grupa": "metaboliczne",
  "skrot": "Rzadki guz komórek beta trzustki, który wydziela insulinę bez względu na poziom cukru. Na czczo daje niedocukrzenie: splątanie, zmianę zachowania, napady, utratę przytomności.",
  "objawy": [
   {
    "id": "splatanie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "poty_drzenie",
    "czestosc": "czesto",
    "od": "godziny"
   },
   {
    "id": "napady",
    "czestosc": "czasem",
    "od": "godziny"
   },
   {
    "id": "spiaczka",
    "czestosc": "rzadko",
    "od": "godziny"
   }
  ],
  "badania": {
   "krew": "W czasie objawów: niska glukoza przy wysokiej insulinie, peptydzie C i proinsulinie. Trzeba wykluczyć podaną insulinę.",
   "proba_glodowa": "48- lub 72-godzinna głodówka w szpitalu. Rozpoznaje triada Whipple’a: objawy na czczo, niska glukoza w czasie objawów, ustąpienie po cukrze.",
   "obrazowanie": "Ultrasonografia endoskopowa ma ponad 90% czułości; można też użyć PET. TK okazuje się mało przydatna."
  },
  "slady": [
   "napady tylko przed śniadaniem albo po opuszczonym posiłku",
   "poprawa po soku lub cukierku",
   "jedzenie w nocy"
  ],
  "mylona_z": [
   "padaczka",
   "zaburzenia_czynnosciowe",
   "tia",
   "psychoza",
   "upojenie_alkoholowe"
  ],
  "pulapki": [
   "w chwili badania cukier bywa prawidłowy",
   "insulina podana z zewnątrz daje podobny obraz, ale peptyd C jest niski",
   "objawy udają chorobę psychiczną albo neurologiczną"
  ],
  "leczenie": {
   "dobre": [
    "operacja: wyłuszczenie guzka lub usunięcie części trzustki",
    "diazoksyd, czasem oktreotyd, gdy hipoglikemia się utrzymuje"
   ],
   "zle": [
    "kolejne leki przeciwpadaczkowe bez zmierzenia glukozy w napadzie"
   ]
  },
  "przebieg": "Około 80% guzów jest pojedynczych, a tylko około 10% złośliwych. Operacja leczy mniej więcej dziewięciu na dziesięciu chorych.",
  "ciekawostka": "Podczas głodówki objawy pojawiają się w ciągu 48 godzin u 98% chorych, a u większości już w pierwszej dobie.",
  "zrodla": [
   {
    "tytul": "Insulinoma (B.M. Evers)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/insulinoma",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Hypoglycemia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   }
  ],
  "szkodzi": [
   {
    "id": "glod_bez_nadzoru",
    "b": "Głodówka bez nadzoru",
    "t": "Próbę głodową robi się w szpitalu, z pomiarami glukozy: objawy pojawiają się u niemal wszystkich chorych i mogą być ciężkie.",
    "zrodlo": "https://www.msdmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/insulinoma"
   }
  ],
  "nagle": [
   {
    "n": "Ciężka hipoglikemia",
    "t": "Splątanie, drgawki, śpiączka.",
    "rob": "Przytomnemu cukier doustnie. Nieprzytomnemu glukoza dożylnie, a bez dostępu glukagon. Nic do ust.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia"
   }
  ],
  "przy_lozku": [
   {
    "b": "eeg",
    "t": "Między napadami EEG może być prawidłowe; liczy się glukoza zmierzona w czasie objawów.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia",
    "obraz": {
     "typ": "eeg",
     "k": "norma"
    }
   },
   {
    "b": "rys",
    "t": "Między napadami rysunek jest prawidłowy. Przy niskim cukrze uwaga siada i ten sam chory nie skończy zegara.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 29
      },
      "zg": {
       "kolo": 0.15
      },
      "op": "Spirala płynna, zegar kompletny. Rysuje po śniadaniu, przytomna i zniecierpliwiona."
     }
    }
   }
  ]
 },
 {
  "id": "ophidascaris",
  "nazwa": "Larwa Ophidascaris robertsi w mózgu",
  "kategoria": "infekcje",
  "grupa": "infekcje",
  "skrot": "Nicień pytonów dywanowych z Australii. Człowiek może połknąć jaja z roślin zanieczyszczonych kałem węża, a larwa wędruje po narządach. Opisano jeden przypadek zajęcia mózgu u człowieka.",
  "objawy": [
   {
    "id": "zaburzenia_pamieci",
    "czestosc": "czesto",
    "od": "miesiace"
   },
   {
    "id": "apatia",
    "czestosc": "czasem",
    "od": "miesiace"
   }
  ],
  "badania": {
   "krew": "Eozynofilia, którą mogą maskować leki tłumiące odporność.",
   "obrazowanie": "W opisanym przypadku zmieniające się ogniska w płucach i wątrobie, potem jedna zmiana w płacie czołowym wzmacniająca się na brzegu.",
   "biopsja": "Usunięcie larwy podczas otwartej biopsji; gatunek potwierdziło badanie DNA."
  },
  "slady": [
   "dzikie rośliny znad jeziora, gdzie żyją pytony",
   "zmiany w narządach, które zmieniają miejsce",
   "eozynofilia bez przyczyny"
  ],
  "mylona_z": [
   "przerzuty_mozgu",
   "ropien_mozgu",
   "toksoplazmoza_mozgu",
   "neurocysticerkoza_solium"
  ],
  "pulapki": [
   "ujemne badania w kierunku częstszych pasożytów nie zamykają tematu",
   "kontakt z samym wężem nie jest potrzebny"
  ],
  "leczenie": {
   "dobre": [
    "operacyjne usunięcie larwy",
    "po zabiegu leki przeciwpasożytnicze i steroid w malejących dawkach"
   ],
   "zle": [
    "zwiększanie leczenia tłumiącego odporność bez wyjaśnienia zmiany w mózgu"
   ]
  },
  "przebieg": "Znany z jednego opisu. Pół roku po operacji objawy ze strony pamięci i nastroju zmniejszyły się, ale nie ustąpiły całkiem.",
  "ciekawostka": "Larwa wyjęta z mózgu miała 80 milimetrów, była czerwona i żywa.",
  "zrodla": [
   {
    "tytul": "Human Neural Larva Migrans Caused by Ophidascaris robertsi Ascarid (M.E. Hossain i wsp.)",
    "wydawca": "CDC, Emerging Infectious Diseases 2023;29(9)",
    "aktualizacja": "2023-09",
    "url": "https://wwwnc.cdc.gov/eid/article/29/9/23-0351_article",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Primary Adrenal Insufficiency (Addison Disease)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-adrenal-insufficiency-addison-disease",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "dostep": "2026-12-24"
   }
  ],
  "szkodzi": [
   {
    "id": "lp_bez_tk",
    "b": "Punkcja lędźwiowa bez obrazu głowy",
    "t": "Przy tarczy zastoinowej albo objawach ogniskowych najpierw TK lub MR: zmiana uciskająca mózg grozi wgłobieniem po nakłuciu.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture"
   }
  ],
  "nagle": [
   {
    "n": "Przełom nadnerczowy",
    "t": "Grozi choremu leczonemu długo steroidem, gdy lek zostanie nagle pominięty: spadek ciśnienia, wymioty, zapaść.",
    "rob": "Hydrokortyzon dożylnie od razu, bez czekania na wyniki, i szybkie płyny.",
    "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-adrenal-insufficiency-addison-disease"
   }
  ],
  "przy_lozku": [
   {
    "b": "rys",
    "t": "Zajęty płat czołowy: spirala dobra, ale planowanie zegara zawodzi.",
    "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
    "bed": {
     "rys": {
      "sp": {
       "seed": 61
      },
      "zg": {
       "uklad": "sciesk",
       "wsk": "zle",
       "kolo": 0.2
      },
      "op": "Spirala płynna. W zegarze cyfry stłoczone, wskazówki pokazują nie tę godzinę."
     }
    }
   }
  ]
 }
];
/* gdzie leży uszkodzenie: do mapy układu nerwowego i kartoteki hipotez */
window.GDZIE = {
 "tlenek_wegla": [
  "uklad"
 ],
 "neuroborelioza": [
  "nerwy",
  "ogon",
  "mozg"
 ],
 "kleszczowe_zapalenie_mozgu": [
  "mozg"
 ],
 "anty_nmdar": [
  "mozg"
 ],
 "wernicke": [
  "mozg",
  "pien"
 ],
 "wilson": [
  "mozg"
 ],
 "zakrzepica_zatok": [
  "mozg"
 ],
 "rozwarstwienie_szyjnej": [
  "mozg",
  "nerwy"
 ],
 "miastenia": [
  "zlacze"
 ],
 "botulizm": [
  "zlacze"
 ],
 "neurokila": [
  "mozg"
 ],
 "wodoglowie_normotensyjne": [
  "komory"
 ],
 "apopleksja_przysadki": [
  "przysadka"
 ],
 "neuralgia_trojdzielna": [
  "nerwy"
 ],
 "zespol_ogona_konskiego": [
  "ogon"
 ],
 "infekcja_wirusowa": [
  "uklad"
 ],
 "porazenie_bella": [
  "nerwy"
 ],
 "wirusowe_zapalenie_opon": [
  "mozg"
 ],
 "opryszczkowe_zapalenie_mozgu": [
  "mozg"
 ],
 "psychoza": [
  "mozg"
 ],
 "upojenie_alkoholowe": [
  "uklad",
  "mozg"
 ],
 "udar_pnia": [
  "pien"
 ],
 "udar_tetniczy": [
  "mozg"
 ],
 "guz_mozgu": [
  "mozg"
 ],
 "idiopatyczne_nadcisnienie": [
  "komory"
 ],
 "zapalenie_opon": [
  "mozg"
 ],
 "migrena": [
  "mozg"
 ],
 "klasterowy_bol_glowy": [
  "mozg"
 ],
 "guz_pancoasta": [
  "obwod"
 ],
 "guillain_barre": [
  "obwod"
 ],
 "porazenie_kleszczowe": [
  "obwod",
  "zlacze"
 ],
 "kryza_cholinergiczna": [
  "zlacze",
  "uklad"
 ],
 "otepienie_naczyniowe": [
  "mozg"
 ],
 "otepienie": [
  "mozg"
 ],
 "majaczenie": [
  "uklad"
 ],
 "drzenie_samoistne": [
  "mozg"
 ],
 "zapalenie_watroby": [
  "uklad"
 ],
 "krwotok_podpajeczynowkowy": [
  "mozg"
 ],
 "choroba_zeba": [
  "uklad"
 ],
 "rwa_kulszowa": [
  "ogon"
 ],
 "guz_kregoslupa": [
  "rdzen",
  "ogon"
 ],
 "neuropatia_obwodowa": [
  "obwod"
 ],
 "stwardnienie_rozsiane": [
  "mozg",
  "rdzen",
  "nerwy"
 ],
 "neurocysticerkoza_crassiceps": [
  "komory",
  "mozg"
 ],
 "neurocysticerkoza_solium": [
  "mozg",
  "komory"
 ],
 "bakteryjne_zapalenie_opon": [
  "mozg"
 ],
 "tia": [
  "mozg"
 ],
 "krwotok_srodmozgowy": [
  "mozg",
  "pien"
 ],
 "rcvs": [
  "mozg"
 ],
 "padaczka": [
  "mozg"
 ],
 "napieciowy_bol_glowy": [
  "mozg"
 ],
 "nmosd": [
  "nerwy",
  "rdzen"
 ],
 "adem": [
  "mozg",
  "rdzen"
 ],
 "poprzeczne_zapalenie_rdzenia": [
  "rdzen"
 ],
 "ropien_mozgu": [
  "mozg"
 ],
 "toksoplazmoza_mozgu": [
  "mozg"
 ],
 "ropien_nadtwardowkowy_kregoslupa": [
  "rdzen",
  "ogon"
 ],
 "otepienie_czolowo_skroniowe": [
  "mozg"
 ],
 "otepienie_lewy": [
  "mozg"
 ],
 "cidp": [
  "obwod"
 ],
 "mielopatia_szyjna": [
  "rdzen"
 ],
 "stenoza_ledzwiowa": [
  "ogon"
 ],
 "jamistosc_rdzenia": [
  "rdzen"
 ],
 "przewlekly_krwiak_podtwardowkowy": [
  "mozg"
 ],
 "hipoglikemia": [
  "uklad",
  "mozg"
 ],
 "niedobor_b12": [
  "rdzen",
  "obwod"
 ],
 "zaburzenia_czynnosciowe": [
  "mozg"
 ],
 "bppv": [
  "nerwy"
 ],
 "malformacja_tetniczo_zylna": [
  "mozg"
 ],
 "pres": [
  "mozg"
 ],
 "olbrzymiokomorkowe_tetnic": [
  "nerwy",
  "mozg"
 ],
 "zawal_rdzenia": [
  "rdzen"
 ],
 "stan_padaczkowy": [
  "mozg"
 ],
 "bol_z_naduzywania_lekow": [
  "mozg"
 ],
 "popunkcyjny_bol_glowy": [
  "komory"
 ],
 "limbiczne_zapalenie_mozgu": [
  "mozg"
 ],
 "gruzlicze_zapalenie_opon": [
  "mozg",
  "nerwy",
  "komory"
 ],
 "pml": [
  "mozg"
 ],
 "tezec": [
  "rdzen"
 ],
 "polio": [
  "rdzen"
 ],
 "wscieklizna": [
  "mozg"
 ],
 "parkinson": [
  "mozg"
 ],
 "psp": [
  "mozg",
  "pien"
 ],
 "msa": [
  "mozg",
  "pien"
 ],
 "huntington": [
  "mozg"
 ],
 "sla": [
  "mozg",
  "rdzen"
 ],
 "cjd": [
  "mozg"
 ],
 "zapalenie_miesni": [
  "obwod"
 ],
 "ucisk_rdzenia": [
  "rdzen"
 ],
 "glejak": [
  "mozg"
 ],
 "przerzuty_mozgu": [
  "mozg"
 ],
 "chloniak_oun": [
  "mozg",
  "komory"
 ],
 "encefalopatia_watrobowa": [
  "uklad",
  "mozg"
 ],
 "odstawienie_alkoholu": [
  "uklad",
  "mozg"
 ],
 "lambert_eaton": [
  "zlacze"
 ],
 "dystrofia_miotoniczna": [
  "obwod"
 ],
 "ciesn_nadgarstka": [
  "obwod"
 ],
 "porazenie_strzalkowego": [
  "obwod"
 ],
 "chiari": [
  "pien",
  "rdzen"
 ],
 "oponiak": [
  "mozg"
 ],
 "gruczolak_przysadki": [
  "przysadka"
 ],
 "nerwiak_przedsionkowy": [
  "nerwy",
  "pien"
 ],
 "wstrzasnienie_mozgu": [
  "mozg"
 ],
 "stluczenie_mozgu": [
  "mozg"
 ],
 "krwiak_nadtwardowkowy": [
  "mozg"
 ],
 "ostry_krwiak_podtwardowkowy": [
  "mozg"
 ],
 "dai": [
  "mozg",
  "pien"
 ],
 "hiponatremia": [
  "uklad",
  "mozg"
 ],
 "demielinizacja_osmotyczna": [
  "pien"
 ],
 "metanol": [
  "nerwy",
  "uklad"
 ],
 "olow": [
  "obwod",
  "mozg"
 ],
 "insulinoma": [
  "uklad"
 ],
 "ophidascaris": [
  "mozg"
 ]
};
