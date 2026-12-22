/* Neurosala: przypadki trybu detektywa (etap 14: rozmowy, wizyta domowa, dni dyżuru).
   Zwykły plik JS (gra działa bez serwera). Fikcyjni pacjenci, prawdziwe choroby z data/choroby.js.
   Dowód: {t, src, start?, obj? (id objawu z OBJAWY: relacja z bazy), za?[], pr?[] (hipotezy, za którymi / przeciw którym przemawia),
           zle_pr?[] (pułapka: przypięcie PRZECIW tej hipotezie to błąd), pul? (wyjaśnienie pułapki)}
   Osoba: {n, rola, start, w:{węzeł:{t, op:[{t, do, daje?, flag?, wym?}]}}, przedstaw:{dowód:{t, daje?, flag?}}, domysl}
   Wizyta: {img, hit, t, h, strefy:{nazwa_strefy:{n, t, daje?}}}
   Dni: {numer_dnia:{t, daje?[]}} — co dzieje się, gdy zaczyna się kolejny dzień dyżuru.
   Każdy przypadek ma `zrodla` z linkami, które naprawdę otwarto. */
window.PRZYPADKI_D = {
 "co": {
  "id": "co",
  "tytul": "Zima w bloku",
  "dz": "tlenek_wegla",
  "pacjent": {"n": "Teresa Malinowska", "wiek": 52},
  "intro": "Styczeń, wieczór. Teresę Malinowską (52 lata) przywiózł mąż. Od kilku dni boli ją głowa, dziś wymiotowała i nie wiedziała, jaki jest dzień. Lekarz rodzinny mówił o grypie. Pulsoksymetr pokazuje 99%.",
  "kruk": "Kruk nie patrzy na pacjentkę, tylko na jej męża. Ten co chwilę trze skronie i jest blady jak ściana. Kruk: „Grypa, która przychodzi parami. Ciekawe.”",
  "dowody": {
   "bol": {"t": "Ból głowy od kilku dni", "src": "objaw", "obj": "bol_glowy", "start": true},
   "wymioty": {"t": "Nudności i wymioty", "src": "objaw", "obj": "nudnosci_wymioty", "start": true},
   "splatanie": {"t": "Splątanie: nie wiedziała, jaki jest dzień", "src": "objaw", "obj": "splatanie", "start": true},
   "pulsoks": {"t": "Pulsoksymetr: saturacja 99%", "src": "badanie", "start": true, "zle_pr": ["tlenek_wegla"], "pul": "Zwykły pulsoksymetr nie odróżnia karboksyhemoglobiny od oksyhemoglobiny, więc w zatruciu tlenkiem węgla pokazuje fałszywie prawidłowy wynik."},
   "maz_bol": {"t": "Mąż też ma ból głowy od kilku dni", "src": "obserwacja Kruka", "start": true, "za": ["tlenek_wegla", "infekcja_wirusowa"]},
   "corka_bol": {"t": "Córka też ma bóle głowy i mdłości prawie codziennie", "src": "rozmowa: córka", "za": ["tlenek_wegla", "infekcja_wirusowa"]},
   "pies": {"t": "Pies od tygodni osowiały, śpi całymi dniami na dywaniku w łazience", "src": "rozmowa", "za": ["tlenek_wegla"]},
   "okno": {"t": "Okna uszczelnione na zimę", "src": "rozmowa: mąż", "za": ["tlenek_wegla"]},
   "majster": {"t": "Ojciec coś uszczelniał w łazience w listopadzie", "src": "rozmowa: córka", "za": ["tlenek_wegla"]},
   "sasiad": {"t": "W bloku nikt poza Malinowskimi nie choruje", "src": "rozmowa: sąsiad", "pr": ["infekcja_wirusowa"]},
   "kominiarz": {"t": "Kominiarz w październiku nie dostał się do mieszkania Malinowskich", "src": "rozmowa: sąsiad", "za": ["tlenek_wegla"]},
   "terma": {"t": "W łazience terma gazowa; naklejka z ostatniego przeglądu sprzed sześciu lat", "src": "wizyta domowa", "za": ["tlenek_wegla"]},
   "kratka": {"t": "Kratka wentylacyjna w łazience zaklejona taśmą i folią", "src": "wizyta domowa", "za": ["tlenek_wegla"]},
   "czujnik": {"t": "Czujnik tlenku węgla leży nierozpakowany w pudełku na pralce", "src": "wizyta domowa", "za": ["tlenek_wegla"]},
   "wyznanie": {"t": "Mąż przyznaje: zakleił kratkę w listopadzie, bo ciągnęło zimnem; od tamtej pory wszyscy „chorują”", "src": "rozmowa: mąż", "za": ["tlenek_wegla"]},
   "tlen": {"t": "Na tlenie z maski pacjentce szybko ustępuje ból głowy", "src": "obserwacja, dzień 2", "za": ["tlenek_wegla"]},
   "maz_omdl": {"t": "Mąż nocował w domu; rano zemdlał w łazience i przywiozła go karetka", "src": "dzień 2", "za": ["tlenek_wegla"], "pr": ["infekcja_wirusowa"]}
  },
  "osoby": {
   "maz": {
    "n": "Henryk Malinowski", "rola": "mąż, 55 lat", "start": "s",
    "w": {
     "s": {"t": "Panie doktorze, to grypa. Cała rodzina to ma, ja też mam łeb jak bania. Niech żonie dadzą coś na gorączkę i wracamy do domu.", "op": [
      {"t": "Od kiedy się źle czujecie?", "do": "od"},
      {"t": "Czym ogrzewacie mieszkanie?", "do": "piec"},
      {"t": "Macie w domu zwierzęta?", "do": "pies"},
      {"t": "Zmieniał pan coś ostatnio w mieszkaniu?", "do": "zmiany"}]},
     "od": {"t": "Od paru tygodni, odkąd przyszły mrozy. Raz lepiej, raz gorzej. Gorączki to właściwie nie było.", "op": [{"t": "Wróćmy do początku.", "do": "s"}]},
     "piec": {"t": "Kaloryfery z sieci. W łazience terma na gaz, do ciepłej wody. Działa, nie narzekam.", "op": [
      {"t": "Kiedy był przegląd termy?", "do": "przeglad"}, {"t": "Wróćmy do początku.", "do": "s"}]},
     "przeglad": {"t": "Przegląd? A bo ja wiem… Administracja przysyła jakieś kartki. Działa, to po co ruszać.", "op": [{"t": "Wróćmy do początku.", "do": "s"}]},
     "pies": {"t": "Psa, Kropkę. Też coś osowiała, ale ona już stara.", "op": [{"t": "Wróćmy do początku.", "do": "s"}], "daje": "pies"},
     "zmiany": {"t": "Nic takiego. Okna uszczelniłem na zimę, jak co roku. Nic więcej, słowo.", "op": [{"t": "Wróćmy do początku.", "do": "s"}], "daje": "okno"}
    },
    "przedstaw": {
     "kratka": {"t": "No dobrze… Zakleiłem tę kratkę w łazience w listopadzie. Ciągnęło od niej zimnem, żona marzła. Myślałem, że to tylko dziura w ścianie. To przez to?", "daje": "wyznanie"},
     "majster": {"t": "Córka gada. Uszczelniałem okna, mówiłem przecież. No, i coś tam w łazience też.", "daje": null},
     "czujnik": {"t": "Czujnik? Córka kupiła w promocji. Nie zdążyłem powiesić. Przecież nic nie śmierdzi."},
     "terma": {"t": "Działa przecież. No, przeglądu dawno nie było. Kominiarz nas nie zastał."},
     "kominiarz": {"t": "Nie zastał nas, to nie moja wina. Pracuję na zmiany."},
     "pulsoks": {"t": "No właśnie! Dziewięćdziesiąt dziewięć. Sami mówicie, że dobrze."}
    },
    "domysl": "Nie wiem, co mi pan tu pokazuje. Mówię przecież, że to grypa."
   },
   "corka": {
    "n": "Ola Malinowska", "rola": "córka, 16 lat", "start": "s",
    "w": {
     "s": {"t": "Mama nigdy tak nie miała. Ona nawet nie wiedziała, jaki jest dzień. Czy to coś poważnego?", "op": [
      {"t": "A ty jak się czujesz?", "do": "ja"},
      {"t": "Co się dzieje z waszym psem?", "do": "pies"},
      {"t": "Zmieniło się coś w domu, zanim zaczęliście chorować?", "do": "zmiany"},
      {"t": "Macie w domu czujnik czadu?", "do": "czujnik"}]},
     "ja": {"t": "Boli mnie głowa prawie codziennie, czasem mnie mdli. Myślałam, że to przez szkołę i klasówki.", "op": [{"t": "Rozumiem. Coś jeszcze?", "do": "s"}], "daje": "corka_bol"},
     "pies": {"t": "Kropka ciągle śpi na dywaniku w łazience, bo tam najcieplej. Nawet na spacer nie chce wychodzić.", "op": [{"t": "Rozumiem. Coś jeszcze?", "do": "s"}], "daje": "pies"},
     "zmiany": {"t": "Tata coś majstrował w łazience w listopadzie. Mówił, że uszczelnia, żeby nie wiało. Mama się cieszyła, że cieplej.", "op": [{"t": "Rozumiem. Coś jeszcze?", "do": "s"}], "daje": "majster"},
     "czujnik": {"t": "Kupiłam przed świętami w promocji! Tata miał go powiesić. Chyba dalej leży w pudełku.", "op": [{"t": "Rozumiem. Coś jeszcze?", "do": "s"}], "flag": "wie_czujnik"}
    },
    "przedstaw": {
     "kratka": {"t": "To ta kratka nad pralką? Pamiętam, tata ją zaklejał. Mówił, że ciągnie stamtąd zimnem."},
     "pulsoks": {"t": "Czyli z mamą jest dobrze? To czemu ona taka dziwna?"}
    },
    "domysl": "Nie wiem, przepraszam. Ja tylko chcę, żeby mama była zdrowa."
   },
   "sasiad": {
    "n": "Zdzisław Kołodziej", "rola": "sąsiad zza ściany, 70 lat", "start": "s",
    "w": {
     "s": {"t": "Ja tam w cudze sprawy się nie wtrącam. Mówię tylko, że ich pies wył kiedyś po nocach, a teraz cicho jak makiem zasiał.", "op": [
      {"t": "Choruje ktoś jeszcze w bloku?", "do": "grypa"},
      {"t": "Był ostatnio kominiarz albo przegląd gazu?", "do": "kominiarz"}]},
     "grypa": {"t": "Grypa? U mnie wszyscy zdrowi, na klatce też nikt nie kaszle. Tylko u Malinowskich ciągle ktoś leży.", "op": [{"t": "Dziękuję. Jeszcze jedno…", "do": "s"}], "daje": "sasiad"},
     "kominiarz": {"t": "Był w październiku, chodził po wszystkich mieszkaniach. U nich nikt nie otworzył, kartkę zostawił na drzwiach.", "op": [{"t": "Dziękuję. Jeszcze jedno…", "do": "s"}], "daje": "kominiarz"}
    },
    "przedstaw": {
     "kratka": {"t": "Zakleił kratkę? Panie, przecież to dla spalin z termy! U mnie kominiarz zawsze to sprawdza."}
    },
    "domysl": "A co ja mam o tym wiedzieć?"
   }
  },
  "wizyta": {
   "n": "Mieszkanie Malinowskich: łazienka", "img": "scene_home_bath", "hit": "scene_home_bath", "h": 2,
   "t": "Henryk Malinowski daje ci klucze. W łazience jest ciepło i duszno. Kliknij w przedmioty, które chcesz obejrzeć.",
   "strefy": {
    "terma": {"n": "terma gazowa", "t": "Terma gazowa do ciepłej wody. Na obudowie naklejka z przeglądu sprzed sześciu lat.", "daje": "terma"},
    "kratka": {"n": "kratka wentylacyjna", "t": "Kratka wentylacyjna pod sufitem, starannie zaklejona szarą taśmą i folią. Nic przez nią nie przechodzi.", "daje": "kratka"},
    "pies": {"n": "pies", "t": "Kropka śpi zwinięta na dywaniku. Ledwie unosi łeb, kiedy wchodzisz. W łazience jest jej najcieplej.", "daje": "pies"},
    "pudelko": {"n": "pudełko na pralce", "t": "W kartonie na pralce, między proszkami: nierozpakowany czujnik tlenku węgla, z ceną z przedświątecznej promocji.", "daje": "czujnik"},
    "okno": {"n": "okno", "t": "Małe okienko, uszczelnione pianką na zimę. Nie otwierane od tygodni.", "daje": "okno"},
    "wanna": {"n": "wanna", "t": "Zwykła wanna. Nic ciekawego, poza tym, że woda w niej grzeje się z termy."},
    "pralka": {"n": "pralka", "t": "Stara pralka. Na niej leży jakieś pudełko."},
    "lampa": {"n": "lampa", "t": "Żarówka pod sufitem, trochę przygaszona."}
   }
  },
  "dni": {
   "2": {"t": "Nowy dzień. Pani Teresa przespała noc z maską tlenową i rano jest wyraźnie lepiej. Za to o świcie karetka przywiozła jej męża.", "daje": ["tlen", "maz_omdl"]}
  },
  "zrodla": [
   {"tytul": "Carbon Monoxide Poisoning (G.F. O'Malley, R. O'Malley)", "wydawca": "MSD Manual Professional Edition", "aktualizacja": "2025-04", "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning", "dostep": "2026-12-22"},
   {"tytul": "Carbon Monoxide (CO) Poisoning Basics", "wydawca": "CDC", "aktualizacja": "2026-10-26", "url": "https://www.cdc.gov/carbon-monoxide/about/index.html", "dostep": "2026-12-23"}
  ]
 }
};
