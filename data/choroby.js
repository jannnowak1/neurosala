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
 "lhermitte": "prąd wzdłuż kręgosłupa przy pochyleniu głowy"
};

/* Rozpoznania, z którymi mylone są choroby z bazy, a które nie mają (jeszcze) własnego rekordu. */
window.CHOROBY_INNE = {
 "tia": "Przemijający napad niedokrwienny (TIA)",
 "krwotok_srodmozgowy": "Krwotok śródmózgowy",
 "rcvs": "Zespół odwracalnego skurczu naczyń mózgowych (RCVS)",
 "padaczka": "Padaczka i napady padaczkowe",
 "napieciowy_bol_glowy": "Napięciowy ból głowy",
 "nmosd": "Choroby ze spektrum NMO (NMOSD)",
 "adem": "Ostre rozsiane zapalenie mózgu i rdzenia (ADEM)",
 "poprzeczne_zapalenie_rdzenia": "Ostre poprzeczne zapalenie rdzenia",
 "opryszczkowe_zapalenie_mozgu": "Opryszczkowe zapalenie mózgu",
 "ropien_mozgu": "Ropień mózgu",
 "toksoplazmoza_mozgu": "Toksoplazmoza mózgu",
 "ropien_nadtwardowkowy_kregoslupa": "Ropień nadtwardówkowy kręgosłupa",
 "otepienie_czolowo_skroniowe": "Otępienie czołowo-skroniowe",
 "otepienie_lewy": "Otępienie z ciałami Lewy’ego",
 "drzenie_samoistne": "Drżenie samoistne",
 "cidp": "Przewlekła zapalna polineuropatia demielinizacyjna (CIDP)",
 "porazenie_bella": "Samoistne porażenie nerwu twarzowego (Bella)",
 "mielopatia_szyjna": "Mielopatia szyjna",
 "stenoza_ledzwiowa": "Stenoza kanału lędźwiowego",
 "jamistosc_rdzenia": "Jamistość rdzenia",
 "przewlekly_krwiak_podtwardowkowy": "Przewlekły krwiak podtwardówkowy",
 "hipoglikemia": "Hipoglikemia",
 "niedobor_b12": "Niedobór witaminy B12 (zwyrodnienie sznurowe rdzenia)",
 "upojenie_alkoholowe": "Upojenie alkoholowe",
 "zaburzenia_czynnosciowe": "Czynnościowe zaburzenia neurologiczne",
 "psychoza": "Pierwotne zaburzenie psychiczne (psychoza)",
 "bppv": "Łagodne położeniowe zawroty głowy (BPPV)",
 "guz_pancoasta": "Guz szczytu płuca (Pancoasta)",
 "kryza_cholinergiczna": "Przełom cholinergiczny",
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
  "ciekawostka": "Wystarczy jeden kleszcz, ale musi żerować kilka dni. Na początku w jego ślinie toksyny jeszcze nie ma.",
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
  "ciekawostka": "Ból nocny tłumaczy się dobowym rytmem kortyzolu: nad ranem naturalna ochrona przeciwzapalna jest najsłabsza.",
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
 }
];
/* gdzie leży uszkodzenie: do mapy układu nerwowego i kartoteki hipotez */
window.GDZIE = {"tlenek_wegla": ["uklad"], "neuroborelioza": ["nerwy", "ogon", "mozg"], "kleszczowe_zapalenie_mozgu": ["mozg"], "anty_nmdar": ["mozg"], "wernicke": ["mozg", "pien"], "wilson": ["mozg"], "zakrzepica_zatok": ["mozg"], "rozwarstwienie_szyjnej": ["mozg", "nerwy"], "miastenia": ["zlacze"], "botulizm": ["zlacze"], "neurokila": ["mozg"], "wodoglowie_normotensyjne": ["komory"], "apopleksja_przysadki": ["przysadka"], "neuralgia_trojdzielna": ["nerwy"], "zespol_ogona_konskiego": ["ogon"], "infekcja_wirusowa": ["uklad"], "porazenie_bella": ["nerwy"], "wirusowe_zapalenie_opon": ["mozg"], "opryszczkowe_zapalenie_mozgu": ["mozg"], "psychoza": ["mozg"], "upojenie_alkoholowe": ["uklad"], "udar_pnia": ["pien"], "udar_tetniczy": ["mozg"], "guz_mozgu": ["mozg"], "idiopatyczne_nadcisnienie": ["komory"], "zapalenie_opon": ["mozg"], "migrena": ["mozg"], "klasterowy_bol_glowy": ["mozg"], "guz_pancoasta": ["obwod"], "guillain_barre": ["obwod"], "porazenie_kleszczowe": ["obwod", "zlacze"], "kryza_cholinergiczna": ["zlacze"], "otepienie_naczyniowe": ["mozg"], "otepienie": ["mozg"], "majaczenie": ["uklad"], "drzenie_samoistne": ["mozg"], "zapalenie_watroby": ["uklad"], "krwotok_podpajeczynowkowy": ["mozg"], "choroba_zeba": ["uklad"], "rwa_kulszowa": ["ogon"], "guz_kregoslupa": ["rdzen", "ogon"], "neuropatia_obwodowa": ["obwod"], "stwardnienie_rozsiane": ["mozg", "rdzen", "nerwy"], "neurocysticerkoza_crassiceps": ["komory", "mozg"], "neurocysticerkoza_solium": ["mozg", "komory"], "bakteryjne_zapalenie_opon": ["mozg"], "tia": ["mozg"], "krwotok_srodmozgowy": ["mozg"], "rcvs": ["mozg"], "padaczka": ["mozg"], "napieciowy_bol_glowy": ["mozg"], "nmosd": ["mozg"], "adem": ["mozg"], "poprzeczne_zapalenie_rdzenia": ["mozg"], "ropien_mozgu": ["mozg"], "toksoplazmoza_mozgu": ["mozg"], "ropien_nadtwardowkowy_kregoslupa": ["mozg"], "otepienie_czolowo_skroniowe": ["mozg"], "otepienie_lewy": ["mozg"], "cidp": ["mozg"], "mielopatia_szyjna": ["mozg"], "stenoza_ledzwiowa": ["mozg"], "jamistosc_rdzenia": ["mozg"], "przewlekly_krwiak_podtwardowkowy": ["mozg"], "hipoglikemia": ["mozg"], "niedobor_b12": ["mozg"], "zaburzenia_czynnosciowe": ["mozg"], "bppv": ["mozg"]};
