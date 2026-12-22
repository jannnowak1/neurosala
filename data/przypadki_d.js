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
  "pacjent": {
   "n": "Teresa Malinowska",
   "wiek": 52,
   "img": "er_mid_f"
  },
  "intro": "Styczeń, wieczór. Teresę Malinowską (52 lata) przywiózł mąż. Od kilku dni boli ją głowa, dziś wymiotowała i nie wiedziała, jaki jest dzień. Lekarz rodzinny mówił o grypie. Pulsoksymetr pokazuje 99%.",
  "kruk": "Kruk nie patrzy na pacjentkę, tylko na jej męża. Ten co chwilę trze skronie i jest blady jak ściana. Kruk: „Grypa, która przychodzi parami. Ciekawe.”",
  "dowody": {
   "bol": {
    "t": "Ból głowy od kilku dni",
    "src": "objaw",
    "obj": "bol_glowy",
    "start": true
   },
   "wymioty": {
    "t": "Nudności i wymioty",
    "src": "objaw",
    "obj": "nudnosci_wymioty",
    "start": true
   },
   "splatanie": {
    "t": "Splątanie: nie wiedziała, jaki jest dzień",
    "src": "objaw",
    "obj": "splatanie",
    "start": true
   },
   "pulsoks": {
    "t": "Pulsoksymetr: saturacja 99%",
    "src": "badanie",
    "start": true,
    "zle_pr": [
     "tlenek_wegla"
    ],
    "pul": "Zwykły pulsoksymetr nie odróżnia karboksyhemoglobiny od oksyhemoglobiny, więc w zatruciu tlenkiem węgla pokazuje fałszywie prawidłowy wynik."
   },
   "maz_bol": {
    "t": "Mąż też ma ból głowy od kilku dni",
    "src": "obserwacja Kruka",
    "start": true,
    "za": [
     "tlenek_wegla",
     "infekcja_wirusowa"
    ]
   },
   "corka_bol": {
    "t": "Córka też ma bóle głowy i mdłości prawie codziennie",
    "src": "rozmowa: córka",
    "za": [
     "tlenek_wegla",
     "infekcja_wirusowa"
    ]
   },
   "pies": {
    "t": "Pies od tygodni osowiały, śpi całymi dniami na dywaniku w łazience",
    "src": "rozmowa",
    "za": [
     "tlenek_wegla"
    ]
   },
   "okno": {
    "t": "Okna uszczelnione na zimę",
    "src": "rozmowa: mąż",
    "za": [
     "tlenek_wegla"
    ]
   },
   "majster": {
    "t": "Ojciec coś uszczelniał w łazience w listopadzie",
    "src": "rozmowa: córka",
    "za": [
     "tlenek_wegla"
    ]
   },
   "sasiad": {
    "t": "W bloku nikt poza Malinowskimi nie choruje",
    "src": "rozmowa: sąsiad",
    "pr": [
     "infekcja_wirusowa"
    ]
   },
   "kominiarz": {
    "t": "Kominiarz w październiku nie dostał się do mieszkania Malinowskich",
    "src": "rozmowa: sąsiad",
    "za": [
     "tlenek_wegla"
    ]
   },
   "terma": {
    "t": "W łazience terma gazowa; naklejka z ostatniego przeglądu sprzed sześciu lat",
    "src": "wizyta domowa",
    "za": [
     "tlenek_wegla"
    ]
   },
   "kratka": {
    "t": "Kratka wentylacyjna w łazience zaklejona taśmą i folią",
    "src": "wizyta domowa",
    "za": [
     "tlenek_wegla"
    ]
   },
   "czujnik": {
    "t": "Czujnik tlenku węgla leży nierozpakowany w pudełku na pralce",
    "src": "wizyta domowa",
    "za": [
     "tlenek_wegla"
    ]
   },
   "wyznanie": {
    "t": "Mąż przyznaje: zakleił kratkę w listopadzie, bo ciągnęło zimnem; od tamtej pory wszyscy „chorują”",
    "src": "rozmowa: mąż",
    "za": [
     "tlenek_wegla"
    ]
   },
   "tlen": {
    "t": "Na tlenie z maski pacjentce szybko ustępuje ból głowy",
    "src": "obserwacja, dzień 2",
    "za": [
     "tlenek_wegla"
    ]
   },
   "maz_omdl": {
    "t": "Mąż nocował w domu; rano zemdlał w łazience i przywiozła go karetka",
    "src": "dzień 2",
    "za": [
     "tlenek_wegla"
    ],
    "pr": [
     "infekcja_wirusowa"
    ]
   },
   "pluca": {
    "t": "Osłuchowo płuca czyste, bez kaszlu",
    "src": "badanie przy łóżku",
    "pr": [
     "infekcja_wirusowa"
    ]
   },
   "zrenice_ok": {
    "t": "Źrenice równe, prawidłowo reagują",
    "src": "badanie przy łóżku"
   },
   "bez_goraczki": {
    "t": "Bez gorączki i bez sztywności karku",
    "src": "badanie przy łóżku",
    "pr": [
     "zapalenie_opon",
     "wirusowe_zapalenie_opon"
    ]
   },
   "cohb": {
    "t": "Karboksyhemoglobina w CO-oksymetrze wyraźnie podwyższona, w zakresie, w którym pojawia się splątanie",
    "src": "badanie krwi",
    "za": [
     "tlenek_wegla"
    ]
   },
   "gazometria": {
    "t": "Gazometria: wysycenie wyliczone prawidłowe, lekka kwasica metaboliczna",
    "src": "badanie krwi",
    "zle_pr": [
     "tlenek_wegla"
    ],
    "pul": "Wysycenie w gazometrii jest wyliczane z tlenu rozpuszczonego we krwi i nie zależy od karboksyhemoglobiny, więc nie wyklucza zatrucia."
   },
   "tk": {
    "t": "TK głowy bez zmian",
    "src": "obrazowanie",
    "pr": [
     "guz_mozgu",
     "udar_tetniczy"
    ]
   },
   "cohb_rodzina": {
    "t": "Mąż i córka też mają podwyższoną karboksyhemoglobinę",
    "src": "badanie krwi",
    "za": [
     "tlenek_wegla"
    ],
    "pr": [
     "infekcja_wirusowa"
    ]
   }
  },
  "osoby": {
   "maz": {
    "n": "Henryk Malinowski",
    "rola": "mąż, 55 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Panie doktorze, to grypa. Cała rodzina to ma, ja też mam łeb jak bania. Niech żonie dadzą coś na gorączkę i wracamy do domu.",
      "op": [
       {
        "t": "Od kiedy się źle czujecie?",
        "do": "od"
       },
       {
        "t": "Czym ogrzewacie mieszkanie?",
        "do": "piec"
       },
       {
        "t": "Macie w domu zwierzęta?",
        "do": "pies"
       },
       {
        "t": "Zmieniał pan coś ostatnio w mieszkaniu?",
        "do": "zmiany"
       }
      ]
     },
     "od": {
      "t": "Od paru tygodni, odkąd przyszły mrozy. Raz lepiej, raz gorzej. Gorączki to właściwie nie było.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "piec": {
      "t": "Kaloryfery z sieci. W łazience terma na gaz, do ciepłej wody. Działa, nie narzekam.",
      "op": [
       {
        "t": "Kiedy był przegląd termy?",
        "do": "przeglad"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "przeglad": {
      "t": "Przegląd? A bo ja wiem… Administracja przysyła jakieś kartki. Działa, to po co ruszać.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "pies": {
      "t": "Psa, Kropkę. Też coś osowiała, ale ona już stara.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "pies"
     },
     "zmiany": {
      "t": "Nic takiego. Okna uszczelniłem na zimę, jak co roku. Nic więcej, słowo.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "okno"
     }
    },
    "przedstaw": {
     "kratka": {
      "t": "No dobrze… Zakleiłem tę kratkę w łazience w listopadzie. Ciągnęło od niej zimnem, żona marzła. Myślałem, że to tylko dziura w ścianie. To przez to?",
      "daje": "wyznanie"
     },
     "majster": {
      "t": "Córka gada. Uszczelniałem okna, mówiłem przecież. No, i coś tam w łazience też.",
      "daje": null
     },
     "czujnik": {
      "t": "Czujnik? Córka kupiła w promocji. Nie zdążyłem powiesić. Przecież nic nie śmierdzi."
     },
     "terma": {
      "t": "Działa przecież. No, przeglądu dawno nie było. Kominiarz nas nie zastał."
     },
     "kominiarz": {
      "t": "Nie zastał nas, to nie moja wina. Pracuję na zmiany."
     },
     "pulsoks": {
      "t": "No właśnie! Dziewięćdziesiąt dziewięć. Sami mówicie, że dobrze."
     }
    },
    "domysl": "Nie wiem, co mi pan tu pokazuje. Mówię przecież, że to grypa."
   },
   "corka": {
    "n": "Ola Malinowska",
    "rola": "córka, 16 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Mama nigdy tak nie miała. Ona nawet nie wiedziała, jaki jest dzień. Czy to coś poważnego?",
      "op": [
       {
        "t": "A ty jak się czujesz?",
        "do": "ja"
       },
       {
        "t": "Co się dzieje z waszym psem?",
        "do": "pies"
       },
       {
        "t": "Zmieniło się coś w domu, zanim zaczęliście chorować?",
        "do": "zmiany"
       },
       {
        "t": "Macie w domu czujnik czadu?",
        "do": "czujnik"
       }
      ]
     },
     "ja": {
      "t": "Boli mnie głowa prawie codziennie, czasem mnie mdli. Myślałam, że to przez szkołę i klasówki.",
      "op": [
       {
        "t": "Rozumiem. Coś jeszcze?",
        "do": "s"
       }
      ],
      "daje": "corka_bol"
     },
     "pies": {
      "t": "Kropka ciągle śpi na dywaniku w łazience, bo tam najcieplej. Nawet na spacer nie chce wychodzić.",
      "op": [
       {
        "t": "Rozumiem. Coś jeszcze?",
        "do": "s"
       }
      ],
      "daje": "pies"
     },
     "zmiany": {
      "t": "Tata coś majstrował w łazience w listopadzie. Mówił, że uszczelnia, żeby nie wiało. Mama się cieszyła, że cieplej.",
      "op": [
       {
        "t": "Rozumiem. Coś jeszcze?",
        "do": "s"
       }
      ],
      "daje": "majster"
     },
     "czujnik": {
      "t": "Kupiłam przed świętami w promocji! Tata miał go powiesić. Chyba dalej leży w pudełku.",
      "op": [
       {
        "t": "Rozumiem. Coś jeszcze?",
        "do": "s"
       }
      ],
      "flag": "wie_czujnik"
     }
    },
    "przedstaw": {
     "kratka": {
      "t": "To ta kratka nad pralką? Pamiętam, tata ją zaklejał. Mówił, że ciągnie stamtąd zimnem."
     },
     "pulsoks": {
      "t": "Czyli z mamą jest dobrze? To czemu ona taka dziwna?"
     }
    },
    "domysl": "Nie wiem, przepraszam. Ja tylko chcę, żeby mama była zdrowa."
   },
   "sasiad": {
    "n": "Zdzisław Kołodziej",
    "rola": "sąsiad zza ściany, 70 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Ja tam w cudze sprawy się nie wtrącam. Mówię tylko, że ich pies wył kiedyś po nocach, a teraz cicho jak makiem zasiał.",
      "op": [
       {
        "t": "Choruje ktoś jeszcze w bloku?",
        "do": "grypa"
       },
       {
        "t": "Był ostatnio kominiarz albo przegląd gazu?",
        "do": "kominiarz"
       }
      ]
     },
     "grypa": {
      "t": "Grypa? U mnie wszyscy zdrowi, na klatce też nikt nie kaszle. Tylko u Malinowskich ciągle ktoś leży.",
      "op": [
       {
        "t": "Dziękuję. Jeszcze jedno…",
        "do": "s"
       }
      ],
      "daje": "sasiad"
     },
     "kominiarz": {
      "t": "Był w październiku, chodził po wszystkich mieszkaniach. U nich nikt nie otworzył, kartkę zostawił na drzwiach.",
      "op": [
       {
        "t": "Dziękuję. Jeszcze jedno…",
        "do": "s"
       }
      ],
      "daje": "kominiarz"
     }
    },
    "przedstaw": {
     "kratka": {
      "t": "Zakleił kratkę? Panie, przecież to dla spalin z termy! U mnie kominiarz zawsze to sprawdza."
     }
    },
    "domysl": "A co ja mam o tym wiedzieć?"
   }
  },
  "wizyta": {
   "n": "Mieszkanie Malinowskich: łazienka",
   "img": "scene_home_bath",
   "hit": "scene_home_bath",
   "h": 2,
   "t": "Henryk Malinowski daje ci klucze. W łazience jest ciepło i duszno. Kliknij w przedmioty, które chcesz obejrzeć.",
   "strefy": {
    "terma": {
     "n": "terma gazowa",
     "t": "Terma gazowa do ciepłej wody. Na obudowie naklejka z przeglądu sprzed sześciu lat.",
     "daje": "terma"
    },
    "kratka": {
     "n": "kratka wentylacyjna",
     "t": "Kratka wentylacyjna pod sufitem, starannie zaklejona szarą taśmą i folią. Nic przez nią nie przechodzi.",
     "daje": "kratka"
    },
    "pies": {
     "n": "pies",
     "t": "Kropka śpi zwinięta na dywaniku. Ledwie unosi łeb, kiedy wchodzisz. W łazience jest jej najcieplej.",
     "daje": "pies"
    },
    "pudelko": {
     "n": "pudełko na pralce",
     "t": "W kartonie na pralce, między proszkami: nierozpakowany czujnik tlenku węgla, z ceną z przedświątecznej promocji.",
     "daje": "czujnik"
    },
    "okno": {
     "n": "okno",
     "t": "Małe okienko, uszczelnione pianką na zimę. Nie otwierane od tygodni.",
     "daje": "okno"
    },
    "wanna": {
     "n": "wanna",
     "t": "Zwykła wanna. Nic ciekawego, poza tym, że woda w niej grzeje się z termy."
    },
    "pralka": {
     "n": "pralka",
     "t": "Stara pralka. Na niej leży jakieś pudełko."
    },
    "lampa": {
     "n": "lampa",
     "t": "Żarówka pod sufitem, trochę przygaszona."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Nowy dzień. Pani Teresa przespała noc z maską tlenową i rano jest wyraźnie lepiej. Za to o świcie karetka przywiozła jej męża.",
    "daje": [
     "tlen",
     "maz_omdl"
    ]
   },
   "3": {
    "t": "Trzeci dzień. Pani Teresa pyta, kiedy może wrócić do domu. Mąż chce ją zabrać już dziś."
   }
  },
  "zrodla": [
   {
    "tytul": "Carbon Monoxide Poisoning (G.F. O'Malley, R. O'Malley)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Carbon Monoxide (CO) Poisoning Basics",
    "wydawca": "CDC",
    "aktualizacja": "2026-10-26",
    "url": "https://www.cdc.gov/carbon-monoxide/about/index.html",
    "dostep": "2026-12-23"
   }
  ],
  "sub": "zimą cała rodzina „ma grypę”, a pulsoksymetr pokazuje 99%",
  "bed": {},
  "exam": {
   "glos:glowa": "Odpowiada wolno, myli dni tygodnia, ale wie, gdzie jest. Skarży się na ból całej głowy.",
   "reka:dlonP": "Siła w rękach prawidłowa i symetryczna.",
   "reka:dlonL": "Siła w rękach prawidłowa i symetryczna.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": {
    "t": "Płuca czyste, bez trzeszczeń i świstów. Nie kaszle. Tętno przyspieszone.",
    "daje": "pluca"
   },
   "latarka:oczy": {
    "t": "Źrenice równe, reagują na światło prawidłowo.",
    "daje": "zrenice_ok"
   },
   "reka:glowa": {
    "t": "Kark miękki. Czoło ciepłe, ale nie gorące: bez gorączki.",
    "daje": "bez_goraczki"
   }
  },
  "zlecenia": {
   "cohb": {
    "n": "Karboksyhemoglobina (CO-oksymetr)",
    "h": 1,
    "t": "Wyraźnie podwyższona: według MSD splątanie pojawia się zwykle powyżej 30%. Pulsoksymetr tego nie widzi.",
    "daje": "cohb"
   },
   "gaz": {
    "n": "Gazometria",
    "h": 1,
    "t": "Wysycenie wyliczone prawidłowe, lekka kwasica metaboliczna.",
    "daje": "gazometria"
   },
   "tk": {
    "n": "TK głowy",
    "h": 2,
    "t": "Bez zmian ogniskowych, bez krwawienia.",
    "daje": "tk"
   },
   "rodzina": {
    "n": "Karboksyhemoglobina u męża i córki",
    "h": 1,
    "t": "U obojga podwyższona.",
    "daje": "cohb_rodzina"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 2,
    "t": "Płyn przejrzysty, bez cech zapalenia. Badanie bez wskazań: chora nie ma gorączki ani sztywności karku.",
    "szkoda": 2
   }
  },
  "leczenie": [
   {
    "id": "tlen",
    "t": "100% tlen przez maskę z rezerwuarem",
    "ok": 1,
    "wyj": "Tlen skraca okres półtrwania tlenku węgla z około 4,5 godziny do około 1,5 godziny."
   },
   {
    "id": "zrodlo",
    "t": "Nikt nie wraca do mieszkania przed przeglądem termy i wentylacji; zawiadomić administrację",
    "ok": 1,
    "wyj": "Źródło gazu dalej jest w łazience. Bez odcięcia źródła rodzina zatruje się znowu."
   },
   {
    "id": "rodzina",
    "t": "Zbadać i leczyć męża i córkę",
    "ok": 1,
    "wyj": "Truli się tym samym powietrzem."
   },
   {
    "id": "hbo",
    "t": "Konsultacja w sprawie tlenoterapii hiperbarycznej (była splątana)",
    "ok": 1,
    "wyj": "Zaburzenia świadomości to jedno ze wskazań do rozważenia komory hiperbarycznej."
   },
   {
    "id": "czujnik",
    "t": "Zalecić czujnik tlenku węgla przy sypialniach",
    "ok": 0,
    "wyj": "Dobra rada na przyszłość."
   },
   {
    "id": "grypa",
    "t": "Leki przeciwgorączkowe i wypis z rozpoznaniem grypy",
    "ok": -1,
    "wyj": "To dokładnie ten błąd, który popełnił lekarz rodzinny. Chora wróciłaby do zatrutego mieszkania."
   },
   {
    "id": "abx",
    "t": "Antybiotyk na wszelki wypadek",
    "ok": -1,
    "wyj": "Nie ma zakażenia bakteryjnego. Antybiotyk niczego tu nie leczy."
   }
  ],
  "wymaga": [
   "cohb"
  ],
  "bedmap": {
   "Źrenice": "zrenice_ok"
  },
  "epilog": {
   "dobry": "Pani Teresa wychodzi po trzech dniach. Terma przeszła przegląd, kratkę odklejono, w łazience i przy sypialni wiszą czujniki. Henryk co tydzień przynosi Krukowi ciasto drożdżowe. Kruk twierdzi, że nie lubi ciasta drożdżowego, i zjada wszystko. Kropka znowu wyje po nocach; sąsiad jest zachwycony.",
   "zly": "Rodzina wraca do mieszkania, w którym nic się nie zmieniło. Po tygodniu karetka przywozi całą trójkę i psa w kocu. Kruk długo stoi przy oknie z termosem i nic nie mówi."
  }
 },
 "mg": {
  "id": "mg",
  "tytul": "Ostatni kurs",
  "sub": "kierowca autobusu, któremu wieczorem opadają powieki",
  "dz": "miastenia",
  "pacjent": {
   "n": "Marek Zawada",
   "wiek": 58,
   "img": "er_mid_m"
  },
  "intro": "Piątek, późny wieczór. Marka Zawadę (58 lat), kierowcę autobusu miejskiego, przywiózł kierownik zajezdni: na ostatnim kursie prawie wjechał w krawężnik. Pan Zawada twierdzi, że jest po prostu zmęczony. Widzi podwójnie i ma opadające powieki.",
  "kruk": "Kruk przygląda się, jak pan Zawada unosi brwi i odchyla głowę, żeby widzieć spod powiek. Kruk: „Patrzy pan na mnie jak spod daszka czapki. A czapki nie ma.”",
  "dowody": {
   "dipl": {
    "t": "Podwójne widzenie",
    "src": "objaw",
    "obj": "podwojne_widzenie",
    "start": true
   },
   "ptoza": {
    "t": "Opadające powieki; unosi brwi i odchyla głowę, żeby widzieć",
    "src": "obserwacja Kruka",
    "obj": "opadanie_powiek",
    "start": true
   },
   "wieczor": {
    "t": "Rano prawie nic, wieczorem coraz gorzej",
    "src": "rozmowa: kierownik",
    "za": [
     "miastenia"
    ],
    "start": true
   },
   "dysfagia": {
    "t": "Przy kolacji jedzenie staje mu w gardle; rano połyka normalnie",
    "src": "rozmowa: pacjent",
    "obj": "dysfagia"
   },
   "dyzartria": {
    "t": "Wieczorem mówi coraz bardziej przez nos",
    "src": "rozmowa: żona",
    "obj": "dyzartria"
   },
   "rece": {
    "t": "Przy wieszaniu prania ręce mu opadają, musi odpoczywać",
    "src": "rozmowa: żona",
    "obj": "oslabienie_proksymalne"
   },
   "jedno_oko": {
    "t": "Od jesieni prowadzi samochód z jednym okiem zamkniętym",
    "src": "rozmowa: żona",
    "za": [
     "miastenia"
    ],
    "pr": [
     "botulizm",
     "udar_pnia"
    ]
   },
   "od_jesieni": {
    "t": "Pacjent przyznaje: podwójnie widzi od jesieni, ukrywał to w pracy",
    "src": "rozmowa: pacjent",
    "za": [
     "miastenia"
    ],
    "pr": [
     "botulizm",
     "udar_pnia",
     "rozwarstwienie_szyjnej"
    ]
   },
   "po_grypie": {
    "t": "Po grypie w grudniu wyraźnie gorzej",
    "src": "rozmowa: pacjent",
    "za": [
     "miastenia"
    ]
   },
   "nikt_inny": {
    "t": "Nikt w domu nie choruje, choć wszyscy jedzą to samo",
    "src": "rozmowa: pacjent",
    "pr": [
     "botulizm"
    ]
   },
   "bez_bolu": {
    "t": "Nic go nie boli: ani szyja, ani głowa",
    "src": "rozmowa: pacjent",
    "pr": [
     "rozwarstwienie_szyjnej"
    ]
   },
   "zmiana": {
    "t": "Prosił w zajezdni o przeniesienie z wieczornych zmian na ranne",
    "src": "rozmowa: kierownik",
    "za": [
     "miastenia"
    ]
   },
   "galki": {
    "t": "Przy patrzeniu w lewo lewe oko nie odwodzi się do końca; widzi podwójnie",
    "src": "badanie przy łóżku",
    "obj": "porazenie_galek"
   },
   "meczliwosc": {
    "t": "Po minucie patrzenia w górę powieki opadają coraz niżej",
    "src": "badanie przy łóżku",
    "obj": "meczliwosc"
   },
   "lod": {
    "t": "Próba z lodem dodatnia: po 2 minutach powieka unosi się",
    "src": "badanie przy łóżku",
    "za": [
     "miastenia"
    ]
   },
   "zrenice": {
    "t": "Źrenice równe, reagują na światło prawidłowo",
    "src": "badanie przy łóżku",
    "pr": [
     "botulizm"
    ]
   },
   "odruchy": {
    "t": "Odruchy kolanowe żywe, symetryczne; czucie prawidłowe",
    "src": "badanie przy łóżku",
    "pr": [
     "guillain_barre"
    ]
   },
   "rece_bad": {
    "t": "Uniesione ręce po minucie zaczynają opadać, po odpoczynku siła wraca",
    "src": "badanie przy łóżku",
    "obj": "meczliwosc"
   },
   "achr": {
    "t": "Przeciwciała przeciw receptorowi acetylocholiny obecne",
    "src": "badanie krwi",
    "za": [
     "miastenia"
    ]
   },
   "emg": {
    "t": "EMG, stymulacja powtarzana 2–3 Hz: spadek amplitudy o ponad 10%",
    "src": "EMG",
    "za": [
     "miastenia"
    ]
   },
   "grasiczak": {
    "t": "TK klatki piersiowej: guz w śródpiersiu przednim, obraz pasuje do grasiczaka",
    "src": "obrazowanie",
    "za": [
     "miastenia"
    ]
   },
   "mr": {
    "t": "MR głowy: pień mózgu prawidłowy, bez ognisk",
    "src": "obrazowanie",
    "pr": [
     "udar_pnia"
    ]
   },
   "vc": {
    "t": "Pojemność życiowa przy łóżku prawidłowa",
    "src": "spirometria"
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Marek Zawada",
    "rola": "pacjent, 58 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Panie doktorze, ja jestem zmęczony i tyle. Dwadzieścia lat za kółkiem, oczy mają prawo się kleić. Od tygodnia tak mam, nie dłużej.",
      "op": [
       {
        "t": "Jak pan połyka?",
        "do": "polyk"
       },
       {
        "t": "Chorował pan ostatnio albo brał nowe leki?",
        "do": "grypa"
       },
       {
        "t": "Jadł pan domowe konserwy? Choruje ktoś jeszcze w domu?",
        "do": "konserwy"
       },
       {
        "t": "Boli pana szyja albo głowa?",
        "do": "bol"
       }
      ]
     },
     "polyk": {
      "t": "Rano normalnie. Przy kolacji czasem mi staje w gardle i muszę popić.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "dysfagia"
     },
     "grypa": {
      "t": "Grypa w grudniu. Leków żadnych nowych. Po tej grypie jakoś gorzej, to fakt.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "po_grypie"
     },
     "konserwy": {
      "t": "Żona robi ogórki i grzybki, jemy je od lat, wszyscy. I nikt nie choruje, tylko ja.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "nikt_inny"
     },
     "bol": {
      "t": "Nic mnie nie boli. Tylko te oczy.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "bez_bolu"
     }
    },
    "przedstaw": {
     "jedno_oko": {
      "t": "…No dobrze. Od jesieni. Jak zamknę jedno oko, to widzę normalnie. Nie mówiłem nikomu, bo by mnie odsunęli od jazdy, a do emerytury mam siedem lat.",
      "daje": "od_jesieni"
     },
     "zmiana": {
      "t": "Bo rano lepiej jeżdżę. Wieczorem to już nie to samo. Każdy by poprosił."
     },
     "lod": {
      "t": "Lód na oko? I lepiej widzę? To co to w ogóle jest?"
     }
    },
    "domysl": "Nie wiem, o co panu chodzi. Ja jestem po prostu zmęczony."
   },
   "zona": {
    "n": "Danuta Zawada",
    "rola": "żona",
    "start": "s",
    "w": {
     "s": {
      "t": "On nigdy nie narzeka. Jak już się dał przywieźć do szpitala, to znaczy, że jest źle.",
      "op": [
       {
        "t": "Co zauważyła pani w domu?",
        "do": "dom"
       },
       {
        "t": "Od kiedy to trwa?",
        "do": "od"
       },
       {
        "t": "Jak sobie radzi z codziennymi rzeczami?",
        "do": "rece"
       }
      ]
     },
     "dom": {
      "t": "Jak wraca z pracy, to oczy mu się kleją, a przy kolacji mówi coraz bardziej przez nos. Rano jest jak nowy.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "dyzartria"
     },
     "od": {
      "t": "Od jesieni. Widziałam, jak w samochodzie zamyka jedno oko. Mówił, że tak mu wygodniej.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "jedno_oko"
     },
     "rece": {
      "t": "Wiesza pranie i musi odpoczywać, ręce mu opadają. Kiedyś wieszał cały kosz za jednym razem.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "rece"
     }
    },
    "przedstaw": {
     "grasiczak": {
      "t": "Guz? Jaki guz? Przecież on tylko oczy… Panie doktorze, czy to rak?"
     }
    },
    "domysl": "Nie wiem, panie doktorze. Ja się na tym nie znam."
   },
   "kierownik": {
    "n": "Ryszard Bąk",
    "rola": "kierownik zajezdni",
    "start": "s",
    "w": {
     "s": {
      "t": "Najlepszy kierowca, jakiego mam. Zero wypadków przez dwadzieścia lat. A w piątek wieczorem prawie wjechał w krawężnik.",
      "op": [
       {
        "t": "O której to było?",
        "do": "pora"
       },
       {
        "t": "Zmieniło się coś w jego pracy?",
        "do": "zmiana"
       }
      ]
     },
     "pora": {
      "t": "Po dwudziestej, ostatni kurs. Rano jeździ jak zawsze, sprawdzałem na kamerach.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "wieczor"
     },
     "zmiana": {
      "t": "Od listopada prosi tylko o ranne zmiany. Myślałem, że chodzi o wnuki.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "zmiana"
     }
    },
    "przedstaw": {},
    "domysl": "Ja tam od autobusów jestem, nie od medycyny."
   }
  },
  "bed": {
   "oczy": {
    "opad": {
     "P": 0.3,
     "L": 0.2
    },
    "mecz": 0.8,
    "lod": true,
    "porazenie": {
     "oko": "L",
     "kier": "bok"
    }
   }
  },
  "exam": {
   "mlotek:kolanoP": {
    "t": "Odruch kolanowy żywy. Czucie na nogach prawidłowe.",
    "daje": "odruchy"
   },
   "mlotek:kolanoL": {
    "t": "Odruch kolanowy żywy. Czucie na nogach prawidłowe.",
    "daje": "odruchy"
   },
   "reka:dlonP": {
    "t": "Unosi ręce przed siebie. Po minucie zaczynają opadać; po krótkim odpoczynku siła wraca.",
    "daje": "rece_bad"
   },
   "reka:dlonL": {
    "t": "Unosi ręce przed siebie. Po minucie zaczynają opadać; po krótkim odpoczynku siła wraca.",
    "daje": "rece_bad"
   },
   "glos:glowa": {
    "t": "Liczy na głos do pięćdziesięciu. Pod koniec głos robi się nosowy i cichnie.",
    "daje": "dyzartria"
   },
   "steto:klatka": "Płuca czyste, oddech spokojny."
  },
  "bedmap": {
   "Ruchy gałek": {
    "nie odwodzi": "galki",
    "męczliwość": "meczliwosc"
   },
   "Próba z lodem": {
    "dodatnia": "lod"
   },
   "Źrenice": "zrenice"
  },
  "zlecenia": {
   "achr": {
    "n": "Przeciwciała anty-AChR",
    "h": 2,
    "t": "Obecne. Mają je chorzy z miastenią uogólnioną w 80–90%.",
    "daje": "achr"
   },
   "emg": {
    "n": "EMG ze stymulacją powtarzaną",
    "h": 2,
    "t": "Spadek amplitudy o ponad 10%. Pasuje do miastenii, choć EMG nie jest swoiste.",
    "daje": "emg"
   },
   "tkk": {
    "n": "TK klatki piersiowej",
    "h": 2,
    "t": "Guz w śródpiersiu przednim.",
    "daje": "grasiczak"
   },
   "mr": {
    "n": "MR głowy",
    "h": 3,
    "t": "Pień mózgu prawidłowy.",
    "daje": "mr"
   },
   "vc": {
    "n": "Pojemność życiowa (spirometria przy łóżku)",
    "h": 1,
    "t": "Prawidłowa. Trzeba ją powtarzać: w zaostrzeniu spada, zanim pojawi się niewydolność oddechowa.",
    "daje": "vc"
   },
   "toks": {
    "n": "Toksyna botulinowa",
    "h": 1,
    "t": "Badanie robią tylko wybrane laboratoria na zlecenie służb sanitarnych. Bez podejrzanego jedzenia i bez innych chorych sanepid odmawia."
   }
  },
  "leczenie": [
   {
    "id": "piry",
    "t": "Pirydostygmina",
    "ok": 1,
    "wyj": "Inhibitor cholinoesterazy łagodzi objawy."
   },
   {
    "id": "immuno",
    "t": "Leczenie immunosupresyjne",
    "ok": 1,
    "wyj": "Pirydostygmina leczy objawy, a nie chorobę."
   },
   {
    "id": "tymek",
    "t": "Tymektomia: skierować do torakochirurga",
    "ok": 1,
    "wyj": "Przy grasiczaku tymektomia jest wskazana u wszystkich chorych."
   },
   {
    "id": "vc",
    "t": "Powtarzać pojemność życiową, przy spadku OIOM",
    "ok": 0,
    "wyj": "Rozsądna ostrożność."
   },
   {
    "id": "anty",
    "t": "Antytoksyna botulinowa",
    "ok": -1,
    "wyj": "To nie botulizm: objawy trwają od jesieni, nikt inny nie choruje, źrenice reagują."
   },
   {
    "id": "amino",
    "t": "Antybiotyk aminoglikozydowy na resztki grypy",
    "ok": -1,
    "wyj": "Aminoglikozydy nasilają miastenię."
   },
   {
    "id": "mag",
    "t": "Siarczan magnezu",
    "ok": -1,
    "wyj": "Magnez nasila miastenię."
   }
  ],
  "wymaga": [
   "achr"
  ],
  "dni": {
   "2": {
    "t": "Nowy dzień. Rano pan Zawada widzi prawie normalnie i chce wracać do pracy. Wieczorem powieki znowu opadają, a przy kolacji krztusi się zupą."
   },
   "3": {
    "t": "Trzeci dzień. Pan Zawada pyta, czy może prowadzić. Żona płacze na korytarzu."
   }
  },
  "epilog": {
   "dobry": "Torakochirurdzy usuwają grasiczaka. Po kilku miesiącach leczenia pan Zawada znowu widzi pojedynczo. Do jazdy autobusem wraca dopiero wtedy, gdy pozwalają na to lekarze orzecznicy; na razie układa grafiki w zajezdni i, jak mówi kierownik, „układa je lepiej niż ja”. Kruk dostaje od niego miniaturowy autobus z napisem „Ostatni kurs”. Stawia go na szachownicy zamiast króla.",
   "zly": "Pan Zawada wychodzi bez właściwego leczenia. Po trzech tygodniach przy infekcji przestaje połykać i trafia na OIOM z przełomem miastenicznym. Kruk przychodzi do niego codziennie o czwartej rano i siedzi przy łóżku z termosem."
  },
  "zrodla": [
   {
    "tytul": "Myasthenia Gravis (A.M. Feldman)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Botulism (L.M. Bush, M.T. Vazquez-Pertejo)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism",
    "dostep": "2026-12-22"
   }
  ]
 },
 "nph": {
  "id": "nph",
  "tytul": "Stopy przyklejone do podłogi",
  "sub": "„Alzheimer” u 76-latka, który zaczął od upadków",
  "dz": "wodoglowie_normotensyjne",
  "pacjent": {
   "n": "Stanisław Wierzbicki",
   "wiek": 76,
   "img": "er_old_m"
  },
  "intro": "Poniedziałek rano. Stanisława Wierzbickiego (76 lat), emerytowanego stolarza, przywiozła córka po kolejnym upadku w kuchni. W karcie od lekarza rodzinnego: „podejrzenie choroby Alzheimera”. Córka chce tylko, żeby ktoś obejrzał mu głowę po upadku.",
  "kruk": "Kruk prosi pana Stanisława, żeby przeszedł się do okna. Patrzy na stopy: drobne kroki, podeszwy prawie nie odrywają się od podłogi, obrót na kilka razy. Kruk: „Pamięć nie ucieka z nóg. A tu wszystko zaczęło się od nóg.”",
  "dowody": {
   "chod": {
    "t": "Drobne, szurające kroki, stopy jakby przyklejone do podłogi",
    "src": "obserwacja Kruka",
    "obj": "chod_magnetyczny",
    "start": true
   },
   "upadki": {
    "t": "Kilka upadków w ostatnich miesiącach",
    "src": "skierowanie",
    "za": [
     "wodoglowie_normotensyjne"
    ],
    "start": true
   },
   "pamiec": {
    "t": "Gubi wątek, zapomina, co miał zrobić",
    "src": "skierowanie",
    "obj": "zaburzenia_wykonawcze",
    "start": true
   },
   "wiek": {
    "t": "Wiek 76 lat",
    "src": "karta",
    "za": [
     "wodoglowie_normotensyjne",
     "otepienie"
    ],
    "start": true
   },
   "najpierw_chod": {
    "t": "Najpierw zaczął gorzej chodzić, pamięć pogorszyła się później",
    "src": "rozmowa: córka",
    "za": [
     "wodoglowie_normotensyjne"
    ],
    "pr": [
     "otepienie"
    ]
   },
   "uraz": {
    "t": "Dwa lata temu spadł z drabiny, uraz głowy, kilka dni w szpitalu",
    "src": "rozmowa: żona",
    "za": [
     "wodoglowie_normotensyjne"
    ]
   },
   "noc": {
    "t": "W nocy dwa razy nie zdążył do toalety; prosił, żeby nie mówić córce",
    "src": "rozmowa: pielęgniarka",
    "obj": "nietrzymanie_moczu"
   },
   "pol_roku": {
    "t": "Żona przyznaje: nietrzymanie moczu od pół roku, ukrywane ze wstydu",
    "src": "rozmowa: żona",
    "obj": "nietrzymanie_moczu"
   },
   "stolarz": {
    "t": "Do zeszłej wiosny robił meble dla wnuków; przestał, bo „nogi nie słuchają”, nie ręce",
    "src": "rozmowa: córka",
    "za": [
     "wodoglowie_normotensyjne"
    ]
   },
   "majaczenie_nie": {
    "t": "Stan stały od miesięcy, bez wahań przytomności w ciągu dnia",
    "src": "rozmowa: pielęgniarka",
    "pr": [
     "majaczenie"
    ]
   },
   "magnet": {
    "t": "Chód magnetyczny: drobne, szurające kroki na szerokiej podstawie",
    "src": "badanie przy łóżku",
    "obj": "chod_magnetyczny"
   },
   "upust": {
    "t": "Test upustowy: 40 ml płynu upuszczone, ciśnienie otwarcia prawidłowe",
    "src": "punkcja lędźwiowa",
    "za": [
     "wodoglowie_normotensyjne"
    ]
   },
   "upust_plus": {
    "t": "Kilka godzin po upuście chód wyraźnie lepszy",
    "src": "badanie przy łóżku",
    "za": [
     "wodoglowie_normotensyjne"
    ],
    "pr": [
     "otepienie"
    ]
   },
   "tk": {
    "t": "TK głowy: komory poszerzone nieproporcjonalnie do zaniku kory, bruzdy na sklepistości ściśnięte",
    "src": "obrazowanie",
    "za": [
     "wodoglowie_normotensyjne"
    ]
   },
   "krwiak_nie": {
    "t": "TK głowy: bez krwiaka po upadku",
    "src": "obrazowanie"
   },
   "dno": {
    "t": "Dno oka: tarcze prawidłowe",
    "src": "badanie przy łóżku",
    "pr": [
     "idiopatyczne_nadcisnienie"
    ]
   }
  },
  "osoby": {
   "corka": {
    "n": "Ewa Wierzbicka-Nowak",
    "rola": "córka",
    "start": "s",
    "w": {
     "s": {
      "t": "Lekarz powiedział, że to Alzheimer i że nic się nie da zrobić. Ja tylko chcę, żeby ktoś obejrzał mu głowę po tym upadku.",
      "op": [
       {
        "t": "Co było pierwsze: kłopoty z pamięcią czy z chodzeniem?",
        "do": "pierw"
       },
       {
        "t": "Czym się zajmował, zanim zachorował?",
        "do": "praca"
       },
       {
        "t": "Czy ma kłopoty z trzymaniem moczu?",
        "do": "mocz"
       }
      ]
     },
     "pierw": {
      "t": "Z chodzeniem. Zaczął się potykać jakieś półtora roku temu. Pamięć dopiero od jesieni, i to nie tak, jak u babci, która nas nie poznawała.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "najpierw_chod"
     },
     "praca": {
      "t": "Stolarz. Do zeszłej wiosny robił wnukom meble. Przestał, bo mówił, że nogi go nie słuchają. Ręce miał pewne do końca.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "stolarz"
     },
     "mocz": {
      "t": "Nie, skąd. Mama by mi powiedziała.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "noc": {
      "t": "W nocy? Nie zdążył? Mama nic nie mówiła… Może pan zapyta mamę, bo ja już nic nie wiem."
     },
     "tk": {
      "t": "Czyli to nie Alzheimer? To da się leczyć?"
     }
    },
    "domysl": "Nie wiem, panie doktorze."
   },
   "zona": {
    "n": "Halina Wierzbicka",
    "rola": "żona, 74 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Staś jest zdrowy jak koń, tylko nogi mu się plączą. Żadnych operacji, on ma swoje lata.",
      "op": [
       {
        "t": "Miał kiedyś uraz głowy albo zapalenie opon?",
        "do": "uraz"
       },
       {
        "t": "Jak sobie radzi w nocy? Z toaletą?",
        "do": "noc"
       }
      ]
     },
     "uraz": {
      "t": "Dwa lata temu spadł z drabiny w warsztacie. Uderzył się w głowę, leżał kilka dni w szpitalu. Ale wyszedł o własnych siłach.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "uraz"
     },
     "noc": {
      "t": "Wszystko w porządku. Czasem wstaje, jak każdy w tym wieku.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "noc": {
      "t": "…Siostra panu powiedziała. No tak. Od pół roku. Wstydził się, to kupowałam mu pieluchy w aptece na drugim końcu miasta, żeby nikt nie widział. Córce nie mówiliśmy.",
      "daje": "pol_roku"
     },
     "upust_plus": {
      "t": "Widziałam, jak szedł do okna. Pierwszy raz od roku nie trzymał się ściany. To co z tą operacją?"
     }
    },
    "domysl": "Nic o tym nie wiem."
   },
   "siostra": {
    "n": "Grażyna Lis-Kowalczyk",
    "rola": "pielęgniarka oddziałowa",
    "start": "s",
    "w": {
     "s": {
      "t": "Ciasteczko, doktorze? Mam w szufladzie, tylko nikomu ani słowa. A pan Stanisław to bardzo kulturalny pan.",
      "op": [
       {
        "t": "Jak minęła noc?",
        "do": "noc"
       },
       {
        "t": "Czy w ciągu dnia jest raz przytomniejszy, raz mniej?",
        "do": "wahania"
       }
      ]
     },
     "noc": {
      "t": "Dwa razy nie zdążył do toalety. Przebrałam go po cichu, prosił, żeby córce nie mówić. Wstydził się jak dziecko.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "noc"
     },
     "wahania": {
      "t": "Nie, cały czas taki sam. Spokojny, trochę zagubiony, ale orientuje się, że jest w szpitalu.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "majaczenie_nie"
     }
    },
    "przedstaw": {},
    "domysl": "To już pytanie do lekarzy, doktorze. Ciasteczko?"
   }
  },
  "bed": {
   "mozdzek": {
    "chod": "magnetyczny",
    "romberg": false
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": true
   }
  },
  "exam": {
   "glos:glowa": "Wie, jak się nazywa i że jest w szpitalu. Liczy wolno, gubi się przy odejmowaniu.",
   "reka:dlonP": "Siła w rękach dobra, ruchy precyzyjne.",
   "reka:dlonL": "Siła w rękach dobra, ruchy precyzyjne.",
   "mlotek:kolanoP": "Odruchy kolanowe żywe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe żywe, symetryczne.",
   "reka:glowa": "Na potylicy mały siniak po upadku. Bez rany."
  },
  "bedmap": {
   "Chód": {
    "magnetyczny": "magnet",
    "Po upuście": "upust_plus"
   },
   "Test upustowy": "upust",
   "Dno oka": "dno",
   "Punkcja lędźwiowa": "upust"
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy",
    "h": 2,
    "t": "Bez krwiaka po upadku. Komory poszerzone nieproporcjonalnie do zaniku kory, bruzdy na sklepistości ściśnięte, szczeliny Sylwiusza poszerzone. Obraz wspiera rozpoznanie, ale nie jest swoisty.",
    "daje": [
     "krwiak_nie",
     "tk"
    ]
   },
   "testy": {
    "n": "Krótki test poznawczy",
    "h": 1,
    "t": "Najsłabiej wypada planowanie i uwaga."
   },
   "lab": {
    "n": "Podstawowe badania krwi",
    "h": 1,
    "t": "Bez istotnych odchyleń."
   }
  },
  "leczenie": [
   {
    "id": "vp",
    "t": "Zastawka komorowo-otrzewnowa",
    "ok": 1,
    "op": true,
    "wyj": "To jedyne leczenie, które może przywrócić chód i trzymanie moczu."
   },
   {
    "id": "rehab",
    "t": "Rehabilitacja chodu i ocena ryzyka upadków",
    "ok": 0,
    "wyj": "Przyda się po operacji."
   },
   {
    "id": "alz",
    "t": "Wypis z rozpoznaniem choroby Alzheimera i lekami przeciw otępieniu",
    "ok": -1,
    "wyj": "Objawy zaczęły się od chodu, a test upustowy dał poprawę. To nie jest otępienie, które trzeba tylko przyjąć do wiadomości."
   },
   {
    "id": "rezyg",
    "t": "Rezygnacja z zastawki, bo zaraz po upuście nie było poprawy",
    "ok": -1,
    "wyj": "Poprawę po upuście ocenia się po kilku godzinach, nie od razu."
   },
   {
    "id": "dom",
    "t": "Skierowanie do domu opieki bez dalszej diagnostyki",
    "ok": -1,
    "wyj": "Wodogłowie normotensyjne to jedna z niewielu odwracalnych przyczyn takich objawów."
   }
  ],
  "wymaga": [
   "tk",
   "upust_plus"
  ],
  "operacja": {
   "n": "Zastawka komorowo-otrzewnowa",
   "kroki": [
    "Pan Stanisław podpisuje zgodę. Pani Halina trzyma go za rękę i mówi, że „jakby co, to ona go będzie woziła na wózku do końca świata”.",
    "Neurochirurg wprowadza cewnik przez niewielki otwór w czaszce do komory bocznej mózgu.",
    "Cewnik łączy z zastawką ukrytą pod skórą. Zastawka przepuszcza nadmiar płynu, ale nie za dużo.",
    "Drugi koniec drenu, przeprowadzony pod skórą, trafia do jamy brzusznej, gdzie płyn się wchłania.",
    "Pan Stanisław budzi się i pyta, czy może już iść do warsztatu. (Ręczne wykonanie tej operacji dojdzie w etapie 16.)"
   ]
  },
  "dni": {
   "2": {
    "t": "Nowy dzień. Pan Stanisław w nocy znowu nie zdążył do toalety. Córka pyta, kiedy może go zabrać do domu."
   }
  },
  "epilog": {
   "dobry": "Po zastawce pan Stanisław chodzi coraz pewniej, a nietrzymanie moczu ustępuje. Pamięć poprawia się mniej, ale wnuki dostają na urodziny nową półkę na książki. Krzywą, jak mówi pani Halina, ale z sercem. Kruk dostaje drewnianą figurkę skoczka szachowego i od tej pory gra tylko nią.",
   "zly": "Pan Stanisław trafia do domu opieki z rozpoznaniem choroby Alzheimera. Po roku już nie chodzi. Kruk przypadkiem widzi jego nazwisko w archiwum klisz i długo patrzy na poszerzone komory, których nikt nie opisał."
  },
  "zrodla": [
   {
    "tytul": "Normal Pressure Hydrocephalus (J. Huang)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus",
    "dostep": "2026-12-22"
   }
  ]
 }
};
