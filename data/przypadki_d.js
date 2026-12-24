/* Neurosala: przypadki trybu detektywa (etap 14: rozmowy, wizyta domowa, dni dyżuru).
   Zwykły plik JS (gra działa bez serwera). Fikcyjni pacjenci, prawdziwe choroby z data/choroby.js.
   Dowód: {t, src, start?, obj? (id objawu z OBJAWY: relacja z bazy), za?[], pr?[] (hipotezy, za którymi / przeciw którym przemawia),
           zle_pr?[] (pułapka: przypięcie PRZECIW tej hipotezie to błąd), pul? (wyjaśnienie pułapki)}
   Osoba: {n, rola, start, w:{węzeł:{t, op:[{t, do, daje?, flag?, wym?}]}}, przedstaw:{dowód:{t, daje?, flag?}}, domysl}
   Wizyta: {img, hit, t, h, strefy:{nazwa_strefy:{n, t, daje?}}}
   Dni: {numer_dnia:{t, daje?[]}} — co dzieje się, gdy zaczyna się kolejny dzień dyżuru.
   Każdy przypadek ma `zrodla` z linkami, które naprawdę otwarto. */
window.PRZYPADKI_D = {
 "ces": {
  "id": "ces",
  "tytul": "Zwykły korzonek",
  "sub": "„tylko kręgosłup”, ale nie czuje papieru toaletowego",
  "dz": "zespol_ogona_konskiego",
  "pilne": 1,
  "pacjent": {
   "n": "Tomasz Michalak",
   "wiek": 44,
   "img": "er_mid_m"
  },
  "intro": "Niedziela rano. Tomasza Michalaka (44 lata), magazyniera, przywiózł brat. Od tygodni boli go krzyż, ma znaną przepuklinę krążka; lekarz rodzinny dał leki przeciwbólowe. Od piątku bolą i drętwieją obie nogi. Pan Tomasz chce tylko silniejszego zastrzyku i do domu.",
  "kruk": "Kruk patrzy, jak pan Tomasz siada: bokiem, sztywno, jakby siedzenie było nie jego. Brat co pół godziny pyta o toaletę. Pan Tomasz ani razu. Kruk: „Zastrzyk? Najpierw porozmawiajmy o rzeczach, o których się nie rozmawia.”",
  "dowody": {
   "krzyz": {
    "t": "Ból krzyża od tygodni",
    "src": "objaw",
    "obj": "bol_krzyza",
    "start": true
   },
   "obie": {
    "t": "Od piątku ból i drętwienie obu nóg",
    "src": "objaw",
    "obj": "bole_korzeniowe",
    "za": [
     "zespol_ogona_konskiego"
    ],
    "start": true
   },
   "dysk": {
    "t": "Znana przepuklina krążka L4/L5 w rezonansie sprzed pół roku",
    "src": "dokumentacja",
    "za": [
     "zespol_ogona_konskiego",
     "rwa_kulszowa"
    ],
    "start": true
   },
   "paleta": {
    "t": "W piątek dźwigał paletę, „coś strzeliło”, od tego czasu obie nogi",
    "src": "rozmowa: pacjent",
    "za": [
     "zespol_ogona_konskiego"
    ]
   },
   "toaleta": {
    "t": "Od wczoraj co chwilę idzie do łazienki i wraca po sekundzie",
    "src": "rozmowa: brat"
   },
   "stopy": {
    "t": "Potknął się na schodach: „stopy jak z waty”",
    "src": "rozmowa: brat",
    "za": [
     "zespol_ogona_konskiego"
    ]
   },
   "mocz": {
    "t": "Od wczoraj nie może zacząć oddawać moczu; nie boli",
    "src": "rozmowa: pacjent",
    "obj": "zatrzymanie_moczu",
    "za": [
     "zespol_ogona_konskiego"
    ],
    "pr": [
     "rwa_kulszowa"
    ]
   },
   "papier": {
    "t": "Żona: mówił, że nie czuje papieru toaletowego",
    "src": "rozmowa: żona"
   },
   "krocze": {
    "t": "Przyznaje: nie czuje krocza ani pośladków",
    "src": "rozmowa: pacjent",
    "obj": "znieczulenie_siodlowe",
    "za": [
     "zespol_ogona_konskiego"
    ],
    "pr": [
     "rwa_kulszowa"
    ]
   },
   "siodlo": {
    "t": "Czucie zniesione w okolicy krocza i po wewnętrznej stronie ud",
    "src": "badanie przy łóżku",
    "obj": "znieczulenie_siodlowe",
    "za": [
     "zespol_ogona_konskiego"
    ],
    "pr": [
     "rwa_kulszowa",
     "neuropatia_obwodowa"
    ]
   },
   "skokowe": {
    "t": "Odruchy skokowe zniesione obustronnie, bez objawu Babińskiego",
    "src": "badanie przy łóżku",
    "za": [
     "zespol_ogona_konskiego"
    ],
    "pr": [
     "stwardnienie_rozsiane"
    ]
   },
   "zwieracz": {
    "t": "Per rectum: obniżone napięcie zwieracza i czucie wokół odbytu",
    "src": "badanie przy łóżku",
    "za": [
     "zespol_ogona_konskiego"
    ]
   },
   "retencja": {
    "t": "Z cewnika wypływa duża ilość moczu; nie czuł, że pęcherz jest pełny",
    "src": "cewnikowanie",
    "obj": "zatrzymanie_moczu",
    "za": [
     "zespol_ogona_konskiego"
    ]
   },
   "mr": {
    "t": "MR: duży centralny wypadnięty krążek L4/L5 wypełnia kanał i uciska korzenie ogona końskiego",
    "src": "obrazowanie",
    "za": [
     "zespol_ogona_konskiego"
    ],
    "pr": [
     "guz_kregoslupa",
     "neuroborelioza"
    ]
   },
   "rtg": {
    "t": "RTG: obniżona przestrzeń L4/L5; krążka i korzeni na zdjęciu nie widać",
    "src": "obrazowanie",
    "zle_pr": [
     "zespol_ogona_konskiego"
    ],
    "pul": "Zwykłe zdjęcie nie pokazuje krążka ani korzeni. Zespół ogona końskiego wyklucza tylko rezonans."
   },
   "gorsze": {
    "t": "Poniedziałek: nie czuje obu pośladków, stopy słabsze",
    "src": "dyżur",
    "za": [
     "zespol_ogona_konskiego"
    ]
   },
   "zaleganie": {
    "t": "USG po próbie oddania moczu: pęcherz pełny, duże zaleganie",
    "src": "badanie przy łóżku",
    "za": [
     "zespol_ogona_konskiego"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Tomasz Michalak",
    "rola": "pacjent, 44 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Panie doktorze, to tylko korzonki. Dajcie mi coś mocniejszego, jutro mam zmianę.",
      "op": [
       {
        "t": "Kiedy się pogorszyło?",
        "do": "kiedy"
       },
       {
        "t": "Jak pan oddaje mocz?",
        "do": "mocz"
       },
       {
        "t": "Czy coś pan czuje inaczej niż zwykle?",
        "do": "czucie"
       }
      ]
     },
     "kiedy": {
      "t": "W piątek dźwigałem paletę, coś strzeliło. Od tamtej pory obie nogi.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "paleta"
     },
     "mocz": {
      "t": "Normalnie. Wszystko normalnie.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     },
     "czucie": {
      "t": "Nie. Nogi bolą, i tyle.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "toaleta": {
      "t": "…No dobrze. Od wczoraj wieczór nie mogę zacząć. Stoję i nic. Nie boli, tylko nic.",
      "daje": "mocz"
     },
     "papier": {
      "t": "Powiedziała panu? Cholera. Tak. Nie czuję papieru. Ani tam, ani pośladków. Jakbym siedział na cudzym ciele.",
      "daje": "krocze"
     }
    },
    "domysl": "Nie wiem, o co panu chodzi. Ja chcę tylko zastrzyk."
   },
   "brat": {
    "n": "Krzysztof Michalak",
    "rola": "brat",
    "start": "s",
    "w": {
     "s": {
      "t": "Tomek nigdy nie narzeka. Jak dał się przywieźć, to jest źle.",
      "op": [
       {
        "t": "Co pan zauważył?",
        "do": "co"
       },
       {
        "t": "Jak chodził wczoraj?",
        "do": "chod"
       }
      ]
     },
     "co": {
      "t": "Od wczoraj co chwilę idzie do łazienki i wraca po sekundzie. Mówi, że nie musi.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "toaleta"
     },
     "chod": {
      "t": "Potknął się na schodach. Mówił, że stopy ma jak z waty.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "stopy"
     }
    },
    "przedstaw": {},
    "domysl": "Nie wiem, panie doktorze."
   },
   "zona": {
    "n": "Beata Michalak",
    "rola": "żona (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Jestem na delegacji, ale wracam. Co z nim?",
      "op": [
       {
        "t": "Czy mówił coś dziwnego?",
        "do": "dziw"
       }
      ]
     },
     "dziw": {
      "t": "W sobotę powiedział, że nie czuje papieru toaletowego. Śmiał się. Ja się nie śmiałam.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "papier"
     }
    },
    "przedstaw": {},
    "domysl": "Nie wiem, ja jestem w Gdańsku."
   }
  },
  "bed": {
   "czucie": {
    "wzor": "siodlo",
    "mod": "oba"
   },
   "rys": {
    "sp": {
     "seed": 71,
     "drz": 0.02
    },
    "zg": {
     "kolo": 0.12
    },
    "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
   },
   "odr": {
    "sko": {
     "P": 0,
     "L": 0
    }
   },
   "pech": {
    "zaleg": 1
   }
  },
  "exam": {
   "mlotek:kolanoP": {
    "t": "Kolanowe prawidłowe, skokowe zniesione po obu stronach. Odruch podeszwowy prawidłowy, bez objawu Babińskiego.",
    "daje": "skokowe"
   },
   "mlotek:kolanoL": {
    "t": "Kolanowe prawidłowe, skokowe zniesione po obu stronach. Odruch podeszwowy prawidłowy, bez objawu Babińskiego.",
    "daje": "skokowe"
   },
   "palec:plecy": {
    "t": "Badanie per rectum: obniżone napięcie zwieracza odbytu i osłabione czucie wokół odbytu.",
    "daje": "zwieracz"
   },
   "reka:plecy": "Bolesność w dole krzyża, mięśnie przykręgosłupowe napięte.",
   "steto:klatka": "Płuca czyste, bez gorączki.",
   "mlotek:stopaP": {
    "t": "Odruch skokowy zniesiony, po drugiej stronie tak samo. Odruch podeszwowy prawidłowy, bez objawu Babińskiego.",
    "daje": "skokowe"
   },
   "mlotek:stopaL": {
    "t": "Odruch skokowy zniesiony, po drugiej stronie tak samo. Odruch podeszwowy prawidłowy, bez objawu Babińskiego.",
    "daje": "skokowe"
   }
  },
  "bedmap": {
   "Czucie": {
    "siodłowe": "siodlo"
   },
   "USG pęcherza": "zaleganie"
  },
  "zlecenia": {
   "mr": {
    "n": "Pilny MR odcinka lędźwiowego",
    "h": 2,
    "t": "Duży centralny wypadnięty krążek L4/L5 wypełnia kanał kręgowy i uciska korzenie ogona końskiego.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_lumbar",
     "w": [
      78,
      76,
      12
     ]
    }
   },
   "cewnik": {
    "n": "Cewnikowanie pęcherza",
    "h": 0.5,
    "t": "Z cewnika wypływa duża ilość moczu. Pan Tomasz nie czuł, że pęcherz jest pełny.",
    "daje": "retencja"
   },
   "rtg": {
    "n": "RTG kręgosłupa lędźwiowego",
    "h": 0.5,
    "t": "Obniżona przestrzeń L4/L5. Krążka ani korzeni na zdjęciu nie widać.",
    "daje": "rtg"
   },
   "lab": {
    "n": "Morfologia, CRP",
    "h": 1,
    "t": "Bez cech zakażenia."
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Płynu prawie nie ma. Punkcja niczego nie wyjaśnia.",
    "szkoda": 2,
    "ryz": {
     "id": "lp_blok",
     "fx": "nogi",
     "t": "Po punkcji ból w nogach nasila się, a stopy są wyraźnie słabsze. Kanał jest zatkany krążkiem i igła nie miała tu czego szukać."
    }
   },
   "manual": {
    "n": "Terapia manualna kręgosłupa",
    "h": 1,
    "t": "Rehabilitant odmawia: „Z takimi objawami? Najpierw rezonans”.",
    "szkoda": 2,
    "ryz": {
     "id": "manipulacja",
     "fx": "nogi",
     "t": "Po pierwszym ruchu pan Tomasz krzyczy z bólu. Prawa stopa przestaje się zginać."
    }
   }
  },
  "leczenie": [
   {
    "id": "op",
    "t": "Pilne odbarczenie kanału: usunięcie wypadniętego krążka",
    "ok": 1,
    "op": true,
    "wyj": "Wczesne odbarczenie chirurgiczne decyduje o wyniku; opóźnienie zwiększa ryzyko trwałych zaburzeń."
   },
   {
    "id": "neuro",
    "t": "Natychmiastowa konsultacja neurochirurgiczna, nie w poniedziałek",
    "ok": 1,
    "wyj": "Chorego kieruje się do neurochirurga od razu."
   },
   {
    "id": "cewnik",
    "t": "Cewnik w pęcherzu do czasu operacji",
    "ok": 0,
    "wyj": "Rozsądne zabezpieczenie przy zatrzymaniu moczu."
   },
   {
    "id": "dom",
    "t": "Silniejszy lek przeciwbólowy, rehabilitacja, MR planowo",
    "ok": -1,
    "wyj": "To nie jest zwykła rwa kulszowa: znieczulenie siodłowe i zatrzymanie moczu wymagają pilnego rezonansu i operacji."
   },
   {
    "id": "pon",
    "t": "Obserwacja do poniedziałku, operacja planowa",
    "ok": -1,
    "wyj": "Późne rozpoznanie i opóźnione leczenie zwiększają ryzyko trwałych zaburzeń pęcherza, jelita i funkcji seksualnych."
   }
  ],
  "wymaga": [
   "mr"
  ],
  "dni": {
   "2": {
    "t": "Poniedziałek. W nocy pan Tomasz przestał czuć oba pośladki, rano stopy są słabsze.",
    "daje": [
     "gorsze"
    ]
   }
  },
  "operacja": {
   "n": "Odbarczenie kanału kręgowego",
   "sala": "ces_op",
   "kroki": [
    "Pan Tomasz podpisuje zgodę. Pyta, czy po operacji wróci do magazynu. Brat odpowiada za niego: „Wróci, tylko już nie będzie sam dźwigał palet”."
   ]
  },
  "epilog": {
   "dobry": "Odbarczony tego samego dnia, pan Tomasz po kilku tygodniach znowu sam oddaje mocz i czuje krocze. Wraca do magazynu, na wózek widłowy. Kruk dostaje od niego paletę. Całą, drewnianą, pod drzwi gabinetu. Nikt nie wie, co z nią zrobić.",
   "zly": "Operacja przyszła za późno. Pan Tomasz chodzi, ale zaburzenia pęcherza zostają na długo. Kruk wpisuje jego nazwisko na listę, którą trzyma w szufladzie pod termosem."
  },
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
    "tytul": "Cauda Equina Syndrome",
    "wydawca": "British Association of Urological Surgeons",
    "aktualizacja": "",
    "url": "https://www.baus.org.uk/trainees/cauda_equina_syndrome.aspx",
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
  "poziom": 1,
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "rwa_kulszowa",
    "t": "Znany krążek L4/L5 i ból schodzący do nóg. Zacznijmy od najprostszego: rwa kulszowa.",
    "spr": "Zapytaj wprost o oddawanie moczu i czucie w kroczu. Zwykła rwa ich nie zabiera.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "guz_kregoslupa",
    "t": "Krzyż boli od tygodni i jest coraz gorzej. Nie zakładałbym z góry, że winny jest ten sam krążek co pół roku temu.",
    "spr": "Rezonans odcinka lędźwiowego pokaże, co naprawdę uciska.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "neuropatia_obwodowa",
    "t": "Drętwieją obie nogi. A jeśli to w ogóle nie kręgosłup, tylko nerwy obwodowe?",
    "spr": "Sprawdź igłą, gdzie dokładnie brakuje czucia: w stopach czy w kroczu.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "zespol_ogona_konskiego",
    "t": "Coś mi się nie podoba: to są obie nogi naraz. Jeśli krążek uciska cały ogon koński, liczymy godziny, nie dni.",
    "spr": "Zbadaj czucie w kroczu i po wewnętrznej stronie ud, zwieracz i odruchy skokowe. Sprawdź, czy pęcherz się opróżnia.",
    "etap": 2
   },
   {
    "kto": "nowicka",
    "h": "stwardnienie_rozsiane",
    "t": "Drętwienie nóg może też przyjść z rdzenia. Stwardnienie rozsiane bym sprawdziła, zanim je skreślimy.",
    "spr": "Odruchy skokowe i objaw Babińskiego: rdzeń je wzmaga, korzenie gaszą.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "neuroborelioza",
    "t": "Bóle korzeniowe po obu stronach? Kleszcz też tak potrafi, nie tylko krążek.",
    "spr": "Zapytaj, co robił w piątek, zanim się zaczęło. Rezonans pokaże, czy korzenie coś uciska.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "ogon"
   ],
   "co": [
    "ucisk"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Obie nogi, krocze i pęcherz naraz. Jedno miejsce, przez które przechodzą przewody do nich wszystkich, a odruchy skokowe zniesione, bez Babińskiego.",
    "co": "„Coś strzeliło” przy dźwiganiu, znany krążek L4/L5.",
    "pilne": "Zatrzymanie moczu i znieczulenie krocza: każda godzina się liczy."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "obie",
     "toaleta"
    ],
    "t": "Na korytarzu ktoś zostawił wózek w wąskim przejściu do wind. Stają naraz trzy windy, salowe z obiadami i transport.",
    "m": "Jeden zator w wąskim przejściu, a staje wszystko naraz. Obie nogi i pęcherz to nie trzy choroby. Szukaj jednego miejsca, przez które idą przewody do nich wszystkich."
   },
   {
    "wym": [
     "papier"
    ],
    "t": "Salowa siada na wysokim stołku z siodełkiem i narzeka, że po dyżurze go nie czuje.",
    "m": "Którą częścią ciała siedzimy w siodle? Tam sprawdź czucie. Igłą, punkt po punkcie."
   }
  ],
  "niesmiertelny": true,
  "nagly": {
   "n": "nagły niedowład stóp",
   "po": 3,
   "fx": "nogi",
   "mon": {
    "hr": 112,
    "spo2": 97
   },
   "skutek": "trwale",
   "zrodlo": "https://patient.info/doctor/history-examination/cauda-equina-syndrome-pro",
   "t": "Pan Tomasz patrzy na własne stopy: „Doktorze, ja nimi ruszam. Prawda, że ruszam?”. Stopy leżą nieruchomo.",
   "op": [
    {
     "t": "Neurochirurg i sala teraz, reszta w biegu",
     "ok": 1,
     "wyj": "Neurochirurg jest po dwóch minutach. Sala czeka, zanim winda zjedzie na parter."
    },
    {
     "t": "Podać silniejszy lek przeciwbólowy",
     "ok": 0,
     "wyj": "Ból trochę słabnie. Stopy dalej się nie ruszają."
    },
    {
     "t": "Wpisać RTG kontrolny na jutro",
     "ok": 0,
     "wyj": "Na zdjęciu widać kości. Uciśniętych korzeni nie widać."
    },
    {
     "t": "Rozmasować i rozruszać nogi",
     "ok": -1,
     "wyj": "Masaż nie odsunie krążka. Mija kolejna godzina."
    }
   ],
   "dalej": "Pan Tomasz przestaje czuć podeszwy.",
   "dobrze": "Możesz dokończyć badanie: zespół operacyjny już się myje.",
   "zle": "Zanim ktokolwiek wezwał chirurga, porażenie się utrwaliło."
  },
  "zwloka": {
   "od": 2,
   "t": "Niedowład stóp narasta."
  },
  "sceny": {
   "dobry": {
    "img": "epi_ces",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Sześć tygodni później. Magazyn, pierwsza zmiana."
     ],
     [
      "pacjent",
      "Doktorze! Mocz oddaję sam, jak dorosły człowiek. Nie sądziłem, że kiedyś powiem to z dumą."
     ],
     [
      "kruk",
      "Gratuluję. Większość ludzi chwali się samochodem."
     ],
     [
      "pacjent",
      "Przysłałem panu paletę. Dębową."
     ],
     [
      "kruk",
      "Widziałem. Stoi pod moimi drzwiami i nikt nie może wejść. Najlepszy prezent od lat."
     ],
     [
      "pacjent",
      "Brat mówił, żebym wziął zastrzyk i wracał do domu."
     ],
     [
      "kruk",
      "Ale to brat pana przywiózł. W niedzielę, w kapciach. Proszę mu to kiedyś wypomnieć, przy kolacji."
     ]
    ]
   },
   "zly": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Trzy miesiące później. Pan Tomasz idzie korytarzem na kontrolę, powoli, z kulą."
     ],
     [
      "pacjent",
      "Chodzę. Reszta… z resztą się uczę żyć."
     ],
     [
      "kruk",
      "Powinien był pan leżeć na stole w niedzielę."
     ],
     [
      "pacjent",
      "To przecież nie pan mnie odesłał."
     ],
     [
      "kruk",
      "Nie. Ja tylko pracuję w miejscu, w którym na to pozwolono."
     ],
     [
      "tekst",
      "Kruk dopisuje nazwisko do listy w szufladzie. Potem idzie obejrzeć następnego chorego „z korzonkami”. Od razu."
     ]
    ]
   }
  }
 },
 "tn": {
  "id": "tn",
  "tytul": "Szczoteczka",
  "sub": "ból jak prąd przy myciu zębów; dwa zęby już usunięte",
  "dz": "neuralgia_trojdzielna",
  "pacjent": {
   "n": "Alicja Wróbel",
   "wiek": 63,
   "img": "er_old_f"
  },
  "intro": "Wtorek rano. Alicję Wróbel (63 lata), emerytowaną nauczycielkę fizyki, przywiozła córka: od czterech dni prawie nie je i nie pije. Prawa strona twarzy „strzela prądem”. Dentysta usunął już dwa zęby po prawej, bez skutku.",
  "kruk": "Kruk przygląda się pani Alicji. Lewy policzek umalowany, prawy nie; szal owinięty na twarzy, choć w gabinecie jest ciepło. Kruk: „Pani nie dotyka prawej strony twarzy. Nawet szminką. I boi się pani przeciągu.”",
  "dowody": {
   "prad": {
    "t": "Napady bólu jak porażenie prądem w prawym policzku i żuchwie",
    "src": "objaw",
    "obj": "bol_napadowy_twarzy",
    "start": true
   },
   "nie_je": {
    "t": "Od czterech dni prawie nie je i nie pije",
    "src": "skierowanie",
    "start": true
   },
   "szal": {
    "t": "Nie dotyka prawej strony twarzy, osłania ją szalem przed przeciągiem",
    "src": "obserwacja Kruka",
    "za": [
     "neuralgia_trojdzielna"
    ],
    "start": true
   },
   "sekundy": {
    "t": "Napad trwa kilka sekund, najwyżej dwie minuty",
    "src": "rozmowa: pacjentka",
    "za": [
     "neuralgia_trojdzielna"
    ],
    "pr": [
     "klasterowy_bol_glowy",
     "migrena"
    ]
   },
   "wyzwalacze": {
    "t": "Ból wyzwala mycie zębów, jedzenie, zimny wiatr, pocałunek w policzek",
    "src": "rozmowa: pacjentka",
    "za": [
     "neuralgia_trojdzielna"
    ]
   },
   "zeby": {
    "t": "Dentysta usunął dwa zęby po prawej; bez poprawy",
    "src": "rozmowa: pacjentka",
    "pr": [
     "choroba_zeba"
    ]
   },
   "przeciwbolowe": {
    "t": "Paracetamol i tramadol nie działają",
    "src": "rozmowa: pacjentka",
    "za": [
     "neuralgia_trojdzielna"
    ]
   },
   "remisje": {
    "t": "Pierwszy raz trzy lata temu, potem miesiące bez bólu, teraz wróciło",
    "src": "rozmowa: córka",
    "za": [
     "neuralgia_trojdzielna"
    ]
   },
   "tabletki": {
    "t": "W szufladzie pełne opakowanie tabletek od neurologa",
    "src": "rozmowa: córka"
   },
   "karba": {
    "t": "Karbamazepina pomagała, ale po niej chwiała się, upadła i złamała nadgarstek; odstawiła ją po kryjomu",
    "src": "rozmowa: pacjentka",
    "za": [
     "neuralgia_trojdzielna"
    ]
   },
   "zeby_zdrowe": {
    "t": "Dentysta: zęby były zdrowe, usunął je na prośbę pacjentki",
    "src": "rozmowa: dentysta",
    "pr": [
     "choroba_zeba"
    ]
   },
   "trigger": {
    "t": "Lekki dotyk prawego policzka wywołuje napad, który po kilkunastu sekundach mija",
    "src": "badanie przy łóżku",
    "za": [
     "neuralgia_trojdzielna"
    ]
   },
   "czucie_ok": {
    "t": "Czucie twarzy i ciała prawidłowe",
    "src": "badanie przy łóżku",
    "pr": [
     "guz_mozgu",
     "stwardnienie_rozsiane"
    ]
   },
   "sluch": {
    "t": "Słyszy dobrze po obu stronach",
    "src": "badanie przy łóżku",
    "pr": [
     "guz_mozgu"
    ]
   },
   "mr": {
    "t": "MR: pętla tętnicy dotyka korzenia prawego nerwu trójdzielnego przy pniu; bez guza i bez ognisk demielinizacyjnych",
    "src": "obrazowanie",
    "za": [
     "neuralgia_trojdzielna"
    ],
    "pr": [
     "guz_mozgu",
     "stwardnienie_rozsiane"
    ]
   },
   "pantomo": {
    "t": "Zdjęcie zębów bez zmian zapalnych",
    "src": "obrazowanie",
    "pr": [
     "choroba_zeba"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Alicja Wróbel",
    "rola": "pacjentka, 63 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Proszę mnie nie dotykać. I proszę mówić cicho, każde słowo… nie, przepraszam, to nie od słów.",
      "op": [
       {
        "t": "Jak długo trwa jeden napad?",
        "do": "ile"
       },
       {
        "t": "Co wywołuje ból?",
        "do": "co"
       },
       {
        "t": "Leczyła się pani u dentysty?",
        "do": "dent"
       },
       {
        "t": "Jakie leki pani bierze?",
        "do": "leki"
       }
      ]
     },
     "ile": {
      "t": "Kilka sekund. Czasem dwie minuty. Potem nic, aż do następnego.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "sekundy"
     },
     "co": {
      "t": "Mycie zębów. Jedzenie. Zimny wiatr. Wnuczka pocałowała mnie w policzek i krzyczałam.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "wyzwalacze"
     },
     "dent": {
      "t": "Usunął mi dwa zęby po prawej. Nie pomogło ani trochę.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "zeby"
     },
     "leki": {
      "t": "Paracetamol, tramadol. Nic nie działa. Nic innego nie biorę.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "przeciwbolowe"
     }
    },
    "przedstaw": {
     "tabletki": {
      "t": "…Neurolog dał mi to rok temu. Pomagało. Ale chodziłam po tym jak pijana, przewróciłam się na schodach i złamałam nadgarstek. Odstawiłam i nikomu nie powiedziałam.",
      "daje": "karba"
     }
    },
    "domysl": "Nie wiem. Proszę mówić ciszej."
   },
   "corka": {
    "n": "Marta Wróbel",
    "rola": "córka",
    "start": "s",
    "w": {
     "s": {
      "t": "Mama nie je, chudnie w oczach. Fizyczka, wszystko umie wytłumaczyć, a tego nie umie.",
      "op": [
       {
        "t": "Od kiedy to trwa?",
        "do": "od"
       },
       {
        "t": "Czy mama coś ukrywa?",
        "do": "ukr"
       }
      ]
     },
     "od": {
      "t": "Pierwszy raz trzy lata temu. Potem miała kilka miesięcy spokoju, myśleliśmy, że przeszło. Teraz wróciło.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "remisje"
     },
     "ukr": {
      "t": "Znalazłam w szufladzie pełne opakowanie tabletek od neurologa. Nie wiem, czemu ich nie bierze.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "tabletki"
     }
    },
    "przedstaw": {
     "karba": {
      "t": "Złamany nadgarstek? Mówiła, że poślizgnęła się na lodzie!"
     }
    },
    "domysl": "Nie wiem, panie doktorze."
   },
   "dentysta": {
    "n": "Piotr Grabowski",
    "rola": "dentysta (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Pani Wróbel? Pamiętam. Trudna pacjentka, bardzo cierpiała.",
      "op": [
       {
        "t": "Dlaczego usunął pan zęby?",
        "do": "czemu"
       }
      ]
     },
     "czemu": {
      "t": "Nalegała. Zdjęcia były czyste, zęby zdrowe, ale ból był w szczęce i nie chciała słyszeć o niczym innym.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "zeby_zdrowe"
     }
    },
    "przedstaw": {},
    "domysl": "To już nie moja działka."
   }
  },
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
  },
  "exam": {
   "reka:twarz": {
    "t": "Dotykasz lekko prawego policzka przy nosie. Pani Alicja krzyczy, twarz wykrzywia skurcz; po kilkunastu sekundach ból mija.",
    "daje": "trigger"
   },
   "glos:glowa": {
    "t": "Szept słyszy dobrze z obu stron.",
    "daje": "sluch"
   },
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe."
  },
  "bedmap": {
   "Czucie": {
    "prawidłowe": "czucie_ok"
   }
  },
  "zlecenia": {
   "mr": {
    "n": "MR głowy z oceną nerwów czaszkowych",
    "h": 2,
    "t": "Pętla tętnicy dotyka korzenia prawego nerwu trójdzielnego przy pniu mózgu. Bez guza, bez ognisk demielinizacyjnych.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_tn",
     "w": [
      31,
      74,
      9
     ]
    }
   },
   "pantomo": {
    "n": "Zdjęcie pantomograficzne zębów",
    "h": 1,
    "t": "Bez zmian zapalnych.",
    "daje": "pantomo"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 2,
    "t": "Płyn prawidłowy. Badanie bez wskazań.",
    "szkoda": 2
   }
  },
  "leczenie": [
   {
    "id": "mvd",
    "t": "Mikrodekompresja naczyniowa: odsunięcie naczynia od nerwu",
    "ok": 1,
    "op": true,
    "wyj": "Leki pomagały, ale dawały nieakceptowalne objawy uboczne: to wskazanie do operacji. Po mikrodekompresji ponad 90% chorych ma ulgę."
   },
   {
    "id": "jedz",
    "t": "Nawodnienie i pomoc w jedzeniu do czasu zabiegu",
    "ok": 1,
    "wyj": "Od czterech dni prawie nie je i nie pije."
   },
   {
    "id": "radio",
    "t": "Radiochirurgia zamiast operacji",
    "ok": 0,
    "wyj": "To możliwa alternatywa, ale częściej daje drętwienie twarzy niż mikrodekompresja."
   },
   {
    "id": "opio",
    "t": "Większa dawka opioidu",
    "ok": -1,
    "wyj": "Zwykłe leki przeciwbólowe i opioidy w tej chorobie nie działają."
   },
   {
    "id": "zab",
    "t": "Usunąć kolejny ząb",
    "ok": -1,
    "wyj": "Zęby były zdrowe. Ból pochodzi z nerwu, nie z zęba."
   }
  ],
  "wymaga": [
   "mr"
  ],
  "dni": {
   "2": {
    "t": "Nowy dzień. W nocy pięć napadów. Pani Alicja nie wypiła nawet herbaty."
   }
  },
  "operacja": {
   "n": "Mikrodekompresja naczyniowa",
   "sala": "tn_op",
   "kroki": [
    "Pani Alicja podpisuje zgodę i prosi o jedno: żeby po operacji mogła umyć zęby."
   ]
  },
  "epilog": {
   "dobry": "Tydzień po operacji pani Alicja myje zęby, je zupę i całuje wnuczkę w oba policzki. Kruk dostaje od niej zeszyt z zadaniami z fizyki „dla rezydentów, żeby myśleli”. Rezydenci udają, że go nie widzą.",
   "zly": "Napady wracają co kilka godzin. Pani Alicja waży coraz mniej i znów prosi dentystę o usunięcie zęba."
  },
  "zrodla": [
   {
    "tytul": "Trigeminal neuralgia (C. Tidy)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2024-11",
    "url": "https://patient.info/doctor/trigeminal-neuralgia-pro",
    "dostep": "2026-12-23"
   }
  ],
  "poziom": 2,
  "odprawa": [
   {
    "kto": "lis",
    "h": "choroba_zeba",
    "t": "Boli policzek i żuchwa, a dentysta wyrwał już dwa zęby. Ktoś sprawdził, czy były chore?",
    "spr": "Zadzwoń do dentysty i obejrzyj zdjęcie zębów.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "neuralgia_trojdzielna",
    "t": "Ból strzela jak prąd i trzyma się jednej strony twarzy. Tak może boleć nerw trójdzielny.",
    "spr": "Zapytaj, ile trwa napad i co go wywołuje. Potem sprawdź, czy budzi go lekki dotyk policzka.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "guz_mozgu",
    "t": "Coś może uciskać nerw przy pniu. Guza nie wolno przegapić.",
    "spr": "Czucie twarzy i słuch po obu stronach, a potem rezonans.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "klasterowy_bol_glowy",
    "t": "Jednostronny i bardzo silny. Klasterowy ból głowy też bywa tak opisywany.",
    "spr": "Zapytaj o czas trwania napadu i o to, czy wywołuje go dotyk, jedzenie, wiatr.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "stwardnienie_rozsiane",
    "t": "Nerw trójdzielny może boleć także od ogniska demielinizacji w pniu. Zanim cokolwiek zoperuję, chcę to wiedzieć.",
    "spr": "Czucie na twarzy i rezonans: szukaj ognisk.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "migrena",
    "t": "Ból jednostronny, wraca falami, wiatr go budzi. A gdyby to była nietypowa migrena?",
    "spr": "Zmierz czas napadu: sekundy czy godziny?",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "nerwy"
   ],
   "co": [
    "ucisk"
   ],
   "pilne": [
    "planowo"
   ],
   "wsk": {
    "gdzie": "Ból tylko w zasięgu jednego nerwu twarzy, czucie i słuch prawidłowe.",
    "co": "Krótkie wyładowania przy dotyku, remisje. Coś uciska nerw przy pniu.",
    "pilne": "Cierpi i nie je, ale nic jej nie zagraża w ciągu godzin: zabieg planowy, po nawodnieniu."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "wyzwalacze",
     "sekundy"
    ],
    "t": "W pokoju lekarskim ktoś trąca luźny kabel lampy. Za każdym dotknięciem lampa iskrzy i na sekundę gaśnie.",
    "m": "Krótkie spięcie, za każdym dotknięciem w tym samym miejscu. Nie szukaj w zębach. Szukaj przewodu, o który coś się ociera."
   },
   {
    "wym": [
     "tabletki"
    ],
    "t": "Rezydentka chowa przed oddziałową otwartą paczkę ciastek do szuflady.",
    "m": "Ludzie chowają rzeczy, które im pomagały, a których się wstydzą. Zapytaj panią Alicję, czemu tabletki leżą w szufladzie. Pokaż jej je."
   }
  ],
  "niesmiertelny": true,
  "nagly": {
   "n": "omdlenie z odwodnienia",
   "po": 3,
   "fx": "zapasc",
   "mon": {
    "hr": 128,
    "spo2": 95,
    "rr": "70/40"
   },
   "skutek": "trwale",
   "zrodlo": "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope",
   "t": "Pani Alicja wstaje, żeby podejść do okna. Blednie, chwyta się poręczy i osuwa na podłogę. Od czterech dni prawie nic nie piła.",
   "op": [
    {
     "t": "Położyć płasko i unieść nogi",
     "ok": 1,
     "wyj": "Po chwili wraca kolor. Pani Alicja otwiera oczy i pyta, kto zgasił światło."
    },
    {
     "t": "Posadzić na krześle i podtrzymywać",
     "ok": 0,
     "wyj": "Na siedząco nie odzyskuje przytomności: krew dalej nie dociera do głowy."
    },
    {
     "t": "Podać do ust szklankę wody",
     "ok": 0,
     "wyj": "Nieprzytomna chora nie połyka. Woda spływa po brodzie, na szczęście nie do płuc."
    },
    {
     "t": "Klepać po policzkach, aż się ocknie",
     "ok": -1,
     "wyj": "Prawy policzek. Dotyk wywołuje napad bólu, a przytomność nie wraca."
    }
   ],
   "dalej": "Ciśnienie jest ledwo oznaczalne.",
   "dobrze": "Pielęgniarka podłącza kroplówkę. Ból bólem, ale pić trzeba.",
   "zle": "Upadek skończył się złamanym nadgarstkiem i strachem przed wstawaniem."
  },
  "sceny": {
   "dobry": {
    "img": "epi_tn",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Dwa tygodnie po operacji. Kuchnia pani Alicji."
     ],
     [
      "pacjentka",
      "Jem, doktorze. Zupę. Gorącą! I myję zęby, wszystkie, które mi zostawiono."
     ],
     [
      "kruk",
      "Dwa straciła pani niewinnie. Dentysta przysłał przeprosiny?"
     ],
     [
      "pacjentka",
      "Kwiaty. A wnuczka pyta, czy pan naprawdę odsunął tętnicę od nerwu."
     ],
     [
      "kruk",
      "Chirurg odsunął. Ja tylko powiedziałem, że to nie ząb. Czasem to trudniejsze."
     ],
     [
      "pacjentka",
      "Zeszyt dla rezydentów doszedł?"
     ],
     [
      "kruk",
      "Doszedł. Zieliński utknął na równi pochyłej. Pierwszy raz widzę go skromnego."
     ]
    ]
   },
   "zly": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Miesiąc później. Pani Alicja siedzi w poczekalni z ręką przy policzku."
     ],
     [
      "corka",
      "Mama schudła. Je przez słomkę, jak w ogóle je."
     ],
     [
      "kruk",
      "I znowu była u dentysty."
     ],
     [
      "corka",
      "Prosiła go o trzeci ząb. Odmówił."
     ],
     [
      "kruk",
      "Zatem przynajmniej jeden z nas czegoś się nauczył. Proszę wejść. Zaczniemy od początku i tym razem porządnie."
     ]
    ]
   }
  }
 },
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
     "infekcja_wirusowa",
     "migrena"
    ]
   },
   "palniki": {
    "t": "Palniki kuchenki zapalone bez garnka: rodzina dogrzewa i suszy pranie przy uszczelnionym oknie",
    "src": "wizyta domowa",
    "za": [
     "tlenek_wegla"
    ],
    "pr": [
     "migrena"
    ]
   },
   "mama_pali": {
    "t": "Pani Teresa codziennie rano zapalała palniki „dla ciepła”; dlatego choruje najciężej",
    "src": "rozmowa: córka",
    "za": [
     "tlenek_wegla"
    ]
   },
   "ola_omdl": {
    "t": "Ola wróciła nakarmić psa i zemdlała w łazience",
    "src": "telefon",
    "za": [
     "tlenek_wegla"
    ],
    "pr": [
     "infekcja_wirusowa",
     "migrena"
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
     },
     "palniki": {
      "t": "Kaloryfer kosztuje, a gaz mamy w ryczałcie. No co się pan tak patrzy? Wszyscy tak robią."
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
     },
     "palniki": {
      "t": "To mama. Wstaje pierwsza i zapala wszystkie, żebym miała ciepło przy śniadaniu. Tylko proszę jej nie mówić, że to przez to… Ona to robiła dla mnie.",
      "daje": "mama_pali"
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
     },
     "palniki": {
      "t": "Kuchenką grzeją? Moja świętej pamięci żona też tak chciała. Kominiarz jej wytłumaczył. Głośno."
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
   },
   {
    "tytul": "Electroencephalography",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography-eeg",
    "dostep": "2026-12-24"
   }
  ],
  "sub": "zimą cała rodzina „ma grypę”, a pulsoksymetr pokazuje 99%",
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
  },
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
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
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
    "szkoda": 2,
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   },
   "eeg": {
    "n": "EEG",
    "h": 1,
    "t": "Zwolnienie czynności, jak w encefalopatii. Przyczyny nie wskazuje.",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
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
    "wyj": "To dokładnie ten błąd, który popełnił lekarz rodzinny. Chora wróciłaby do zatrutego mieszkania.",
    "smierc": "Pani Teresa wróciła do domu z receptą. W nocy, za zaklejoną kratką, terma pracowała dalej. Rano nikt nie otworzył drzwi."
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
   "zly": "Rodzina wraca do mieszkania, w którym nic się nie zmieniło. Po tygodniu karetka przywozi całą trójkę i psa w kocu. Kruk długo stoi przy oknie z termosem i nic nie mówi.",
   "smierc": "Czad nie ma zapachu ani koloru. Ma za to raport straży pożarnej, dwie strony, w tym jedno zdanie o kratce wentylacyjnej."
  },
  "poziom": 3,
  "odprawa": [
   {
    "kto": "lis",
    "h": "infekcja_wirusowa",
    "t": "Styczeń, boli głowa, wymioty, mąż też się źle czuje. Pół miasta tak ma.",
    "spr": "Zapytaj, kto jeszcze choruje: tylko rodzina czy także sąsiedzi. Osłuchaj płuca.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "wirusowe_zapalenie_opon",
    "t": "Ból głowy, wymioty i splątanie. Opony mózgowe trzeba mieć na liście.",
    "spr": "Zmierz temperaturę i sprawdź sztywność karku.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "guz_mozgu",
    "t": "Ból głowy, wymioty, splątanie. Zanim powiemy „grypa”, chcę wiedzieć, czy w głowie coś nie rośnie.",
    "spr": "TK głowy i badanie, czy są objawy ogniskowe.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "tlenek_wegla",
    "t": "Dwoje domowników z tym samym bólem głowy w środku zimy. Zapytałabym, czym oddychają.",
    "spr": "Karboksyhemoglobina we krwi, nie pulsoksymetr. I obejrzyj mieszkanie.",
    "etap": 2
   },
   {
    "kto": "nowicka",
    "h": "migrena",
    "t": "Ból głowy i wymioty. Migrena pasuje do obu, choć do splątania już gorzej.",
    "spr": "Sprawdź, czy domownicy mają to samo i czy da się to zmierzyć we krwi.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "udar_tetniczy",
    "t": "Nagle nie wie, jaki jest dzień. Udaru nie skreślam bez obrazu.",
    "spr": "Badanie neurologiczne i TK głowy.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "uklad"
   ],
   "co": [
    "toksyna"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Choruje cała rodzina i pies, a badanie neurologiczne bez objawów ogniskowych.",
    "co": "Ból głowy domowników, uszczelnione mieszkanie, sąsiedzi zdrowi.",
    "pilne": "Źródło nadal działa, a w domu zostali ludzie."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "maz_bol",
     "corka_bol"
    ],
    "t": "Automat z kawą nalewa wszystkim z tej samej rury. Każdy kubek tak samo gorzki.",
    "m": "Cała rodzina choruje na to samo, a sąsiedzi nie. Wirusy chodzą po klatce schodowej. To, co ich męczy, nie wychodzi z mieszkania. Idź tam."
   },
   {
    "wym": [
     "pulsoks"
    ],
    "t": "Oddziałowa zakłada sobie pulsoksymetr na palec: 99%. Potem przypala grzankę, a czujnik dymu milczy.",
    "m": "Urządzenie pokazuje tylko to, do czego je zrobiono. Pulsoksymetr nie odróżni jednego gazu na hemoglobinie od drugiego. Zleć badanie, które odróżnia."
   }
  ],
  "wizyty": [
   {
    "n": "Mieszkanie Malinowskich: kuchnia",
    "img": "scene_kitchen_co",
    "hit": "scene_kitchen_co",
    "h": 1,
    "t": "Kuchnia jest ciepła i wilgotna, szyby zaparowane. Kaloryfer zimny, a mimo to gorąco. Kliknij w przedmioty, które chcesz obejrzeć.",
    "strefy": {
     "palniki": {
      "n": "palniki",
      "t": "Trzy palniki płoną, a na dwóch nic nie stoi. Płomień jest żółty i kopci. Ktoś ogrzewa kuchnię kuchenką.",
      "daje": "palniki"
     },
     "okno": {
      "n": "okno",
      "t": "Rama dookoła uszczelniona pianką. Okna nie da się otworzyć bez noża.",
      "daje": "okno"
     },
     "czajnik": {
      "n": "czajnik",
      "t": "Czajnik paruje od dawna, dno ma czarne od sadzy."
     },
     "rura": {
      "n": "rura gazowa",
      "t": "Zawór i złącza bez pęcherzyków w próbie z pianą. Gaz nie ucieka z rury. Kłopot jest w tym, jak się spala."
     },
     "pranie": {
      "n": "pranie",
      "t": "Skarpety, ścierka, spodenki. Suszą się nad kuchenką, bo „tu schną w godzinę”."
     },
     "kratka": {
      "n": "kratka wentylacyjna",
      "t": "Ta kratka jest drożna, ale przy szczelnym oknie nie ma czym zassać świeżego powietrza. Kartka przystawiona do kratki spada."
     },
     "kaloryfer": {
      "n": "kaloryfer",
      "t": "Zakręcony. „Bo rachunki”, czyta się na kartce przyklejonej do zaworu."
     },
     "stol": {
      "n": "stół",
      "t": "Pięć kubków po herbacie i listek tabletek od bólu głowy, zupełnie pusty."
     },
     "kalendarz": {
      "n": "kalendarz",
      "t": "Przy październiku dopisek: „kominiarz?”. Nieprzekreślony."
     },
     "drzwi": {
      "n": "drzwi",
      "t": "Drzwi na korytarz, od dołu przytkane zrolowanym ręcznikiem. Żeby nie wiało."
     }
    }
   },
   {
    "n": "Garaż Malinowskich",
    "img": "scene_garage",
    "hit": "scene_garage",
    "h": 1.5,
    "t": "Garaż stoi za blokiem. Henryk Malinowski mówi, że nikt tu nie zagląda od jesieni. Sprawdź, czy to stąd bierze się choroba.",
    "strefy": {
     "piecyk": {
      "n": "piecyk na drewno",
      "t": "Zimny. W środku stary popiół i pajęczyna na drzwiczkach. W tym sezonie nikt tu nie palił."
     },
     "rura": {
      "n": "rura dymowa",
      "t": "Rura szczelna i zimna. Na złączu nie ma świeżej sadzy."
     },
     "auto": {
      "n": "auto",
      "t": "Maska zimna, na szybie kurz, akumulator odłączony. Silnik nie pracował od miesięcy. Gdyby pracował w zamkniętym garażu, byłoby to śmiertelnie groźne."
     },
     "okno": {
      "n": "okienko",
      "t": "Śnieg na szybie, a wrota mają szpary na palec: wieje tu ze wszystkich stron."
     },
     "krzeslo": {
      "n": "krzesło z kocem",
      "t": "Koc zakurzony. Nikt tu nie siedział zimą."
     },
     "narzedzia": {
      "n": "narzędzia",
      "t": "Klucze i piły na swoich miejscach. Brakuje rolki szarej taśmy: na ścianie został po niej tylko jasny ślad."
     },
     "drewno": {
      "n": "drewno",
      "t": "Równy stos, nietknięty. Kruk: „Podejrzany ma alibi. Szukamy pieca, który grzeje.”"
     }
    }
   }
  ],
  "nagly": {
   "n": "omdlenie córki w mieszkaniu",
   "po": 4,
   "fx": "telefon",
   "mon": {
    "hr": 124,
    "spo2": 99
   },
   "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning",
   "daje": "ola_omdl",
   "t": "Dzwoni telefon. Henryk Malinowski, zdyszany: „Ola poszła do domu nakarmić Kropkę. Leży w łazience, nie odpowiada! Co mam robić?”.",
   "op": [
    {
     "t": "„Proszę ją wynieść na klatkę, na powietrze, i dzwonić pod 112!”",
     "ok": 1,
     "wyj": "Słychać szuranie, trzask drzwi i kaszel. Potem cienki głos: „Tato?”. Kropka szczeka."
    },
    {
     "t": "„Proszę ją położyć w łóżku i okryć kocem”",
     "ok": 0,
     "wyj": "Koc nie pomaga. Oboje są dalej w tym samym powietrzu, a pan Henryk zaczyna mówić niewyraźnie."
    },
    {
     "t": "„Proszę czekać, wyślę kogoś z oddziału”",
     "ok": 0,
     "wyj": "Nikt nie zdąży dojechać. W słuchawce słychać tylko szum termy."
    },
    {
     "t": "„Proszę zmierzyć jej saturację, macie pulsoksymetr?”",
     "ok": -1,
     "wyj": "Pan Henryk melduje: „Dziewięćdziesiąt dziewięć!”. Uspokojony siada obok córki na podłodze."
    }
   ],
   "dalej": "W słuchawce coraz ciszej.",
   "dobrze": "Karetka zabiera Olę i ojca na tlen. Strażacy otwierają okna i zakręcają gaz.",
   "zle": "Straż wyważa drzwi po dwudziestu minutach."
  },
  "zwloka": {
   "od": 3,
   "t": "Pani Teresa jest znowu splątana, a w poczekalni mąż śpi na siedząco i trudno go dobudzić.",
   "smierc": "Źródła gazu nikt nie zamknął, a leczenie nie ruszyło. Mąż zabrał panią Teresę do domu na jedną noc. Wystarczyła jedna."
  },
  "sceny": {
   "dobry": {
    "img": "epi_co",
    "fx": "snieg",
    "d": [
     [
      "tekst",
      "Niedziela u Malinowskich. Za oknem śnieg, na ścianie mruga zielona dioda czujnika."
     ],
     [
      "maz",
      "Kratkę odkleiłem. Osobiście. I termę wymieniamy, mam papier."
     ],
     [
      "kruk",
      "Oprawi pan ten papier?"
     ],
     [
      "corka",
      "Tata wisi teraz nad czujnikiem jak nad telewizorem."
     ],
     [
      "pac",
      "Doktorze, ja im to zrobiłam? Tymi palnikami?"
     ],
     [
      "kruk",
      "Pani im chciała ogrzać kuchnię. Zabijał gaz, nie pani. Gaz zakręciliśmy. Proszę podać to ciasto."
     ],
     [
      "tekst",
      "Kropka szczeka na czujnik. Nikt jej nie ucisza."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Tydzień później ta sama rodzina siedzi na tym samym korytarzu."
     ],
     [
      "maz",
      "Mówiłem, że to grypa. Pan też nie krzyczał, że nie."
     ],
     [
      "kruk",
      "Powinienem był krzyczeć."
     ],
     [
      "corka",
      "Kropka się nie obudziła."
     ],
     [
      "kruk",
      "Wiem. Ona wiedziała pierwsza. Tym razem nikt nie wróci do domu, dopóki sam tam nie wejdę z miernikiem."
     ]
    ]
   },
   "smierc": {
    "img": "epi_puste",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Rano. Łóżko pani Teresy jest pościelone."
     ],
     [
      "lis",
      "Miała dziewięćdziesiąt dziewięć procent. Patrzyłam na tę liczbę i się uspokoiłam."
     ],
     [
      "kruk",
      "Wszyscy na nią patrzyliśmy. Dlatego jutro stanie pani na apelu i powie całemu oddziałowi, czego ten aparat nie widzi."
     ],
     [
      "lis",
      "A pan?"
     ],
     [
      "kruk",
      "A ja pójdę do Malinowskich. Ktoś musi powiedzieć tej dziewczynie, że to nie jej wina. Nie przez telefon."
     ]
    ]
   }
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
     "rozwarstwienie_szyjnej",
     "porazenie_kleszczowe"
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
   },
   "sloiki_ok": {
    "t": "Domowe przetwory: wszyscy jedzą z tych samych słoików od miesięcy i tylko on ma objawy",
    "src": "wizyta domowa",
    "pr": [
     "botulizm"
    ]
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
   },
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
   },
   "odd": {
    "glos": 1,
    "vc": "ok"
   },
   "polyk": {
    "typ": "meczliwy"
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
   "Źrenice": "zrenice",
   "Liczenie do 50": "dyzartria",
   "Spirometr": "vc",
   "Połykanie wody": {
    "kaszel": "dysfagia"
   }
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
    "daje": "emg",
    "obraz": {
     "typ": "emg",
     "k": "spadek"
    }
   },
   "tkk": {
    "n": "TK klatki piersiowej",
    "h": 2,
    "t": "Guz w śródpiersiu przednim.",
    "daje": "grasiczak",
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
   },
   "mr": {
    "n": "MR głowy",
    "h": 3,
    "t": "Pień mózgu prawidłowy.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_brain"
    },
    "ryz": {
     "id": "mr_oddech",
     "zanim": [
      "vc"
     ],
     "naj": "Zmierz pojemność życiową przy łóżku.",
     "fx": "oddech",
     "t": "Po dziesięciu minutach w tunelu, na płasko, pan Zawada przestaje odpowiadać przez interkom. Technik wyciąga stół: chory nie ma siły odkrztusić śliny.",
     "nagly": {
      "t": "W tunelu rezonansu pan Zawada przestaje odpowiadać. Technik wyciąga stół: usta sine, oddech płytki, ślina w gardle.",
      "fx": "oddech",
      "mon": {
       "hr": 126,
       "spo2": 82
      },
      "op": [
       {
        "t": "Odessać, wentylować workiem, wezwać anestezjologa",
        "ok": 1,
        "wyj": "Saturacja wraca. Anestezjolog patrzy na ciebie i nic nie mówi. To gorsze, niż gdyby krzyczał."
       },
       {
        "t": "Dokończyć ostatnią sekwencję",
        "ok": -1,
        "wyj": "Na obrazach widać świetny pień mózgu. Chory nie oddycha."
       },
       {
        "t": "Posadzić i podać wodę",
        "ok": 0,
        "wyj": "Zachłystuje się pierwszym łykiem."
       }
      ],
      "zle": "Pomoc przyszła za późno."
     }
    }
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
    "wyj": "Aminoglikozydy nasilają miastenię.",
    "smierc": "Po pierwszej dawce antybiotyku osłabły mięśnie oddechowe. Doszło do przełomu, którego nikt nie skojarzył z kroplówką."
   },
   {
    "id": "mag",
    "t": "Siarczan magnezu",
    "ok": -1,
    "wyj": "Magnez nasila miastenię.",
    "smierc": "Magnez zablokował złącza, które i tak ledwo działały. Oddech ustał w ciągu minut."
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
   "zly": "Pan Zawada wychodzi bez właściwego leczenia. Po trzech tygodniach przy infekcji przestaje połykać i trafia na OIOM z przełomem miastenicznym. Kruk przychodzi do niego codziennie o czwartej rano i siedzi przy łóżku z termosem.",
   "smierc": "W zajezdni przez tydzień nikt nie siada na miejscu przy oknie. Kierownik trzyma w szufladzie prośbę o przeniesienie na ranną zmianę."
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
  "poziom": 4,
  "odprawa": [
   {
    "kto": "lis",
    "h": "botulizm",
    "t": "Opadają powieki, dwoi się w oczach. Co on ostatnio jadł? Domowe przetwory?",
    "spr": "Obejrzyj źrenice i zapytaj, czy ktoś, kto jadł to samo, też choruje.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "udar_pnia",
    "t": "Podwójne widzenie u kierowcy po pięćdziesiątce. Pień mózgu, dopóki ktoś nie udowodni, że nie.",
    "spr": "Ustal, od kiedy to trwa, i zrób rezonans głowy.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "miastenia",
    "t": "Rano prawie nic, wieczorem gorzej. Chciałabym wiedzieć, czy mięśnie się męczą.",
    "spr": "Każ mu przez minutę patrzeć w górę. Potem próba z lodem, przeciwciała, EMG.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "guillain_barre",
    "t": "Są odmiany zespołu Guillaina-Barrégo, które zaczynają się od oczu.",
    "spr": "Zbadaj odruchy i czucie.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "rozwarstwienie_szyjnej",
    "t": "Opadająca powieka może przyjść z szyi, od rozwarstwionej tętnicy.",
    "spr": "Zapytaj o ból szyi i głowy oraz o początek: nagły czy powolny.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "porazenie_kleszczowe",
    "t": "Kleszcz też potrafi porazić mięśnie. Rzadkie, ale czy ktoś obejrzał mu skórę?",
    "spr": "Zapytaj, od kiedy to trwa. Porażenie kleszczowe rozwija się w dniach, nie w miesiącach.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "zlacze"
   ],
   "co": [
    "autoimmun"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Słabość narasta z wysiłkiem i mija po odpoczynku, źrenice i czucie prawidłowe.",
    "co": "Przeciwciała i guz w śródpiersiu.",
    "pilne": "Połykanie się psuje: trzeba pilnować oddechu, ale to nie minuty."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "wieczor"
    ],
    "t": "Rezydent od rana nosi pudła z dokumentacją. Pierwsze bez trudu, przy dziesiątym drżą mu ręce. Po kawie znowu daje radę.",
    "m": "Rano siła, wieczorem nic, po odpoczynku wraca. Co się męczy: mięsień, nerw czy przekaźnik między nimi?"
   },
   {
    "wym": [
     "nikt_inny",
     "zrenice"
    ],
    "t": "Kucharz na stołówce wyrzuca puszkę z wybrzuszonym wieczkiem.",
    "m": "Trucizna z jedzenia dosięgnęłaby każdego, kto jadł z tej puszki. A tu jedzą wszyscy, choruje jeden, i źrenice reagują prawidłowo."
   }
  ],
  "wizyta": {
   "n": "Mieszkanie Zawadów: kuchnia",
   "img": "scene_kitchen",
   "hit": "scene_kitchen",
   "h": 2,
   "t": "Danuta Zawada stawia herbatę. Na półce stoją rzędy słoików. Zieliński już szepcze: „Jad kiełbasiany”. Kliknij w przedmioty.",
   "strefy": {
    "sloiki": {
     "n": "domowe przetwory",
     "t": "Ogórki, grzyby, papryka. Wieczka wklęsłe, choć to nie daje pewności: toksyny nie widać i nie czuć. Ważniejsze, że z tych słoików od miesięcy jedzą wszyscy domownicy.",
     "daje": "sloiki_ok"
    },
    "sloik": {
     "n": "otwarty słoik",
     "t": "Napoczęty wczoraj. „Jedliśmy oboje, i wnuki też”, mówi pani Danuta. „Nikomu nic nie jest.”",
     "daje": "sloiki_ok"
    },
    "kalendarz": {
     "n": "kalendarz",
     "t": "Od listopada kółka tylko przy porannych zmianach. Wieczorne skreślone.",
     "daje": "zmiana"
    },
    "talerz": {
     "n": "talerz po kolacji",
     "t": "Zupa krem i chleb bez skórki. „Bo wieczorem gryzienie go męczy”, mówi pani Danuta.",
     "daje": "dysfagia"
    },
    "lodowka": {
     "n": "lodówka",
     "t": "Mleko, ser, wędlina ze sklepu. Na drzwiach lista zakupów pisana rano pewną ręką."
    },
    "kuchenka": {
     "n": "kuchenka",
     "t": "Garnek z zupą. Kuchenka gazowa z czystym, niebieskim płomieniem."
    },
    "okno": {
     "n": "okno",
     "t": "Jasne światło. Pani Danuta: „Zasłaniam mu firankę, bo mówi, że dwa okna to za dużo. A mamy jedno.”"
    },
    "kosz": {
     "n": "kosz",
     "t": "Obierki i torebki po herbacie. Żadnych opakowań po lekach."
    }
   }
  },
  "nagly": {
   "n": "przełom miasteniczny",
   "po": 4,
   "fx": "oddech",
   "mon": {
    "hr": 124,
    "spo2": 86
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
   "t": "Pan Zawada przestaje kończyć zdania. Głowa opada mu na pierś, ślina zbiera się w kąciku ust. Nie wygląda na duszącego się. Po prostu coraz mniej oddycha.",
   "op": [
    {
     "t": "Worek samorozprężalny, intubacja, OIOM",
     "ok": 1,
     "wyj": "Anestezjolog intubuje za pierwszym razem. Respirator przejmuje pracę, na którą mięśniom zabrakło siły."
    },
    {
     "t": "Tlen przez wąsy i obserwacja",
     "ok": 0,
     "wyj": "Saturacja na chwilę rośnie, ale klatka piersiowa prawie się nie porusza. Brakuje siły, a nie tlenu."
    },
    {
     "t": "Dodatkowa tabletka pirydostygminy",
     "ok": 0,
     "wyj": "Nie jest w stanie jej połknąć. Tabletka zostaje na języku."
    },
    {
     "t": "Coś na uspokojenie, bo jest niespokojny",
     "ok": -1,
     "wyj": "Uspokaja się. Oddech też."
    }
   ],
   "dalej": "Usta sinieją.",
   "dobrze": "Na OIOM-ie dostanie immunoglobuliny albo plazmaferezę. Możesz dokończyć diagnostykę.",
   "zle": "Mięśnie oddechowe odmówiły posłuszeństwa, zanim ktoś policzył oddechy."
  },
  "zwloka": {
   "od": 4,
   "t": "Pan Zawada krztusi się już własną śliną, a głos ma ledwo słyszalny.",
   "smierc": "W nocy, bez leczenia, zatrzymał się oddech."
  },
  "sceny": {
   "dobry": {
    "img": "epi_mg",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Pół roku później. Dyspozytornia zajezdni."
     ],
     [
      "kierownik",
      "Układa grafiki tak, że ludzie sami chcą przychodzić na nocki. Podejrzane."
     ],
     [
      "pacjent",
      "Bo wiem, kto kiedy ma siłę. Nauczyłem się na sobie."
     ],
     [
      "kruk",
      "Od jesieni jeździł pan z jednym okiem zamkniętym i czterdziestoma osobami za plecami."
     ],
     [
      "pacjent",
      "Bałem się, że mnie posadzicie za biurkiem."
     ],
     [
      "kruk",
      "I co?"
     ],
     [
      "pacjent",
      "Siedzę za biurkiem. I widzę jeden autobus tam, gdzie stoi jeden autobus. Dobre uczucie, doktorze."
     ]
    ]
   },
   "zly": {
    "img": "epi_oiom",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "OIOM, czwarta rano. Pod respiratorem śpi Marek Zawada."
     ],
     [
      "zona",
      "Pan tu znowu?"
     ],
     [
      "kruk",
      "U mnie w gabinecie grzeje się kaloryfer. Nie da się spać."
     ],
     [
      "zona",
      "Mówił, że jest tylko zmęczony."
     ],
     [
      "kruk",
      "Wszyscy tak mówią. Ja jestem od tego, żeby nie wierzyć."
     ],
     [
      "tekst",
      "Kruk poprawia koc i zostaje do rana."
     ]
    ]
   },
   "smierc": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Padał deszcz. Żona pana Zawady zabrała już jego kurtkę."
     ],
     [
      "zielinski",
      "Oddychał. Mówił do mnie. Pomyślałem, że gdyby się dusił, to byłoby to widać."
     ],
     [
      "kruk",
      "W tej chorobie nie widać. Mięśnie, którymi człowiek pokazuje strach, też są słabe."
     ],
     [
      "zielinski",
      "Co mam teraz zrobić?"
     ],
     [
      "kruk",
      "Zapamiętać jego twarz. I u następnego policzyć oddechy. Codziennie, także wtedy, gdy się uśmiecha."
     ]
    ]
   }
  }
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
     "otepienie",
     "otepienie_naczyniowe",
     "neurokila"
    ]
   },
   "tk": {
    "t": "TK głowy: komory poszerzone nieproporcjonalnie do zaniku kory, bruzdy na sklepistości ściśnięte",
    "src": "obrazowanie",
    "za": [
     "wodoglowie_normotensyjne"
    ],
    "pr": [
     "guz_mozgu"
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
   },
   "buty": {
    "t": "Podeszwy przetarte pod palcami: od dawna szura stopami",
    "src": "obserwacja Kruka",
    "za": [
     "wodoglowie_normotensyjne"
    ]
   },
   "nerki": {
    "t": "Przewlekła choroba nerek: kontrast tylko z ważnego powodu",
    "src": "badanie krwi"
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
   },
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
    ],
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
   },
   "testy": {
    "n": "Krótki test poznawczy",
    "h": 1,
    "t": "Najsłabiej wypada planowanie i uwaga."
   },
   "lab": {
    "n": "Podstawowe badania krwi",
    "h": 1,
    "t": "Kreatynina podwyższona, w dokumentach z przychodni tak samo od lat: przewlekła choroba nerek. Poza tym bez istotnych odchyleń.",
    "daje": "nerki"
   },
   "tkk": {
    "n": "TK głowy z kontrastem",
    "h": 2,
    "t": "Kontrast nie pokazał nic ponad to, co widać w zwykłej tomografii.",
    "szkoda": 2,
    "ryz": {
     "id": "kontrast",
     "fx": "zapasc",
     "t": "Obraz jak bez kontrastu, za to następnego dnia pan Stanisław prawie nie oddaje moczu, a kreatynina rośnie. Chore nerki dostały dodatkowy cios."
    }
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
    "Pan Stanisław podpisuje zgodę. Pani Halina trzyma go za rękę i mówi, że „jakby co, to ona go będzie woziła na wózku do końca świata”."
   ],
   "sala": "nph_op"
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
   },
   {
    "tytul": "Congenital Hydrocephalus (A. Sakonju)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/pediatrics/congenital-neurologic-anomalies/hydrocephalus",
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
  "poziom": 4,
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "otepienie",
    "t": "W karcie stoi „Alzheimer”, wiek się zgadza, pamięć szwankuje.",
    "spr": "Zapytaj rodzinę, co zepsuło się najpierw: pamięć czy chód.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "majaczenie",
    "t": "Starszy człowiek, który gubi wątek? Najpierw szukałabym infekcji albo leku, który mu miesza w głowie.",
    "spr": "Zapytaj, czy jego stan waha się w ciągu dnia i od kiedy to trwa.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "wodoglowie_normotensyjne",
    "t": "Nogi jak przyklejone do podłogi i pamięć naraz. Chcę zobaczyć komory.",
    "spr": "TK głowy, pytanie o pęcherz, a potem test upustowy. Chód oceń ponownie po kilku godzinach.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "otepienie_naczyniowe",
    "t": "Jeśli to nie Alzheimer, zostaje jeszcze otępienie naczyniowe. Też trzeba je mieć na tablicy.",
    "spr": "Obejrzyj TK głowy i sprawdź, czy chód poprawia się po upuście płynu.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "neurokila",
    "t": "Otępienie i zły chód u starszego człowieka. O kiłę nikt nie pyta, bo wszystkim głupio.",
    "spr": "Skoro i tak robisz punkcję, zbadaj płyn i zobacz, co się stanie z chodem po upuście.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "guz_mozgu",
    "t": "Chód i myślenie psują się razem. Guz potrafi to zrobić po cichu.",
    "spr": "TK głowy.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "komory"
   ],
   "co": [
    "plyn"
   ],
   "pilne": [
    "planowo"
   ],
   "wsk": {
    "gdzie": "Chód, pęcherz i pamięć, w tej kolejności. Na TK duże komory.",
    "co": "Po upuście płynu chód się poprawia.",
    "pilne": "Narasta miesiącami, nie godzinami."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "najpierw_chod"
    ],
    "t": "W łazience oddziałowej zatkał się odpływ. Woda powoli rośnie, salowe brodzą po kostki, szurając nogami.",
    "m": "Najpierw nogi, potem pęcherz, na końcu głowa. W tej kolejności rozlewa się coś, co nie ma gdzie odpłynąć."
   },
   {
    "wym": [
     "tk"
    ],
    "t": "Hydraulik odkręca korek w zlewie i woda od razu ucieka.",
    "m": "Jeśli po upuście płynu chód się poprawi, będziesz wiedział, czego było za dużo."
   }
  ],
  "zblizenie": {
   "n": "Buty pana Stanisława",
   "img": "close_shoes",
   "w": [
    31,
    69,
    13
   ],
   "t0": "Buty stoją przy łóżku podeszwami do góry.",
   "t": "Kruk: „Obcas cały, a pod palcami dziura. Ten pan nie stawia stóp, tylko je przesuwa. I to nie od wczoraj.”",
   "daje": "buty"
  },
  "niesmiertelny": true,
  "nagly": {
   "n": "napad padaczkowy",
   "po": 4,
   "fx": "drgawki",
   "mon": {
    "hr": 132,
    "spo2": 90
   },
   "skutek": "trwale",
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
   "t": "Pan Stanisław urywa w pół słowa, sztywnieje i zaczyna się trząść. Córka krzyczy, żeby ktoś włożył mu coś między zęby. To ślad po starym urazie głowy.",
   "op": [
    {
     "t": "Na bok, coś miękkiego pod głowę, rozpiąć kołnierz, liczyć czas",
     "ok": 1,
     "wyj": "Po minucie drgawki słabną. Pan Stanisław chrapie na boku, drogi oddechowe są wolne."
    },
    {
     "t": "Przytrzymać ręce i nogi",
     "ok": 0,
     "wyj": "Drgawek nie da się przytrzymać. Trzeszczy bark."
    },
    {
     "t": "Włożyć coś między zęby",
     "ok": -1,
     "wyj": "Pęka ząb, odłamek trafia do gardła. Języka nie da się w ten sposób ochronić."
    },
    {
     "t": "Podać wodę i mówić do niego głośno",
     "ok": 0,
     "wyj": "Nie słyszy, a woda zostaje w ustach."
    }
   ],
   "dalej": "Drgawki trwają, twarz sinieje.",
   "dobrze": "Po napadzie jest senny, ale poznaje córkę. Wróć do badania.",
   "zle": "Napad minął, ale zostawił uraz barku i zachłystowe zapalenie płuc. O chodzeniu na razie nie ma mowy."
  },
  "sceny": {
   "dobry": {
    "img": "epi_nph",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Pół roku po zastawce. Warsztat pana Stanisława."
     ],
     [
      "zona",
      "Chodzi za mną po całym domu. Pierwszy raz od roku muszę go wyganiać."
     ],
     [
      "pac",
      "Półka krzywa."
     ],
     [
      "kruk",
      "Krzywa. Ale stoi. O panu zimą nie dało się powiedzieć ani jednego, ani drugiego."
     ],
     [
      "pac",
      "Napisali mi: Alzheimer. Już się żegnałem z wnukami, tak po trochu, żeby nie zauważyły."
     ],
     [
      "kruk",
      "Zauważyły."
     ],
     [
      "pac",
      "Mam coś dla pana. Skoczek. Z jesionu."
     ],
     [
      "kruk",
      "Jedyna figura, która umie przeskoczyć cudzy błąd. Będę grał tylko nim."
     ]
    ]
   },
   "zly": {
    "img": "epi_noc",
    "fx": "snieg",
    "d": [
     [
      "tekst",
      "Rok później. Kruk nad szachownicą, obok koperta z archiwum."
     ],
     [
      "nowicka",
      "Znalazł pan stare klisze Wierzbickiego?"
     ],
     [
      "kruk",
      "Komory jak balony. Każdy mógł to zobaczyć. Każdy zobaczył metrykę."
     ],
     [
      "nowicka",
      "Nie chodzi już wcale. Dzwoniłam do domu opieki."
     ],
     [
      "kruk",
      "Proszę zadzwonić jeszcze raz i zapytać, czy lubi szachy. W sobotę mam wolne."
     ]
    ]
   }
  }
 },
 "pit": {
  "id": "pit",
  "tytul": "Grom z jasnego nieba",
  "sub": "nagły ból głowy i krew w płynie, a tętniaka nie ma",
  "dz": "apopleksja_przysadki",
  "pilne": 2,
  "pacjent": {
   "n": "Jerzy Baran",
   "wiek": 58,
   "img": "er_mid_m"
  },
  "intro": "Czwartek wieczorem. Jerzego Barana (58 lat), stroiciela fortepianów, przywiozło pogotowie z sali koncertowej: w trakcie strojenia chwycił się za głowę, zwymiotował, teraz widzi podwójnie. Dyżurny rezydent na korytarzu mówi „pęknięty tętniak” i dzwoni po angio-TK.",
  "kruk": "Kruk staje z boku łóżka i czeka. Pan Jerzy zauważa go dopiero, gdy Kruk się odzywa. Kruk: „Słyszy pan ćwierć tonu fałszu, a nie widzi pan człowieka metr obok. To nie zaczęło się dzisiaj.”",
  "dowody": {
   "bol": {
    "t": "Nagły, najsilniejszy w życiu ból głowy przy pracy",
    "src": "pogotowie",
    "obj": "bol_glowy",
    "start": true
   },
   "dipl": {
    "t": "Podwójne widzenie od kilku godzin",
    "src": "objaw",
    "obj": "podwojne_widzenie",
    "start": true
   },
   "boki": {
    "t": "Nie zauważa osób stojących z boku",
    "src": "obserwacja Kruka",
    "obj": "ubytki_pola_widzenia",
    "start": true
   },
   "piorun": {
    "t": "Upadł przy fortepianie, „jakby go piorun trafił”, zwymiotował",
    "src": "rozmowa: kierowniczka sali",
    "za": [
     "krwotok_podpajeczynowkowy",
     "apopleksja_przysadki"
    ]
   },
   "niskie": {
    "t": "Ciśnienie bardzo niskie mimo silnego bólu",
    "src": "rozmowa: kierowniczka sali",
    "za": [
     "apopleksja_przysadki"
    ]
   },
   "lusterko": {
    "t": "Dwa razy otarł lusterko o bramę garażu",
    "src": "rozmowa: żona",
    "obj": "ubytki_pola_widzenia"
   },
   "zmeczenie": {
    "t": "Od roku senny, zmarznięty, bez ochoty na nic",
    "src": "rozmowa: żona",
    "za": [
     "apopleksja_przysadki"
    ]
   },
   "pol_roku": {
    "t": "Przyznaje: od pół roku nie widzi rzeczy z boku, na skrzyżowaniach kręci głową",
    "src": "rozmowa: pacjent",
    "za": [
     "apopleksja_przysadki"
    ],
    "pr": [
     "krwotok_podpajeczynowkowy",
     "migrena"
    ]
   },
   "bez_lekow": {
    "t": "Nie bierze leków przeciwkrzepliwych",
    "src": "rozmowa: pacjent"
   },
   "kark": {
    "t": "Kark sztywny",
    "src": "badanie przy łóżku",
    "obj": "sztywnosc_karku"
   },
   "goraczka": {
    "t": "Stan podgorączkowy",
    "src": "badanie przy łóżku",
    "obj": "goraczka"
   },
   "pole": {
    "t": "Nie widzi palców w zewnętrznych (skroniowych) częściach pola widzenia obu oczu",
    "src": "badanie przy łóżku",
    "obj": "ubytki_pola_widzenia",
    "za": [
     "apopleksja_przysadki"
    ],
    "pr": [
     "krwotok_podpajeczynowkowy",
     "zapalenie_opon",
     "udar_pnia",
     "wirusowe_zapalenie_opon"
    ]
   },
   "galki": {
    "t": "Prawe oko nie odwodzi się do końca; prawa powieka lekko opadnięta",
    "src": "badanie przy łóżku",
    "obj": "porazenie_galek"
   },
   "tk": {
    "t": "TK: zmiana w okolicy siodła tureckiego, do oceny w rezonansie",
    "src": "obrazowanie",
    "za": [
     "apopleksja_przysadki"
    ]
   },
   "lp": {
    "t": "Płyn mózgowo-rdzeniowy podbarwiony krwią",
    "src": "punkcja lędźwiowa",
    "za": [
     "krwotok_podpajeczynowkowy",
     "apopleksja_przysadki"
    ]
   },
   "angio": {
    "t": "Angio-TK: bez tętniaka",
    "src": "obrazowanie",
    "pr": [
     "krwotok_podpajeczynowkowy"
    ]
   },
   "mr": {
    "t": "MR: krwotok do guza przysadki, guz unosi i uciska skrzyżowanie wzrokowe",
    "src": "obrazowanie",
    "za": [
     "apopleksja_przysadki"
    ]
   },
   "kortyzol": {
    "t": "Kortyzol bardzo niski, hormony tarczycy obniżone przy niskim TSH",
    "src": "badanie krwi",
    "za": [
     "apopleksja_przysadki"
    ]
   },
   "posiew": {
    "t": "Posiew płynu jałowy",
    "src": "badanie płynu",
    "pr": [
     "zapalenie_opon"
    ]
   },
   "zapasc": {
    "t": "W nocy ciśnienie 80/50, trudny do dobudzenia",
    "src": "dyżur nocny",
    "za": [
     "apopleksja_przysadki"
    ]
   },
   "sweter": {
    "t": "Siedzi w grubym swetrze, choć na sali jest gorąco",
    "src": "obserwacja Kruka",
    "za": [
     "apopleksja_przysadki"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Jerzy Baran",
    "rola": "pacjent, 58 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Panie doktorze, w głowie mi huknęło jak pęknięta struna basowa. A teraz widzę pana podwójnie.",
      "op": [
       {
        "t": "Jak pan widział przed dzisiejszym dniem?",
        "do": "wzrok"
       },
       {
        "t": "Bierze pan leki rozrzedzające krew?",
        "do": "leki"
       },
       {
        "t": "Czy ostatnio czuł się pan inaczej?",
        "do": "samop"
       }
      ]
     },
     "wzrok": {
      "t": "Normalnie. Mam okulary do czytania nut, to wszystko.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     },
     "leki": {
      "t": "Nie, żadnych. Nawet aspiryny.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "bez_lekow"
     },
     "samop": {
      "t": "Starzeję się, panie doktorze. Śpię więcej, marznę. Ale kto nie marznie w filharmonii?",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "lusterko": {
      "t": "…Żona panu powiedziała. No tak. Od pół roku nie widzę, co jest z boku. Na skrzyżowaniach kręcę głową jak sowa. Myślałem, że to oczy, a na okulistę nie miałem czasu.",
      "daje": "pol_roku"
     },
     "pole": {
      "t": "Z boku nic? To dlatego potykam się o pulpity w orkiestrze."
     }
    },
    "domysl": "Nie wiem, panie doktorze. Głowa mi pęka."
   },
   "zona": {
    "n": "Krystyna Baran",
    "rola": "żona",
    "start": "s",
    "w": {
     "s": {
      "t": "On ma słuch absolutny, a ostatnio jakby gorzej widział. Śmialiśmy się z tego.",
      "op": [
       {
        "t": "Co pani zauważyła?",
        "do": "co"
       },
       {
        "t": "Czy zmienił się ostatnio?",
        "do": "zmiana"
       }
      ]
     },
     "co": {
      "t": "Dwa razy otarł lusterko o bramę garażu. On, który słyszy, że struna jest o ćwierć tonu za nisko!",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "lusterko"
     },
     "zmiana": {
      "t": "Od roku jest senny, ciągle zmarznięty, na nic nie ma ochoty. Myślałam, że to depresja.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "zmeczenie"
     }
    },
    "przedstaw": {
     "mr": {
      "t": "Guz? W głowie? I on z tym stroił fortepiany przez rok?"
     }
    },
    "domysl": "Nie wiem, panie doktorze."
   },
   "kierowniczka": {
    "n": "Iwona Sadowska",
    "rola": "kierowniczka sali koncertowej",
    "start": "s",
    "w": {
     "s": {
      "t": "Byłam przy nim, kiedy to się stało. Strasznie się przestraszyłam.",
      "op": [
       {
        "t": "Jak to wyglądało?",
        "do": "jak"
       },
       {
        "t": "Co mówił ratownik?",
        "do": "rat"
       }
      ]
     },
     "jak": {
      "t": "Stroił. Nagle chwycił się za głowę, krzyknął, że jakby go piorun trafił, i zwymiotował na pedały.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "piorun"
     },
     "rat": {
      "t": "Ratownik mierzył ciśnienie dwa razy. Mówił, że bardzo niskie, i że przy takim bólu to dziwne.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "niskie"
     }
    },
    "przedstaw": {},
    "domysl": "Ja się zajmuję salą, nie medycyną."
   }
  },
  "bed": {
   "oczy": {
    "porazenie": {
     "oko": "P",
     "kier": "bok"
    },
    "opad": {
     "P": 0.25,
     "L": 0
    }
   },
   "rys": {
    "sp": {
     "seed": 61,
     "drz": 0.08
    },
    "zg": {
     "kolo": 0.35
    },
    "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze. Rysuje, kręcąc głową, żeby objąć wzrokiem całą kartkę."
   },
   "opony": {
    "kark": 1,
    "kernig": 1,
    "brudz": 0
   },
   "pole": {
    "typ": "skroniowe"
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "podbarwiony krwią",
    "upust": false
   }
  },
  "exam": {
   "reka:szyja": {
    "t": "Kark sztywny: przy przyginaniu głowy do klatki pan Jerzy jęczy z bólu.",
    "daje": "kark"
   },
   "reka:glowa": {
    "t": "Czoło ciepłe; termometr pokazuje stan podgorączkowy.",
    "daje": "goraczka"
   },
   "reka:oczy": {
    "t": "Badanie pola widzenia metodą konfrontacji: z każdym okiem osobno nie widzi palców w zewnętrznej, skroniowej części pola widzenia.",
    "daje": "pole"
   },
   "steto:klatka": {
    "t": "Tętno szybkie, ciśnienie 92/58, choć pacjent krzyczy z bólu.",
    "daje": "niskie"
   },
   "glos:glowa": "Przytomny, zorientowany, mówi z trudem z powodu bólu.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne."
  },
  "bedmap": {
   "Ruchy gałek": {
    "nie odwodzi": "galki"
   },
   "Punkcja lędźwiowa": "lp"
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Zmiana w okolicy siodła tureckiego. Radiolożka prosi o rezonans.",
    "daje": "tk"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Płyn podbarwiony krwią. Rezydent triumfuje: „Krwotok podpajęczynówkowy!”.",
    "daje": "lp",
    "obraz": {
     "typ": "plyn",
     "k": "krwisty"
    },
    "ryz": {
     "id": "lp_guz",
     "zanim": [
      "tk",
      "mr"
     ],
     "naj": "Zrób TK albo rezonans głowy.",
     "fx": "zrenica",
     "t": "Po kilku kroplach płynu pan Jerzy przestaje odpowiadać, a źrenica się poszerza. Igła wyjęta, głowa w górę, anestezjolog w drodze. Nikt nie sprawdził, co jest w czaszce."
    }
   },
   "angio": {
    "n": "Angio-TK",
    "h": 1,
    "t": "Tętnice mózgu bez tętniaka.",
    "daje": "angio"
   },
   "mr": {
    "n": "MR przysadki",
    "h": 2,
    "t": "Krwotok do guza przysadki. Guz unosi i uciska skrzyżowanie wzrokowe.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_pituitary",
     "w": [
      62,
      61,
      10
     ]
    }
   },
   "hormony": {
    "n": "Kortyzol, TSH, hormony tarczycy",
    "h": 1,
    "t": "Kortyzol bardzo niski. Hormony tarczycy obniżone przy niskim TSH. Niedobory ACTH i TSH mogą zagrażać życiu.",
    "daje": "kortyzol"
   },
   "posiew": {
    "n": "Posiew płynu",
    "h": 2,
    "t": "Jałowy.",
    "daje": "posiew"
   }
  },
  "leczenie": [
   {
    "id": "ster",
    "t": "Glikokortykosteroid dożylnie od razu",
    "ok": 1,
    "wyj": "Niedobór ACTH i kortyzolu grozi zapaścią krążeniową. W urazie mózgu steroidy szkodzą; tutaj ratują życie."
   },
   {
    "id": "op",
    "t": "Pilne odbarczenie przezklinowe guza",
    "ok": 1,
    "op": true,
    "wyj": "Nagłe ubytki pola widzenia i porażenia gałek to wskazanie do szybkiej operacji."
   },
   {
    "id": "horm",
    "t": "Ocenić i uzupełniać niedobory hormonów, kontrola przysadki po 3 i 6 miesiącach",
    "ok": 1,
    "wyj": "Niedoczynność przysadki może rozwinąć się nagle i utrzymywać po operacji."
   },
   {
    "id": "plyny",
    "t": "Płyny dożylne i monitorowanie ciśnienia",
    "ok": 0,
    "wyj": "Rozsądne leczenie podtrzymujące."
   },
   {
    "id": "koil",
    "t": "Angiografia i koiling tętniaka",
    "ok": -1,
    "wyj": "Angio-TK nie pokazała tętniaka. Krew w płynie dało krwawienie do guza przysadki."
   },
   {
    "id": "abx",
    "t": "Tylko antybiotyk, jak w zapaleniu opon, i obserwacja",
    "ok": -1,
    "wyj": "Posiew jest jałowy, a obraz wyjaśnia rezonans. Sam antybiotyk nie odbarczy skrzyżowania wzrokowego."
   },
   {
    "id": "czekaj",
    "t": "Odczekać tydzień, aż krwiak się wchłonie, operować planowo",
    "ok": -1,
    "wyj": "Przy nagłych zaburzeniach widzenia operuje się szybko; czekanie grozi trwałą utratą wzroku."
   }
  ],
  "wymaga": [
   "mr",
   "kortyzol"
  ],
  "dni": {
   "2": {
    "t": "Nowy dzień. W nocy ciśnienie spadło do 80/50, a pan Jerzy był trudny do dobudzenia. Dyżurny podał płyny.",
    "daje": [
     "zapasc"
    ]
   }
  },
  "operacja": {
   "n": "Odbarczenie przezklinowe",
   "sala": "pit_op",
   "kroki": [
    "Pan Jerzy podpisuje zgodę drżącą ręką. Pyta tylko, czy będzie widział klawisze."
   ]
  },
  "epilog": {
   "dobry": "Po operacji pole widzenia wraca prawie w całości. Pan Jerzy codziennie bierze hormony i co pół roku przychodzi na kontrolę. Kruk dostaje od niego nastrojony kamerton z wygrawerowanym „a = 440”. Odtąd stuka nim w termos, kiedy rezydenci się mylą.",
   "zly": "Pan Jerzy przeżywa, ale skrzyżowanie wzrokowe było uciskane za długo. Fortepiany stroi dalej, na słuch. Na skrzyżowania prowadzi go żona.",
   "smierc": "W sali koncertowej ktoś zostawia na klapie fortepianu klucz do strojenia. Koncert się odbywa. Instrument stroi, bo zdążył go skończyć."
  },
  "zrodla": [
   {
    "tytul": "Generalized Hypopituitarism (J.D. Carmichael)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/generalized-hypopituitarism",
    "dostep": "2026-12-23"
   },
   {
    "tytul": "How to Assess the Cranial Nerves",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves",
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
  "poziom": 4,
  "odprawa": [
   {
    "kto": "zielinski",
    "h": "krwotok_podpajeczynowkowy",
    "t": "Najsilniejszy ból głowy w życiu, nagle. Pęknięty tętniak, dopóki angio-TK nie powie inaczej.",
    "spr": "Angio-TK. I zapytaj, czy ze wzrokiem było coś nie tak już wcześniej.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "zapalenie_opon",
    "t": "Ból głowy i wymioty. Zanim wszyscy pobiegną na salę, sprawdziłabym, czy to nie zakażenie.",
    "spr": "Temperatura, kark, a z płynu posiew.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "migrena",
    "t": "Silny ból głowy z wymiotami i zaburzeniami widzenia. Migrena też musi trafić na tablicę, choćby po to, żeby ją skreślić.",
    "spr": "Zapytaj, od jak dawna źle widzi i czy zaburzenia mijają.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "apopleksja_przysadki",
    "t": "Nie widzi ludzi z boku i dwoi mu się w oczach. Szukałabym w okolicy siodła, pod skrzyżowaniem wzrokowym.",
    "spr": "Pole widzenia każdego oka osobno, kortyzol i rezonans przysadki.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "udar_pnia",
    "t": "Nagle, wymioty, podwójne widzenie. Pień mózgu też tak krzyczy.",
    "spr": "Zbadaj pole widzenia: ubytek po bokach w obu oczach nie pochodzi z pnia.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "wirusowe_zapalenie_opon",
    "t": "Kark, ból głowy, może gorączka. Jeśli nie bakteria, to może wirus.",
    "spr": "Pole widzenia i płyn. Zapalenie opon nie zabiera widzenia z boków.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "przysadka"
   ],
   "co": [
    "naczyniowe",
    "guz"
   ],
   "pilne": [
    "natychmiast",
    "dzis"
   ],
   "wsk": {
    "gdzie": "Ubytki w skroniowych częściach pola widzenia obu oczu i porażenie gałki. Co leży tuż pod skrzyżowaniem wzrokowym?",
    "co": "Nagły ból „jak piorun” u kogoś, kto od miesięcy gorzej widział z boku.",
    "pilne": "Bardzo niskie ciśnienie i niski kortyzol: to zagraża życiu."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "piorun",
     "niskie"
    ],
    "t": "W telewizorze w pokoju lekarskim leci „Dyżur do świtu”. Serialowy lekarz mierzy ciśnienie pacjentowi z bólem głowy: 220 na 120.",
    "m": "W serialu ciśnienie skacze w górę. U nas najgorszy ból głowy w życiu i ciśnienie leci w dół. Coś odcięło mu hormony, które trzymają ciśnienie."
   },
   {
    "wym": [
     "boki"
    ],
    "t": "Kruk patrzy przez wizjer w drzwiach dyżurki. Widzi środek korytarza, boków nie.",
    "m": "Widzi środek, nie widzi boków, w obu oczach. Co leży tuż pod skrzyżowaniem dróg wzrokowych? Zbadaj pole widzenia."
   }
  ],
  "zblizenie": {
   "n": "Dłonie pana Jerzego",
   "img": "close_hands",
   "w": [
    36,
    27,
    18
   ],
   "t0": "Dłonie stroiciela fortepianów leżą na kołdrze.",
   "t": "Kruk: „Wszyscy patrzą na palce. A ja na rękaw. Gruba wełna, a na sali dwadzieścia sześć stopni. On marznie od dawna.”",
   "daje": "sweter"
  },
  "nagly": {
   "n": "przełom nadnerczowy",
   "po": 3,
   "fx": "zapasc",
   "mon": {
    "hr": 134,
    "spo2": 94,
    "rr": "65/35"
   },
   "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/secondary-adrenal-insufficiency",
   "t": "Pan Jerzy robi się szary i spocony. Mamrocze coś o strunie basowej, ciśnienie leci w dół mimo kroplówki. Przysadka nie działa, więc nadnercza milczą.",
   "op": [
    {
     "t": "Glikokortykosteroid dożylnie i płyny, bez czekania na wyniki",
     "ok": 1,
     "wyj": "Po kwadransie ciśnienie wraca. „C dwukreślne”, mówi pan Jerzy wyraźnie. Zgadza się z alarmem monitora."
    },
    {
     "t": "Najpierw pobrać kortyzol i poczekać na wynik",
     "ok": 0,
     "wyj": "Laboratorium odbiera próbkę. Wynik za godzinę. Chory tyle nie ma."
    },
    {
     "t": "Tabletka z hormonem tarczycy",
     "ok": -1,
     "wyj": "Hormon tarczycy przyspiesza zużycie resztek kortyzolu. Ciśnienie spada do zera."
    },
    {
     "t": "Lek przeciwbólowy i zgasić światło",
     "ok": 0,
     "wyj": "Cicho, ciemno i coraz niższe ciśnienie."
    }
   ],
   "dalej": "Przestaje otwierać oczy.",
   "dobrze": "Steroid zostaje w zleceniach na stałe. Teraz dokończ diagnostykę.",
   "zle": "We wstrząsie serce nie wytrzymało."
  },
  "zwloka": {
   "od": 2,
   "t": "Ciśnienie jest niskie, a pole widzenia zwęża się z godziny na godzinę.",
   "smierc": "Bez hydrokortyzonu wstrząs wrócił w nocy. Drugi raz nie udało się go odwrócić."
  },
  "sceny": {
   "dobry": {
    "img": "epi_pit",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Jesień. Pusta sala koncertowa, godzina przed próbą."
     ],
     [
      "pacjent",
      "Słyszy pan? Tu jeszcze drży."
     ],
     [
      "kruk",
      "Nie słyszę. Ale ja nie słyszę też, kiedy rezydenci mają rację."
     ],
     [
      "pacjent",
      "Tamten na korytarzu mówił: tętniak."
     ],
     [
      "kruk",
      "Mówił głośno i szybko. To często mylą z wiedzą."
     ],
     [
      "zona",
      "Bierze tabletki co rano, sama pilnuję. I widzi mnie już nawet z boku."
     ],
     [
      "kruk",
      "To akurat radziłbym panu docenić. Połowa mężów tego nie potrafi, a mają zdrowe przysadki."
     ]
    ]
   },
   "zly": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Do gabinetu wchodzi pani Baran, prowadząc męża pod rękę."
     ],
     [
      "pacjent",
      "Fortepian stroję dalej. Uszy mi zostały."
     ],
     [
      "kruk",
      "Oczy też mogły zostać."
     ],
     [
      "pacjent",
      "Nie mam żalu."
     ],
     [
      "kruk",
      "To niedobrze. Ktoś powinien mieć. Ja mam."
     ]
    ]
   },
   "smierc": {
    "img": "epi_puste",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Sala numer cztery. Na szafce leży kamerton."
     ],
     [
      "nowicka",
      "Ciśnienie spadało od wieczora. Zapisałam to. Zapisałam i poszłam dalej."
     ],
     [
      "kruk",
      "Zapisywanie to połowa medycyny. Druga połowa to zdziwić się tym, co się zapisało."
     ],
     [
      "nowicka",
      "Żona pytała, czy cierpiał."
     ],
     [
      "kruk",
      "Pójdę do niej ze mną pani czy sama?"
     ],
     [
      "nowicka",
      "Z panem."
     ]
    ]
   }
  }
 },
 "tc": {
  "id": "tc",
  "tytul": "Pies, który poluje",
  "sub": "chód, pęcherz i pamięć jak w wodogłowiu, ale płyn mówi co innego",
  "dz": "neurocysticerkoza_crassiceps",
  "poziom": 4,
  "pacjent": {
   "n": "Zofia Kmiecik",
   "wiek": 74,
   "img": "er_old_f"
  },
  "intro": "Poniedziałek. Zofię Kmiecik (74 lata), emerytowaną listonoszkę ze wsi pod lasem, przywiozła córka ze skierowaniem z przychodni: „wodogłowie normotensyjne, do zastawki”. Od ponad roku coraz gorzej chodzi, nie trzyma moczu i zapomina. Rezydent Zieliński już szuka terminu na sali.",
  "kruk": "Kruk zdejmuje z płaszcza pani Zofii długi, rudy kłak sierści i ogląda go pod lampą. Kruk: „Pani nie mieszka sama. A my jeszcze nie wiemy, z kim.”",
  "dowody": {
   "chod": {
    "t": "Od ponad roku coraz gorzej chodzi, chwieje się",
    "src": "objaw",
    "obj": "ataksja",
    "start": true
   },
   "mocz": {
    "t": "Nie trzyma moczu",
    "src": "objaw",
    "obj": "nietrzymanie_moczu",
    "start": true
   },
   "pamiec": {
    "t": "Zapomina, myli daty",
    "src": "objaw",
    "obj": "otepienie",
    "start": true
   },
   "skierowanie": {
    "t": "Skierowanie z przychodni: „wodogłowie normotensyjne, do zastawki”",
    "src": "dokumentacja",
    "za": [
     "wodoglowie_normotensyjne"
    ],
    "start": true
   },
   "rece": {
    "t": "Od kilku miesięcy słabną też ręce, bardziej lewa",
    "src": "rozmowa: pacjentka",
    "obj": "niedowlad_czterokonczynowy",
    "pr": [
     "wodoglowie_normotensyjne"
    ]
   },
   "zima": {
    "t": "Zaczęło się zimą, ponad rok temu, i z miesiąca na miesiąc jest gorzej",
    "src": "rozmowa: córka"
   },
   "odpornosc": {
    "t": "Nie choruje przewlekle, nie bierze leków obniżających odporność",
    "src": "rozmowa: pacjentka"
   },
   "pies": {
    "t": "W domu pies Burek, który biega wolno po polach i pod lasem",
    "src": "rozmowa: córka"
   },
   "myszy": {
    "t": "Burek łapie myszy i przynosi je pod drzwi",
    "src": "rozmowa: weterynarz",
    "za": [
     "neurocysticerkoza_crassiceps"
    ]
   },
   "odrobacz": {
    "t": "Burek od lat nie był odrobaczany",
    "src": "rozmowa: weterynarz",
    "za": [
     "neurocysticerkoza_crassiceps"
    ]
   },
   "lisy": {
    "t": "Pod wsią często widać lisy",
    "src": "rozmowa: weterynarz"
   },
   "rece_pies": {
    "t": "Przyznaje: sprząta po psie gołymi rękami i nie zawsze myje ręce przed jedzeniem",
    "src": "rozmowa: pacjentka",
    "za": [
     "neurocysticerkoza_crassiceps"
    ]
   },
   "tylko_tk": {
    "t": "Neurolog z przychodni widział tylko TK z dużymi komorami; punkcji nie robiono",
    "src": "rozmowa: neurolog"
   },
   "niedowlad": {
    "t": "Niedowład czterech kończyn, wyraźniejszy po lewej, napięcie mięśni wzmożone",
    "src": "badanie przy łóżku",
    "obj": "niedowlad_czterokonczynowy",
    "pr": [
     "wodoglowie_normotensyjne"
    ]
   },
   "poznawcze": {
    "t": "Nie pamięta śniadania, myli daty, ale rozumie polecenia",
    "src": "badanie przy łóżku",
    "obj": "zaburzenia_pamieci"
   },
   "tk": {
    "t": "TK: komory poszerzone, bardziej po prawej; bez zmian w miąższu mózgu",
    "src": "obrazowanie",
    "za": [
     "wodoglowie_normotensyjne",
     "neurocysticerkoza_crassiceps"
    ],
    "pr": [
     "guz_mozgu"
    ]
   },
   "mr": {
    "t": "MR z kontrastem: wzmocnienie jak w postaci podpajęczynówkowej; torbieli nie widać; rdzeń bez zmian",
    "src": "obrazowanie",
    "za": [
     "neurocysticerkoza_crassiceps"
    ],
    "pr": [
     "guz_mozgu",
     "guz_kregoslupa"
    ]
   },
   "plyn_eo": {
    "t": "Płyn: jałowe zapalenie opon. Białko podwyższone, glukoza prawidłowa, komórek więcej, 12% eozynofilów",
    "src": "punkcja lędźwiowa",
    "za": [
     "neurocysticerkoza_crassiceps"
    ],
    "pr": [
     "wodoglowie_normotensyjne"
    ]
   },
   "mikro": {
    "t": "Rozszerzone badania mikrobiologiczne płynu i krwi ujemne",
    "src": "badanie płynu",
    "pr": [
     "bakteryjne_zapalenie_opon",
     "neurokila"
    ]
   },
   "autoimm": {
    "t": "Panele przeciwciał autoimmunologicznych i paranowotworowych ujemne",
    "src": "badanie krwi i płynu",
    "pr": [
     "anty_nmdar"
    ]
   },
   "krew": {
    "t": "Morfologia krwi z rozmazem prawidłowa",
    "src": "badanie krwi",
    "zle_pr": [
     "neurocysticerkoza_crassiceps"
    ],
    "pul": "Prawidłowa morfologia z rozmazem nie wyklucza zakażenia: w opisanym przypadku krew była bez zmian, a eozynofile były w płynie."
   },
   "serologia": {
    "t": "Serologia na Taenia solium (Western blot) w surowicy i płynie: wynik wątpliwy",
    "src": "badanie krwi i płynu",
    "za": [
     "neurocysticerkoza_crassiceps",
     "neurocysticerkoza_solium"
    ]
   },
   "pcr": {
    "t": "PCR płynu (gen 12S rRNA tasiemców) dodatni; sekwencja w 100% zgodna z Taenia crassiceps",
    "src": "badanie płynu",
    "za": [
     "neurocysticerkoza_crassiceps"
    ],
    "pr": [
     "neurocysticerkoza_solium"
    ]
   },
   "paznokcie": {
    "t": "Ziemia pod paznokciami: kopie w ogrodzie gołymi rękami",
    "src": "obserwacja Kruka",
    "za": [
     "neurocysticerkoza_crassiceps"
    ]
   },
   "truskawki": {
    "t": "Truskawki i sałata rosną tam, gdzie biegają lisy i pies; je je prosto z grządki",
    "src": "wizyta domowa",
    "za": [
     "neurocysticerkoza_crassiceps"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Zofia Kmiecik",
    "rola": "pacjentka, 74 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Nogi mnie nie słuchają, panie doktorze. I głowa już nie ta. Czterdzieści lat roznosiłam listy, każdy adres pamiętałam.",
      "op": [
       {
        "t": "Czy coś jeszcze osłabło?",
        "do": "rece"
       },
       {
        "t": "Choruje pani przewlekle, bierze leki?",
        "do": "leki"
       },
       {
        "t": "Kto z panią mieszka?",
        "do": "kto"
       }
      ]
     },
     "rece": {
      "t": "Ręce. Lewa bardziej. Szklanki nie utrzymam.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "rece"
     },
     "leki": {
      "t": "Nic nie biorę. Zdrowa byłam jak ryba, dopóki to się nie zaczęło.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "odpornosc"
     },
     "kto": {
      "t": "Sama. No, z Burkiem. Ale pies to pies, czysty jest, ja o niego dbam.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "myszy": {
      "t": "…No przynosi te myszy. I sprzątam po nim, jak każdy. Gołymi rękami, rękawiczek nie będę zakładać we własnym ogródku. A myć… nie zawsze, przyznaję.",
      "daje": "rece_pies"
     },
     "odrobacz": {
      "t": "Odrobaczać? Przecież on zdrowy jak koń."
     }
    },
    "domysl": "Nie wiem, panie doktorze. Ja się na tym nie znam."
   },
   "corka": {
    "n": "Ewa Kmiecik",
    "rola": "córka",
    "start": "s",
    "w": {
     "s": {
      "t": "W przychodni powiedzieli: wodogłowie, zastawka i będzie dobrze. Chcę tylko, żeby mama znowu chodziła.",
      "op": [
       {
        "t": "Kiedy to się zaczęło?",
        "do": "kiedy"
       },
       {
        "t": "Czy mama ma zwierzęta?",
        "do": "pies"
       }
      ]
     },
     "kiedy": {
      "t": "Zimą, ponad rok temu. Najpierw nogi, potem pęcherz, potem pamięć. Z miesiąca na miesiąc gorzej.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "zima"
     },
     "pies": {
      "t": "Burka. Kundel, biega luzem po polach, pod sam las. Mama go karmi z ręki i śpi z nim na kanapie.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "pies"
     }
    },
    "przedstaw": {
     "plyn_eo": {
      "t": "Zapalenie? Przecież mówili, że to tylko za dużo płynu w głowie."
     }
    },
    "domysl": "Nie wiem, panie doktorze."
   },
   "weterynarz": {
    "n": "Lek. wet. Marek Sowa",
    "rola": "weterynarz z gminy (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Burek Kmiecików? Znam. Wesoły pies, niczego się nie boi.",
      "op": [
       {
        "t": "Czym się zajmuje na co dzień?",
        "do": "mysz"
       },
       {
        "t": "Kiedy był odrobaczany?",
        "do": "odr"
       },
       {
        "t": "Jakie dzikie zwierzęta są pod wsią?",
        "do": "lis"
       }
      ]
     },
     "mysz": {
      "t": "Poluje. Myszy łapie lepiej niż kot i przynosi je pani Zofii pod drzwi, jak prezenty.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "myszy"
     },
     "odr": {
      "t": "Sprawdzam kartę… Nigdy. Szczepiony na wściekliznę i tyle.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "odrobacz"
     },
     "lis": {
      "t": "Lisy. Podchodzą pod zabudowania, zwłaszcza zimą.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "lisy"
     }
    },
    "przedstaw": {},
    "domysl": "To pytanie do lekarza od ludzi."
   },
   "neurolog": {
    "n": "Dr Adam Lipski",
    "rola": "neurolog z przychodni (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Pani Kmiecik? Typowa triada: chód, pęcherz, pamięć. Duże komory w TK. Dałem skierowanie.",
      "op": [
       {
        "t": "Czy robiono punkcję lędźwiową?",
        "do": "lp"
       }
      ]
     },
     "lp": {
      "t": "Nie. Widziałem tylko tomografię. Kolejka na rezonans była na pół roku.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "tylko_tk"
     }
    },
    "przedstaw": {
     "plyn_eo": {
      "t": "Eozynofile w płynie? Tego się nie spodziewałem. Dobrze, że ktoś zrobił punkcję."
     },
     "rece": {
      "t": "Ręce też? O tym mi nie mówiła."
     }
    },
    "domysl": "Proszę pytać o konkrety."
   }
  },
  "bed": {
   "mozdzek": {
    "chod": "ataktyczny",
    "romberg": false
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty; próbki do badań",
    "upust": false
   },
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
   },
   "odr": {
    "bic": {
     "P": 2,
     "L": 2
    },
    "sko": {
     "P": 2,
     "L": 2
    },
    "klonus": {
     "P": 0,
     "L": 1
    }
   }
  },
  "exam": {
   "reka:dlonL": {
    "t": "Lewa ręka wyraźnie słabsza, opada szybko; napięcie mięśni wzmożone.",
    "daje": "niedowlad"
   },
   "reka:dlonP": {
    "t": "Prawa ręka też słabsza i opada, choć mniej niż lewa.",
    "daje": "niedowlad"
   },
   "mlotek:kolanoL": "Napięcie mięśni nóg wzmożone, sprężyste; lewa noga słabsza.",
   "mlotek:kolanoP": "Napięcie mięśni nóg wzmożone, sprężyste; prawa noga nieco silniejsza od lewej.",
   "glos:glowa": {
    "t": "Nie pamięta, co jadła na śniadanie, myli daty, ale rozumie polecenia.",
    "daje": "poznawcze"
   }
  },
  "bedmap": {
   "Chód": {
    "ataktyczny": "chod"
   },
   "Punkcja lędźwiowa": "plyn_eo"
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Komory poszerzone, bardziej po prawej. Miąższ mózgu bez zmian.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_asym",
     "w": [
      56,
      50,
      20
     ],
     "tk": 1
    }
   },
   "lp": {
    "n": "Punkcja lędźwiowa z badaniem płynu",
    "h": 2,
    "t": "Jałowe zapalenie opon: białko podwyższone, glukoza prawidłowa, więcej komórek, wśród nich 12% eozynofilów.",
    "daje": "plyn_eo",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    },
    "ryz": {
     "id": "lp_wod",
     "zanim": [
      "tk",
      "mr"
     ],
     "naj": "Zrób TK głowy.",
     "fx": "zrenica",
     "t": "Przy pierwszych kroplach pani Zofia przestaje mówić, a źrenica się rozszerza. Igła wyjęta. Komory są szerokie i nikt nie sprawdził, dlaczego."
    }
   },
   "krew": {
    "n": "Morfologia z rozmazem",
    "h": 1,
    "t": "Prawidłowa.",
    "daje": "krew"
   },
   "mr": {
    "n": "MR głowy i rdzenia z kontrastem",
    "h": 2,
    "t": "Poszerzone komory, wzmocnienie po kontraście jak w postaci podpajęczynówkowej. Torbieli nie widać. Rdzeń bez zmian.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_tc",
     "w": [
      62,
      50,
      20
     ]
    }
   },
   "mikro": {
    "n": "Badania mikrobiologiczne płynu i krwi",
    "h": 2,
    "t": "Ujemne.",
    "daje": "mikro",
    "wym": [
     "plyn_eo"
    ]
   },
   "autoimm": {
    "n": "Panele przeciwciał autoimmunologicznych",
    "h": 2,
    "t": "Ujemne.",
    "daje": "autoimm",
    "wym": [
     "plyn_eo"
    ]
   },
   "serologia": {
    "n": "Serologia w kierunku wągrzycy (Taenia solium)",
    "h": 2,
    "t": "Wynik wątpliwy w surowicy i płynie. Laboratorium proponuje badanie molekularne płynu.",
    "daje": "serologia",
    "wym": [
     "plyn_eo"
    ]
   },
   "pcr": {
    "n": "PCR płynu na tasiemce z sekwencjonowaniem",
    "h": 3,
    "t": "Dodatni. Sekwencja w 100% zgodna z Taenia crassiceps, tasiemcem, którego dorosła postać żyje głównie u lisów.",
    "daje": "pcr",
    "wym": [
     "serologia"
    ]
   }
  },
  "leczenie": [
   {
    "id": "leki",
    "t": "Albendazol z prazykwantelem i deksametazonem",
    "ok": 1,
    "wyj": "Leki przeciwpasożytnicze niszczą larwy; deksametazon łagodzi odczyn zapalny, który wywołuje ich obumieranie."
   },
   {
    "id": "dlugo",
    "t": "Długie leczenie i kontrola płynu (PCR) także po jego zakończeniu",
    "ok": 1,
    "wyj": "W opisanym przypadku po odstawieniu leków zakażenie wróciło: płyn trzeba kontrolować."
   },
   {
    "id": "pies",
    "t": "Odrobaczyć Burka i odrobaczać go regularnie",
    "ok": 1,
    "wyj": "Autorzy opisu zalecają regularne odrobaczanie psów."
   },
   {
    "id": "zast_r",
    "t": "Zastawka, jeśli wodogłowie mimo leczenia będzie narastać",
    "ok": 0,
    "wyj": "W postaci podpajęczynówkowej zastawka bywa potrzebna (CDC). W opisanym przypadku jej nie zakładano."
   },
   {
    "id": "zast",
    "t": "Sama zastawka, jak w wodogłowiu normotensyjnym",
    "ok": -1,
    "wyj": "Zastawka nie usuwa pasożyta. Zapalenie w płynie wskazuje zakażenie, które trzeba leczyć."
   },
   {
    "id": "abx",
    "t": "Antybiotyk jak w bakteryjnym zapaleniu opon",
    "ok": -1,
    "wyj": "Zapalenie jest jałowe: glukoza prawidłowa, badania mikrobiologiczne ujemne."
   },
   {
    "id": "stop",
    "t": "Zakończyć leczenie po pierwszym ujemnym PCR",
    "ok": -1,
    "wyj": "W opisanym przypadku zakażenie wróciło miesiąc po odstawieniu leków."
   }
  ],
  "wymaga": [
   "plyn_eo",
   "pcr"
  ],
  "dni": {
   "2": {
    "t": "Nowy dzień. W nocy pani Zofia na chwilę nie poznała córki. Burek czeka w samochodzie na parkingu."
   }
  },
  "odprawa": [
   {
    "kto": "zielinski",
    "h": "wodoglowie_normotensyjne",
    "t": "Chód, mocz, pamięć. Triada jak z podręcznika, komory duże, termin na zastawkę już mam.",
    "spr": "Sprawdź, czy słabną tylko nogi. I zbadaj płyn, zanim ktokolwiek założy zastawkę.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "guz_mozgu",
    "t": "Pogarsza się od ponad roku, z miesiąca na miesiąc. Guz trzeba wykluczyć.",
    "spr": "Rezonans z kontrastem.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "neurokila",
    "t": "Otępienie i chwiejny chód? Kiłę układu nerwowego łatwo przeoczyć, bo nikt o nią nie pyta. A tak w ogóle: czy ona ma zwierzęta?",
    "spr": "Punkcja lędźwiowa i badania mikrobiologiczne płynu.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "neurocysticerkoza_solium",
    "t": "Wieś, grządki, zwierzęta. Tasiemiec uzbrojony potrafi zająć mózg i płyn wokół niego.",
    "spr": "Serologia, a gdy wynik będzie wątpliwy, PCR z sekwencją.",
    "etap": 2
   },
   {
    "kto": "nowicka",
    "h": "anty_nmdar",
    "t": "Zapalenie autoimmunologiczne też zabiera pamięć. Rzadko w tym wieku, ale da się to sprawdzić.",
    "spr": "Panel przeciwciał w płynie i surowicy.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "guz_kregoslupa",
    "t": "Jeśli słabną i nogi, i ręce, to może winna jest szyja, a nie komory.",
    "spr": "Siła i napięcie rąk, potem rezonans także rdzenia.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "neurocysticerkoza_crassiceps",
    "t": "Pies, który łapie myszy, i praca w ziemi gołymi rękami. Jest taki tasiemiec lisów i psów. Rzadki, ale ktoś musi go powiesić na tablicy.",
    "spr": "Płyn: szukaj eozynofilów. Potem PCR w kierunku tasiemców.",
    "wym": [
     "myszy",
     "odrobacz",
     "plyn_eo",
     "rece_pies"
    ],
    "etap": 3
   }
  ],
  "lok": {
   "gdzie": [
    "mozg",
    "komory"
   ],
   "co": [
    "zapalenie"
   ],
   "pilne": [
    "dzis",
    "planowo"
   ],
   "wsk": {
    "gdzie": "Komory są duże, ale płyn krąży także wokół mózgu, pod oponami. Gdzie płyn się zapala?",
    "co": "Białko w górę, glukoza prawidłowa, więcej komórek, eozynofile. To nie jest tylko za dużo płynu.",
    "pilne": "Choroba narasta od ponad roku. Najpierw opanuj objawy, leczenie przeciwpasożytnicze rzadko bywa nagłe."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "skierowanie",
     "plyn_eo"
    ],
    "t": "Dwie salowe pchają identyczne wózki z pościelą. Na jednym czysta, na drugim brudna. Z daleka nie do odróżnienia.",
    "m": "Z daleka to wodogłowie normotensyjne: chód, pęcherz, pamięć, duże komory. Z bliska w płynie jest zapalenie. Zapytaj, kto albo co mieszka z panią Zofią."
   },
   {
    "wym": [
     "pies",
     "serologia"
    ],
    "t": "Kot oddziałowej przynosi mysz pod drzwi dyżurki i dumnie siada obok.",
    "m": "Mysz, pies, człowiek. Wątpliwy wynik na jednego tasiemca to wskazówka, że chodzi o tasiemca, tylko może nie tego. Zleć badanie, które odczyta gatunek."
   }
  ],
  "epilog": {
   "dobry": "Po leczeniu pani Zofia znowu rozwiązuje krzyżówki i poznaje wnuki. Niedowład nie ustępuje: przeprowadza się do domu opieki, a Burek do córki, regularnie odrobaczany. Kruk przypina na tablicy zdjęcie psa z podpisem „żywiciel?”. Zieliński oddaje termin na sali.",
   "zly": "Pani Zofia wraca po miesiącu, bardziej splątana. Zapalenie w płynie trwa, a Burek dalej przynosi myszy pod drzwi.",
   "smierc": "Burek czeka na parkingu do wieczora. Potem córka otwiera drzwi samochodu i długo z nim siedzi."
  },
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
   }
  ],
  "zblizenie": {
   "n": "Paznokcie pani Zofii",
   "img": "close_nails",
   "w": [
    84,
    72,
    34
   ],
   "t0": "Pani Zofia chowa dłonie pod koc. Kruk prosi, żeby je pokazała.",
   "t": "Kruk: „Ziemia. Świeża. Pani grzebie w grządkach bez rękawic, a potem kroi chleb.”",
   "daje": "paznokcie"
  },
  "wizyta": {
   "n": "Ogród pani Zofii",
   "img": "scene_garden",
   "hit": "scene_garden",
   "h": 2.5,
   "t": "Dom stoi pod samym lasem. Córka otwiera furtkę, Burek wychodzi się przywitać. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "pies": {
     "n": "Burek",
     "t": "Wesoły, sierść w błocie. Córka: „Biega, gdzie chce. Wraca, jak zgłodnieje”.",
     "daje": "pies"
    },
    "buda": {
     "n": "buda",
     "t": "W słomie resztki mysiego ogonka. Burek poluje.",
     "daje": "myszy"
    },
    "siatka": {
     "n": "dziura w siatce",
     "t": "Siatka podkopana i wygięta od strony lasu. Na drucie wisi rudy włos, krótszy niż sierść Burka.",
     "daje": "lisy"
    },
    "tropy": {
     "n": "ślady na ścieżce",
     "t": "Małe, wąskie tropy w jednej linii, od dziury w siatce ścieżką między grządkami. Lis.",
     "daje": "lisy"
    },
    "truskawki": {
     "n": "truskawki",
     "t": "Niskie krzaczki tuż przy tropach. Córka: „Mama je prosto z krzaka, mówi, że mycie psuje smak”. Jaja tasiemca trafiają do człowieka przez usta.",
     "daje": "truskawki"
    },
    "warzywa": {
     "n": "sałata",
     "t": "Rośnie przy samej ścieżce, którą chodzi lis.",
     "daje": "truskawki"
    },
    "miska": {
     "n": "miska na stole",
     "t": "Owoce zebrane rano, niemyte."
    },
    "konewka": {
     "n": "konewka",
     "t": "Zwykła konewka z deszczówką."
    },
    "rekawice": {
     "n": "rękawice",
     "t": "Nowe, z metką. Nikt ich nie nosił."
    }
   }
  },
  "nagly": {
   "n": "ostre wodogłowie z wgłobieniem",
   "po": 5,
   "fx": "zrenica",
   "mon": {
    "hr": 48,
    "spo2": 92,
    "rr": "205/100"
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/overview-of-coma-and-impaired-consciousness",
   "t": "Pani Zofia przestaje odpowiadać w środku zdania o krzyżówce. Prawa źrenica jest szeroka, tętno zwalnia, ciśnienie rośnie.",
   "op": [
    {
     "t": "Drogi oddechowe, leczenie obniżające ciśnienie śródczaszkowe, neurochirurg do drenażu",
     "ok": 1,
     "wyj": "Anestezjolog zabezpiecza oddech, neurochirurg zakłada drenaż komorowy. Źrenica wraca do dawnej szerokości."
    },
    {
     "t": "Punkcja lędźwiowa, żeby odbarczyć mózg",
     "ok": -1,
     "wyj": "Ciśnienie spada od dołu, a mózg przesuwa się za nim, w otwór wielki."
    },
    {
     "t": "Obniżyć ciśnienie tętnicze",
     "ok": 0,
     "wyj": "To ciśnienie jeszcze przepycha krew do mózgu. Po leku chora jest głębiej nieprzytomna."
    },
    {
     "t": "Poczekać, starsi ludzie zasypiają w dzień",
     "ok": 0,
     "wyj": "To nie jest sen. Nie reaguje nawet na ból."
    }
   ],
   "dalej": "Oddech staje się nieregularny.",
   "dobrze": "Rano pani Zofia pyta o Burka. Szukaj dalej, co zatkało odpływ płynu.",
   "zle": "Wgłobienia nie udało się cofnąć."
  },
  "zwloka": {
   "od": 4,
   "t": "Pani Zofia przesypia całe dnie i nie poznaje córki.",
   "smierc": "Zapalenie i wodogłowie narastały, a leczenie wciąż było „od jutra”."
  },
  "sceny": {
   "dobry": {
    "img": "epi_tc",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Maj. Ogród domu opieki."
     ],
     [
      "pacjentka",
      "Pasożyt na „C”, dziewięć liter. Nie mieści się w kratkach, doktorze."
     ],
     [
      "kruk",
      "Nic w tej sprawie nie mieściło się w kratkach."
     ],
     [
      "corka",
      "Mama poznaje nas wszystkich. Burka najszybciej."
     ],
     [
      "zielinski",
      "Oddałem termin na sali. Zastawka by nam wszystko przykryła i nikt by nie wiedział, co jest pod spodem."
     ],
     [
      "kruk",
      "Kolego, to najmądrzejsze zdanie, jakie pan powiedział w tym roku. Jest maj, ale jednak."
     ],
     [
      "pacjentka",
      "Niech go pan nie chwali za bardzo. Rozniesie listy nie tam, gdzie trzeba."
     ]
    ]
   },
   "zly": {
    "img": "epi_noc",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Miesiąc później. Na biurku ta sama karta, grubsza o dwadzieścia stron."
     ],
     [
      "nowicka",
      "Wróciła. Nie pamięta, że tu była."
     ],
     [
      "kruk",
      "My pamiętamy. To na razie musi wystarczyć za dwoje."
     ],
     [
      "nowicka",
      "Od czego zaczynamy?"
     ],
     [
      "kruk",
      "Od płynu. I od psa. Od tego, co nam się nie chciało sprawdzić za pierwszym razem."
     ]
    ]
   },
   "smierc": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Wieczór. Deszcz. Na parkingu stoi samochód z psem w środku."
     ],
     [
      "zielinski",
      "Chciałem ją operować. Potem chciałem ją nakłuć. Cały czas chciałem coś robić."
     ],
     [
      "kruk",
      "Ręce są szybsze od głowy. Dlatego płacą nam za głowę."
     ],
     [
      "zielinski",
      "To ja jej to zrobiłem?"
     ],
     [
      "kruk",
      "My. Tu się mówi: my. A teraz idziemy na dół. Pies nie jadł od rana."
     ]
    ]
   }
  }
 },
 "bot": {
  "id": "bot",
  "tytul": "Głos z radia",
  "sub": "rodzinny obiad, a chory tylko jeden… na razie",
  "dz": "botulizm",
  "pilne": 2,
  "poziom": 4,
  "pacjent": {
   "n": "Paweł Gawron",
   "wiek": 46,
   "img": "er_mid_m"
  },
  "intro": "Sobota, popołudnie. Pawła Gawrona (46 lat), prezentera radiowego, przywiozła żona. Od rana widzi podwójnie, opadają mu powieki, a od godziny mówi tak, jakby miał watę w ustach. „Panie doktorze, ja z głosu żyję”. Wczoraj była rodzinna uroczystość u teściowej.",
  "kruk": "Kruk ogląda nie chorego, tylko jego teściową na korytarzu. Kobieta trzyma się ściany i mruży jedno oko. Kruk: „Dwoje ludzi po jednym obiedzie. Albo zbieg okoliczności, albo przepis.”",
  "dowody": {
   "dipl": {
    "t": "Podwójne widzenie od rana",
    "src": "objaw",
    "obj": "podwojne_widzenie",
    "start": true
   },
   "ptoza": {
    "t": "Opadające powieki",
    "src": "objaw",
    "obj": "opadanie_powiek",
    "start": true
   },
   "glos": {
    "t": "Mowa coraz bardziej bełkotliwa, głos cichnie",
    "src": "objaw",
    "obj": "dyzartria",
    "start": true
   },
   "sucho": {
    "t": "Sucho w ustach, trudno przełknąć ślinę",
    "src": "objaw",
    "obj": "suchosc_ust",
    "start": true
   },
   "wczoraj": {
    "t": "Wszystko zaczęło się kilkanaście godzin po wczorajszym obiedzie",
    "src": "rozmowa: żona",
    "za": [
     "botulizm"
    ],
    "pr": [
     "miastenia"
    ],
    "start": true
   },
   "brzuch": {
    "t": "W nocy nudności i kurcze brzucha, rano biegunka",
    "src": "rozmowa: pacjent",
    "obj": "objawy_zoladkowe",
    "za": [
     "botulizm"
    ]
   },
   "bez_meczliwosci": {
    "t": "Od rana jednakowo źle: nie ma poprawy po odpoczynku",
    "src": "rozmowa: pacjent",
    "pr": [
     "miastenia"
    ]
   },
   "tesciowa_oczy": {
    "t": "Teściowa od rana widzi podwójnie, ale „to od ciśnienia”",
    "src": "obserwacja Kruka",
    "za": [
     "botulizm"
    ],
    "pr": [
     "miastenia",
     "udar_pnia"
    ]
   },
   "tesciowa_przyznaje": {
    "t": "Teściowa przyznaje: grzyby marynowała sama, wieczko było wypukłe, ale „szkoda było wyrzucić”",
    "src": "rozmowa: teściowa",
    "za": [
     "botulizm"
    ]
   },
   "zona_nie": {
    "t": "Żona nie jadła grzybów: jest na diecie bez octu",
    "src": "rozmowa: żona",
    "za": [
     "botulizm"
    ],
    "pr": [
     "infekcja_wirusowa"
    ]
   },
   "dzieci": {
    "t": "Dzieci jadły tylko ciasto i są zdrowe",
    "src": "rozmowa: żona",
    "pr": [
     "infekcja_wirusowa",
     "zapalenie_opon"
    ]
   },
   "sloik_prezent": {
    "t": "Drugi słoik z tej samej partii teściowa dała w prezencie innej osobie",
    "src": "rozmowa: teściowa",
    "za": [
     "botulizm"
    ]
   },
   "siostra": {
    "t": "Prezent dostała pielęgniarka oddziałowa, siostra Lis-Kowalczyk; słoik stoi w szufladzie w dyżurce",
    "src": "rozmowa: realizator",
    "za": [
     "botulizm"
    ]
   },
   "sloik_dyzurka": {
    "t": "W szufladzie dyżurki stoi słoik z wypukłym wieczkiem, otwarty widelcem i napoczęty",
    "src": "zbliżenie",
    "za": [
     "botulizm"
    ]
   },
   "realizator_zdrowy": {
    "t": "Realizator dźwięku był na obiedzie, ale grzybów nie jadł: jest zdrowy",
    "src": "rozmowa: realizator",
    "pr": [
     "infekcja_wirusowa"
    ]
   },
   "bez_goraczki": {
    "t": "Bez gorączki i bez sztywności karku",
    "src": "badanie przy łóżku",
    "pr": [
     "zapalenie_opon",
     "opryszczkowe_zapalenie_mozgu"
    ]
   },
   "zrenice": {
    "t": "Źrenice szerokie, leniwie reagują na światło",
    "src": "badanie przy łóżku",
    "obj": "zrenice_leniwe",
    "za": [
     "botulizm"
    ],
    "pr": [
     "miastenia"
    ]
   },
   "odruchy": {
    "t": "Odruchy ścięgniste zachowane, czucie prawidłowe",
    "src": "badanie przy łóżku",
    "pr": [
     "guillain_barre"
    ]
   },
   "przytomny": {
    "t": "W pełni przytomny, zorientowany, odpowiada na pytania zapisem na kartce",
    "src": "badanie przy łóżku",
    "pr": [
     "udar_pnia",
     "opryszczkowe_zapalenie_mozgu"
    ]
   },
   "polykanie": {
    "t": "Kaszle po pierwszym łyku wody: zaburzenia połykania",
    "src": "badanie przy łóżku",
    "obj": "dysfagia"
   },
   "vc": {
    "t": "Pojemność życiowa obniżona i spada przy kolejnych pomiarach",
    "src": "spirometria",
    "za": [
     "botulizm"
    ]
   },
   "zstepuje": {
    "t": "Osłabienie schodzi z twarzy na barki i ręce",
    "src": "badanie przy łóżku",
    "obj": "zstepujace_porazenie",
    "za": [
     "botulizm"
    ],
    "pr": [
     "guillain_barre"
    ]
   },
   "emg": {
    "t": "EMG: przy szybkiej stymulacji odpowiedzi rosną",
    "src": "EMG",
    "za": [
     "botulizm"
    ],
    "pr": [
     "miastenia"
    ]
   },
   "achr_ujemne": {
    "t": "Przeciwciała anty-AChR ujemne",
    "src": "badanie krwi",
    "pr": [
     "miastenia"
    ]
   },
   "tk": {
    "t": "TK głowy bez zmian",
    "src": "obrazowanie",
    "pr": [
     "udar_pnia",
     "krwotok_podpajeczynowkowy"
    ]
   },
   "toksyna": {
    "t": "Toksyna botulinowa wykryta w surowicy i w resztce grzybów ze słoika",
    "src": "badanie sanepidu",
    "za": [
     "botulizm"
    ]
   },
   "skora": {
    "t": "Skóra bez kleszcza i bez rany; nie przyjmuje narkotyków",
    "src": "badanie przy łóżku",
    "pr": [
     "porazenie_kleszczowe",
     "tezec"
    ]
   },
   "wieczko": {
    "t": "W piwnicy słoik z tej samej partii ma wypchnięte wieczko; teściowa przyznaje, że tak samo było z tym na obiad",
    "src": "wizyta domowa",
    "za": [
     "botulizm"
    ]
   },
   "mr_ok": {
    "t": "MR głowy: pień mózgu prawidłowy",
    "src": "obrazowanie",
    "pr": [
     "udar_pnia"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Paweł Gawron",
    "rola": "pacjent, 46 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Panie doktorze, ja… mam audycję w poniedziałek. Proszę mi dać coś na gardło i już będzie dobrze.",
      "op": [
       {
        "t": "Od kiedy pan tak widzi?",
        "do": "od"
       },
       {
        "t": "Rano było lepiej niż teraz?",
        "do": "rano"
       },
       {
        "t": "Co pan wczoraj jadł?",
        "do": "obiad"
       },
       {
        "t": "Boli pana coś?",
        "do": "bol"
       }
      ]
     },
     "od": {
      "t": "Obudziłem się i były dwa sufity. Pomyślałem, że to od wina. Ale wina wypiłem jeden kieliszek, naprawdę jeden.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "rano": {
      "t": "Nie, rano było tak samo źle. Przez cały dzień jednakowo. I ciągle mam sucho w ustach, jakbym zjadł kilogram waty.",
      "op": [
       {
        "t": "A w nocy?",
        "do": "noc"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "bez_meczliwosci"
     },
     "noc": {
      "t": "W nocy mnie mdliło, brzuch skręcało, nad ranem biegunka. Myślałem, że po prostu coś mi zaszkodziło.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "brzuch"
     },
     "obiad": {
      "t": "U teściowej. Rosół, schabowy, no i grzybki. Jej słynne grzybki w occie. Wszyscy je chwalą, więc się je zjada.",
      "op": [
       {
        "t": "Kto jeszcze je jadł?",
        "do": "kto"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wczoraj"
     },
     "kto": {
      "t": "Ja, teściowa i chyba nikt więcej. Żona nie jada octu, dzieciaki rzuciły się na ciasto.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zona_nie"
     },
     "bol": {
      "t": "Nic mnie nie boli. Głowa nie boli, kark nie boli. Po prostu mi się wszystko wyłącza po kolei.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "zrenice": {
      "t": "Szerokie? Myślałem, że po prostu światło tu takie."
     },
     "tesciowa_oczy": {
      "t": "Mama Genowefa? Ona nigdy nic nie powie. Nawet jak jej coś dolega, to mówi, że od ciśnienia."
     },
     "vc": {
      "t": "Nie mogę nabrać powietrza na całe zdanie. W radiu to się od razu słyszy."
     },
     "sloik_dyzurka": {
      "t": "Boże. Ktoś jeszcze to je?"
     }
    },
    "domysl": "Nie wiem. Ale skoro mama Genowefa też, to chyba nie przeziębienie."
   },
   "zona": {
    "n": "Marta Gawron",
    "rola": "żona",
    "start": "s",
    "w": {
     "s": {
      "t": "Paweł rano żartował, a teraz ledwo mówi. Niech pan mi powie, że to nie udar.",
      "op": [
       {
        "t": "Kto był na wczorajszym obiedzie?",
        "do": "obiad"
       },
       {
        "t": "Czy pani też się źle czuje?",
        "do": "ja"
       },
       {
        "t": "Jak czują się dzieci?",
        "do": "dzieci"
       },
       {
        "t": "Czy mama Genowefa narzekała na coś?",
        "do": "mama"
       }
      ]
     },
     "obiad": {
      "t": "My, dzieci, mama i Jurek z pracy Pawła, realizator. Mama gotuje dla wojska, choć siedzi nas sześcioro.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "ja": {
      "t": "Ja nic. Jestem na diecie, octu nie jadam, więc grzybków nawet nie tknęłam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zona_nie"
     },
     "dzieci": {
      "t": "Zdrowe jak rydze. Zjadły ciasto i poszły na podwórko. Grzybów nie cierpią.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "dzieci"
     },
     "mama": {
      "t": "Mama nigdy nie narzeka. Ale dziś rano trzy razy pytała, czemu mam dwie twarze. Myślałam, że żartuje.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "tesciowa_oczy"
     }
    },
    "przedstaw": {
     "tesciowa_przyznaje": {
      "t": "Wypukłe wieczko? I ona to podała na stół? Niech pan z nią porozmawia, bo ja zaraz powiem coś, czego nie odwołam."
     },
     "sloik_prezent": {
      "t": "Mama rozdaje te słoiki wszystkim. To u niej wyraz miłości. Boże, komu jeszcze dała?"
     }
    },
    "domysl": "Jedzenie? Przecież wszyscy jedliśmy to samo."
   },
   "tesciowa": {
    "n": "Genowefa Borowik",
    "rola": "teściowa, 71 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Ja do lekarza nie przyszłam, ja przyszłam do zięcia. Ze mną wszystko w porządku, panie doktorze.",
      "op": [
       {
        "t": "Widzi pani dobrze?",
        "do": "oczy"
       },
       {
        "t": "Co dokładnie było na stole?",
        "do": "stol"
       },
       {
        "t": "Sama pani marynowała te grzyby?",
        "do": "sloiki"
       },
       {
        "t": "Dała pani komuś taki słoik?",
        "do": "prezent"
       }
      ]
     },
     "oczy": {
      "t": "Trochę mi się dwoi. Ale to od ciśnienia, zawsze tak mam na zmianę pogody.",
      "op": [
       {
        "t": "Od kiedy się dwoi?",
        "do": "odkad"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "odkad": {
      "t": "Od rana. No dobrze, od rana. I w gardle sucho. Ale ja mam siedemdziesiąt jeden lat, mnie się należy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "tesciowa_oczy"
     },
     "stol": {
      "t": "Rosół, schabowy, surówka, no i moje grzybki. Robię je od czterdziestu lat i nikt jeszcze nie narzekał.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "sloiki": {
      "t": "A kto by kupował? Zbieram, marynuję, zakręcam. W piwnicy mam cały regał. Zapraszam i sprawdzam, panie doktorze.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "prezent": {
      "t": "Rozdaję. Słoik to nie pieniądze, to pamięć. Jeden poszedł w prezencie, tydzień temu.",
      "op": [
       {
        "t": "Komu?",
        "do": "komu"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "sloik_prezent"
     },
     "komu": {
      "t": "A to już nie moja rzecz opowiadać. Niech pan zapyta Jurka, on wtedy pomagał nosić.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "wieczko": {
      "t": "No… to wieczko było wypchnięte. Postukałam, syknęło. Ale grzyby pachniały dobrze, a szkoda było wyrzucić cały słoik. Ja przeżyłam gorsze czasy niż jeden słoik.",
      "daje": "tesciowa_przyznaje"
     },
     "tesciowa_oczy": {
      "t": "Dobrze, dobrze. Niech mnie pan zbada. Ale najpierw zięcia, on młodszy."
     },
     "sloik_dyzurka": {
      "t": "To ten, który dałam siostrze. Panie doktorze, ja jej to dałam z serca…",
      "daje": "siostra"
     }
    },
    "domysl": "Nie wiem. U mnie w domu nikt się nigdy nie zatruł."
   },
   "realizator": {
    "n": "Jerzy Sikora",
    "rola": "realizator dźwięku",
    "start": "s",
    "w": {
     "s": {
      "t": "Byłem na tym obiedzie. Zdrowy jestem, wziąłem tylko ciasto i rosół. Grzybów nie tykam od dziecka.",
      "op": [
       {
        "t": "Czy ktoś dostał słoik w prezencie?",
        "do": "sloik"
       },
       {
        "t": "Jak Paweł mówił w pracy w tym tygodniu?",
        "do": "praca"
       }
      ]
     },
     "sloik": {
      "t": "Nosiłem reklamówkę do samochodu. Pani Genowefa dała słoik siostrze oddziałowej, tej od was, Lis-Kowalczyk. Mówiła, że to za opiekę nad jej siostrą.",
      "op": [
       {
        "t": "Dziękuję. Jeszcze jedno…",
        "do": "s"
       }
      ],
      "daje": "siostra"
     },
     "praca": {
      "t": "W tygodniu normalnie. Jeszcze w piątek nagrywał zapowiedzi jednym tchem. To przyszło z soboty na niedzielę, jak nożem uciął.",
      "op": [
       {
        "t": "Dziękuję. Jeszcze jedno…",
        "do": "s"
       }
      ],
      "daje": "realizator_zdrowy"
     }
    },
    "przedstaw": {
     "sloik_dyzurka": {
      "t": "To ten sam słoik, przysięgam. Ta sama naklejka z datą."
     }
    },
    "domysl": "Ja tam się nie znam. Ale głos mu zszedł o oktawę i to nie jest przeziębienie."
   }
  },
  "zblizenie": {
   "n": "Szuflada w dyżurce",
   "img": "close_jar",
   "w": [
    62,
    40
   ],
   "t0": "Siostra oddziałowa otwiera szufladę: słoik, obok pudełko herbatników i jej stary zegarek. „Prezent od pani Genowefy. Zjadłam dwa grzybki przy kawie, reszta czeka na dyżur.”",
   "t": "Wieczko słoika jest wypchnięte do góry, a na brzegu widać ślady po widelcu. Słoik jest napoczęty.",
   "daje": "sloik_dyzurka"
  },
  "wizyta": {
   "n": "Piwnica pani Genowefy",
   "img": "scene_cellar",
   "hit": "scene_cellar",
   "h": 2,
   "t": "Pani Genowefa daje klucz od piwnicy, ale idzie z tobą i komentuje każdy ruch. Kliknij w przedmioty, które chcesz obejrzeć.",
   "strefy": {
    "polki": {
     "n": "regał ze słoikami",
     "t": "Cztery półki słoików: grzyby, fasolka, papryka, śliwki. Większość wieczek wklęsła, ale kilka wyraźnie wypchniętych do góry.",
     "daje": "wieczko"
    },
    "sloik": {
     "n": "otwarty słoik na stole",
     "t": "Ten sam przepis, ta sama data na naklejce. Wieczko odgięte, w środku zostały trzy grzyby. To stąd pochodził wczorajszy obiad.",
     "daje": "wieczko"
    },
    "wieczko": {
     "n": "wieczko",
     "t": "Wieczko odkręcone, wybrzuszone do góry. Pani Genowefa milknie na chwilę i odwraca wzrok.",
     "daje": "wieczko"
    },
    "widelec": {
     "n": "widelec",
     "t": "Widelec obok talerzyka. Ktoś jadł prosto ze słoika, na stojąco."
    },
    "kalendarz": {
     "n": "kalendarz",
     "t": "Kalendarz ścienny sprzed dwóch lat. Przy październiku zapisane: „grzyby, sól, ocet mniej, bo kwaśne”."
    },
    "kosz": {
     "n": "kosz z grzybami",
     "t": "Świeże grzyby z lasu, jeszcze z igliwiem. Te akurat nikomu nie zaszkodziły."
    },
    "piec": {
     "n": "piecyk",
     "t": "Mały piecyk do wekowania. Pani Genowefa: „Gotuję, aż zawrze, i do słoika. Jak matka uczyła.”"
    },
    "garnek": {
     "n": "garnek",
     "t": "Duży garnek z wodą. Nie ma tu nic, co utrzymałoby wysoką temperaturę pod ciśnieniem."
    },
    "pudla": {
     "n": "pudła",
     "t": "Pudła z pustymi słoikami i gumkami. Jedno podpisane: „na prezenty”. Puste."
    },
    "odpadki": {
     "n": "wiadro",
     "t": "W wiadrze obierki i jedno wieczko, zgięte na pół. Reszty słoika nie ma."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Niedziela. Pan Paweł nie unosi już rąk nad głowę, a siostra oddziałowa zgłasza, że od rana widzi podwójnie.",
    "daje": [
     "zstepuje"
    ]
   },
   "3": {
    "t": "Poniedziałek. Teściowa leży na sąsiedniej sali i też dostaje tlen. O audycji nikt już nie wspomina."
   }
  },
  "zlecenia": {
   "spiro": {
    "n": "Seryjny pomiar pojemności życiowej",
    "h": 0.5,
    "t": "Pojemność życiowa obniżona i niższa niż godzinę temu. Pomiar powtarza się seryjnie, bo porażenie maskuje duszność.",
    "daje": "vc"
   },
   "emg": {
    "n": "EMG z szybką stymulacją powtarzaną",
    "h": 2,
    "t": "Przy szybkiej stymulacji odpowiedzi rosną. W miastenii byłoby odwrotnie.",
    "daje": "emg",
    "obraz": {
     "typ": "emg",
     "k": "wzrost"
    }
   },
   "achr": {
    "n": "Przeciwciała anty-AChR",
    "h": 2,
    "t": "Ujemne. Nie wyklucza to miastenii całkowicie, ale razem z obrazem przemawia przeciw niej.",
    "daje": "achr_ujemne"
   },
   "toks": {
    "n": "Zgłoszenie do sanepidu i badanie toksyny",
    "h": 3,
    "t": "Toksyna botulinowa wykryta w surowicy i w resztce grzybów. Sanepid szuka pozostałych słoików z tej partii.",
    "daje": "toksyna",
    "wym": [
     "wieczko"
    ]
   },
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Bez zmian ogniskowych i bez krwawienia.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "mr": {
    "n": "MR głowy i pnia mózgu",
    "h": 3,
    "t": "Pień mózgu prawidłowy.",
    "daje": "mr_ok",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_brain"
    },
    "ryz": {
     "id": "mr_oddech",
     "zanim": [
      "vc"
     ],
     "naj": "Zmierz najpierw pojemność życiową i zabezpiecz oddech.",
     "fx": "oddech",
     "t": "W tunelu, na płasko, pan Paweł przestaje odpowiadać przez interkom. Technik wyciąga stół: usta sine, ślina w gardle.",
     "nagly": {
      "t": "Pan Paweł nie odpowiada przez interkom rezonansu. Technik wyciąga stół: usta sine, oddech ledwie widoczny.",
      "fx": "oddech",
      "mon": {
       "hr": 128,
       "spo2": 80
      },
      "op": [
       {
        "t": "Odessać, wentylować workiem, wezwać anestezjologa",
        "ok": 1,
        "wyj": "Saturacja wraca. Badanie się nie odbędzie, chory tak."
       },
       {
        "t": "Dokończyć sekwencję, zostały dwie minuty",
        "ok": -1,
        "wyj": "Dwie minuty to w tej chorobie bardzo długo."
       },
       {
        "t": "Podać tlen przez wąsy i wracać na oddział",
        "ok": 0,
        "wyj": "Tlenu nie brakuje. Brakuje siły, żeby oddychać."
       }
      ],
      "zle": "Pomoc dotarła za późno."
     }
    }
   },
   "wegiel": {
    "n": "Węgiel aktywowany do wypicia",
    "h": 0.5,
    "t": "Chory krztusi się już wodą.",
    "szkoda": 2,
    "ryz": {
     "id": "wegiel",
     "fx": "oddech",
     "t": "Pan Paweł zachłystuje się węglem. Czarna treść trafia do dróg oddechowych; rozwija się zachłystowe zapalenie płuc."
    }
   },
   "lab": {
    "n": "Morfologia, CRP, elektrolity",
    "h": 1,
    "t": "Bez cech zakażenia, bez gorączki."
   }
  },
  "leczenie": [
   {
    "id": "anty",
    "t": "Antytoksyna botulinowa od razu, bez czekania na wynik",
    "ok": 1,
    "wyj": "Antytoksyna wiąże toksynę, która jeszcze krąży we krwi. Im później, tym mniejszy pożytek."
   },
   {
    "id": "oddech",
    "t": "Monitorowanie oddechu i pojemności życiowej, OIOM przy pogorszeniu",
    "ok": 1,
    "wyj": "Niewydolność oddechowa jest głównym zagrożeniem i może przyjść nagle."
   },
   {
    "id": "sanepid",
    "t": "Zgłoszenie do sanepidu i wycofanie pozostałych słoików",
    "ok": 1,
    "wyj": "Z tej samej partii jedzą inni ludzie."
   },
   {
    "id": "nic_doustnie",
    "t": "Nic doustnie do czasu oceny połykania",
    "ok": 0,
    "wyj": "Zaburzenia połykania grożą zachłyśnięciem."
   },
   {
    "id": "piry",
    "t": "Pirydostygmina jak w miastenii",
    "ok": -1,
    "wyj": "To nie miastenia: odruchy zachowane, źrenice leniwe, początek nagły po posiłku, a w EMG odpowiedzi rosną."
   },
   {
    "id": "wegiel",
    "t": "Węgiel aktywowany doustnie, żeby związać truciznę",
    "ok": -1,
    "wyj": "Przy porażeniu połykania grozi zachłyśnięciem. Podaje się go tylko przez zgłębnik i po zabezpieczeniu dróg oddechowych."
   },
   {
    "id": "czekaj",
    "t": "Poczekać z antytoksyną na potwierdzenie toksyny w laboratorium",
    "ok": -1,
    "wyj": "Na wynik czeka się dobę albo dłużej, a antytoksyna działa tym lepiej, im wcześniej zostanie podana.",
    "smierc": "Wynik przyszedł we wtorek. Dla pana Pawła było to o dwa dni za późno: porażenie dosięgło przepony, zanim ktokolwiek podał antytoksynę."
   }
  ],
  "wymaga": [
   "vc",
   "wieczko"
  ],
  "bed": {
   "oczy": {
    "opad": {
     "P": 0.35,
     "L": 0.35
    },
    "mecz": 0,
    "lod": false,
    "porazenie": {
     "oko": "P",
     "kier": "bok"
    }
   },
   "odd": {
    "glos": 1,
    "vc": "niska"
   },
   "polyk": {
    "typ": "kaszel"
   },
   "rys": {
    "sp": {
     "seed": 47,
     "mala": 0.45,
     "slab": 0.3
    },
    "zg": {
     "kolo": 0.15
    },
    "op": "Spirala mała i słaba, ale zegar rozplanowany prawidłowo: słabną mięśnie, nie myślenie."
   },
   "czucie": {
    "wzor": null,
    "mod": "oba"
   },
   "odr": {
    "bic": {
     "P": 1,
     "L": 1
    },
    "sko": {
     "P": 1,
     "L": 1
    }
   }
  },
  "exam": {
   "latarka:oczy": {
    "t": "Źrenice szerokie, reagują na światło leniwie i niepełnie.",
    "daje": "zrenice"
   },
   "reka:glowa": {
    "t": "Kark miękki, czoło chłodne: bez gorączki i bez sztywności karku.",
    "daje": "bez_goraczki"
   },
   "glos:glowa": {
    "t": "Mówi cicho i przez nos, ale rzeczowo: wie, gdzie jest i co się stało. Pyta na kartce o żonę.",
    "daje": "przytomny"
   },
   "mlotek:kolanoP": {
    "t": "Odruch kolanowy zachowany. Czucie prawidłowe.",
    "daje": "odruchy"
   },
   "mlotek:kolanoL": {
    "t": "Odruch kolanowy zachowany. Czucie prawidłowe.",
    "daje": "odruchy"
   },
   "reka:dlonP": {
    "t": "Unosi ręce z trudem i nie utrzymuje ich nad głową; po odpoczynku nie jest lepiej.",
    "daje": "zstepuje"
   },
   "reka:dlonL": {
    "t": "Unosi ręce z trudem i nie utrzymuje ich nad głową; po odpoczynku nie jest lepiej.",
    "daje": "zstepuje"
   },
   "igla:klatka": {
    "t": "Czucie wszędzie prawidłowe i symetryczne.",
    "daje": "odruchy"
   },
   "reka:klatka": {
    "t": "Skóra bez kleszcza, bez rany i bez śladów po wstrzyknięciach.",
    "daje": "skora"
   },
   "steto:klatka": "Szmer pęcherzykowy prawidłowy, oddech płytki i szybki."
  },
  "bedmap": {
   "Źrenice": "zrenice",
   "Połykanie wody": {
    "kaszel": "polykanie"
   },
   "Spirometr": "vc",
   "Liczenie do 50": "glos",
   "Próba z lodem": {
    "ujemna": "bez_meczliwosci"
   },
   "Ruchy gałek": {
    "nie odwodzi": "dipl"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "miastenia",
    "t": "Opadają powieki, dwoi się, głos nosowy. Podręcznikowa miastenia.",
    "spr": "Sprawdź męczliwość i źrenice, zleć przeciwciała i EMG.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "udar_pnia",
    "t": "Czterdziestosześciolatek, nagłe podwójne widzenie i dyzartria. Pień mózgu.",
    "spr": "Obraz głowy i ocena przytomności oraz czucia.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "botulizm",
    "t": "Nagle, po domowych przetworach, i teściowa na korytarzu trzyma się ściany. Pytałabym o słoik.",
    "spr": "Zapytaj, kto jeszcze jadł to samo, obejrzyj źrenice i mierz pojemność życiową.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "guillain_barre",
    "t": "Są odmiany zespołu Guillaina-Barrégo, które zaczynają się od nerwów czaszkowych.",
    "spr": "Zbadaj odruchy i czucie.",
    "etap": 2
   },
   {
    "kto": "nowicka",
    "h": "porazenie_kleszczowe",
    "t": "Kleszcz potrafi porazić mięśnie w jeden dzień. Kto go oglądał całego?",
    "spr": "Obejrzyj skórę i owłosioną głowę.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "zapalenie_opon",
    "t": "Zapalenia opon nie skreślam, dopóki ktoś nie zmierzy temperatury i nie dotknie karku.",
    "spr": "Gorączka, sztywność karku, ocena przytomności.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "zlacze"
   ],
   "co": [
    "toksyna"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Słabość zaczyna się od nerwów czaszkowych i schodzi w dół, czucie i przytomność są prawidłowe.",
    "co": "Dwoje chorych po tym samym posiłku i wypchnięte wieczko w piwnicy.",
    "pilne": "Pojemność życiowa spada z godziny na godzinę, a drugi słoik jest w obiegu."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "wczoraj",
     "tesciowa_oczy"
    ],
    "t": "W bufecie dwie osoby odstawiają ten sam napój w tej samej sekundzie. Trzecia pije dalej, bo wzięła herbatę.",
    "m": "Choroba, która wybiera ludzi według tego, co mieli na talerzu, nie jest chorobą ich nerwów. To przepis, nie przypadek."
   },
   {
    "wym": [
     "zrenice",
     "bez_meczliwosci"
    ],
    "t": "Kruk przykręca lampę w gabinecie. Płomień gaśnie równo, bez drgnienia, i nie wraca po chwili odpoczynku.",
    "m": "W miastenii mięsień odpoczywa i wraca do pracy, a źrenice działają prawidłowo. Tutaj nie wraca nic, a źrenice są leniwe. To nie to samo miejsce w złączu."
   }
  ],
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
   },
   {
    "tytul": "Myasthenia Gravis (A.M. Feldman)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Myasthenia Gravis",
    "wydawca": "Patient.info (Professional)",
    "aktualizacja": "2022-09",
    "url": "https://patient.info/doctor/neurology/myasthenia-gravis-pro",
    "dostep": "2026-12-24"
   }
  ],
  "niesmiertelny": false,
  "nagly": {
   "n": "niewydolność oddechowa",
   "po": 5,
   "fx": "oddech",
   "mon": {
    "hr": 126,
    "spo2": 84
   },
   "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism",
   "t": "Pan Paweł pisze na kartce coraz wolniej, potem długopis wypada mu z ręki. Klatka piersiowa ledwie się unosi. Nie wygląda na duszącego się: mięśnie, którymi okazuje się strach, też są porażone.",
   "op": [
    {
     "t": "Wentylacja workiem, intubacja, respirator",
     "ok": 1,
     "wyj": "Anestezjolog intubuje bez trudu. Respirator przejmuje oddech, a monitor się uspokaja."
    },
    {
     "t": "Tlen przez maskę i obserwacja",
     "ok": 0,
     "wyj": "Saturacja rośnie na chwilę. Przepona dalej nie pracuje."
    },
    {
     "t": "Odessać ślinę i posadzić prosto",
     "ok": 0,
     "wyj": "Pomaga na moment. Oddech robi się jeszcze płytszy."
    },
    {
     "t": "Podać coś uspokajającego, bo jest niespokojny",
     "ok": -1,
     "wyj": "Niepokój znika razem z resztką napędu oddechowego."
    }
   ],
   "dalej": "Saturacja spada dalej.",
   "dobrze": "Na respiratorze pan Paweł jest bezpieczny. Dokończ diagnostykę i podaj antytoksynę.",
   "zle": "Oddech ustał, zanim ktokolwiek sięgnął po worek."
  },
  "zwloka": {
   "od": 3,
   "t": "Porażenie schodzi coraz niżej, a pojemność życiowa spada.",
   "smierc": "Bez antytoksyny i bez wsparcia oddechu porażenie dosięgło przepony."
  },
  "epilog": {
   "dobry": "Po kilku tygodniach respiratora i miesiącach rehabilitacji pan Paweł wraca do mikrofonu. Pierwszą audycję poświęca domowym przetworom. Teściowa słucha i po raz pierwszy nie komentuje.",
   "zly": "Pan Paweł oddycha sam, ale głos wraca wolno i nie wrócił do dawnej barwy. Audycję prowadzi ktoś inny, a on pisze do niej teksty.",
   "smierc": "W radiu o osiemnastej jest minuta ciszy. Potem leci muzyka, którą sam wybrał na taki wypadek, dawno temu, w żartach."
  },
  "sceny": {
   "dobry": {
    "img": "epi_bot",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Studio radiowe, wieczorna audycja. Za szybą teściowa macha ręką."
     ],
     [
      "pacjent",
      "Dobry wieczór, państwu i panu doktorowi, który słucha z termosem w ręku."
     ],
     [
      "kruk",
      "Kawy. Termos jest tylko naczyniem."
     ],
     [
      "pacjent",
      "Dziś o tym, czego nie wolno wyrzucić i czego nie wolno zjeść."
     ],
     [
      "tesciowa",
      "Ja oddałam cały regał. Wszystko. Czterdzieści lat."
     ],
     [
      "kruk",
      "I uratowała pani siostrę oddziałową, bo powiedziała pani prawdę o tym wieczku. Późno, ale powiedziała."
     ],
     [
      "tesciowa",
      "Wie pan, co najgorsze? Że ja tym karmiłam z miłości."
     ],
     [
      "kruk",
      "Wiem. Dlatego siedzi tu pani jako gość, a nie jako oskarżona. Niech pani nauczy córkę robić te grzyby porządnie. Spróbuję."
     ]
    ]
   },
   "zly": {
    "img": "epi_oiom",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "OIOM. Pan Paweł oddycha sam, ale mówi szeptem."
     ],
     [
      "pacjent",
      "Dwa dni. Słyszałem wszystko i nie mogłem powiedzieć ani słowa."
     ],
     [
      "kruk",
      "Teraz pan może. Proszę mówić wolno, mam czas."
     ],
     [
      "zona",
      "Siostra oddziałowa też tu była. Przez ten sam słoik."
     ],
     [
      "kruk",
      "Przez ten sam słoik i przez czekanie na wynik, który nic już nie zmieniał. Antytoksynę podaje się wcześniej niż pewność."
     ]
    ]
   },
   "smierc": {
    "img": "epi_puste",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Łóżko puste. W szafce leży kartka z jego pismem: „Czy Marta wie?”."
     ],
     [
      "lis",
      "Czekaliśmy na potwierdzenie z laboratorium."
     ],
     [
      "kruk",
      "Czekaliśmy. Jedno słowo, a w środku dwa dni."
     ],
     [
      "lis",
      "Siostra oddziałowa dostała antytoksynę w cztery godziny. Będzie żyła."
     ],
     [
      "kruk",
      "Będzie. Bo on nam pokazał, co się dzieje, kiedy się czeka. To najgorszy sposób uczenia, jaki znam."
     ]
    ]
   }
  }
 },
 "nmdar": {
  "id": "nmdar",
  "tytul": "Dwadzieścia trzy lata",
  "sub": "psychiatria odsyła ją z powrotem, a ona zaczyna dziwnie ruszać ustami",
  "dz": "anty_nmdar",
  "pilne": 3,
  "poziom": 4,
  "pacjent": {
   "n": "Maja Rybak",
   "wiek": 23,
   "img": "er_young_f"
  },
  "intro": "Środa, noc. Maję Rybak (23 lata), studentkę konserwacji malarstwa, przywiozła karetka z oddziału psychiatrycznego, gdzie trafiła osiem dni temu z „pierwszym epizodem psychotycznym”. Od wczoraj gorączkuje, nie poznaje matki i co chwilę wykonuje dziwne ruchy ustami. Psychiatra prosi o wykluczenie przyczyny organicznej.",
  "kruk": "Kruk ogląda nie kartę psychiatryczną, tylko zapis tętna z karetki: raz sto czterdzieści, raz pięćdziesiąt, bez powodu. Kruk: „Jeśli to psychoza, to tłumaczy nam urojenia. Ciekawe, kto tłumaczy tętno.”",
  "dowody": {
   "psychoza": {
    "t": "Od dwóch tygodni dziwaczne zachowanie, lęk i urojenia",
    "src": "objaw",
    "obj": "objawy_psychotyczne",
    "start": true
   },
   "goraczka": {
    "t": "Od wczoraj gorączka",
    "src": "objaw",
    "obj": "goraczka",
    "start": true
   },
   "usta": {
    "t": "Powtarzane ruchy ust i języka, jakby żuła",
    "src": "obserwacja Kruka",
    "obj": "ruchy_mimowolne",
    "start": true,
    "za": [
     "anty_nmdar"
    ],
    "pr": [
     "psychoza"
    ]
   },
   "tetno": {
    "t": "Tętno i ciśnienie skaczą bez powodu, raz 140, raz 50",
    "src": "karta karetki",
    "obj": "chwiejnosc_autonomiczna",
    "start": true,
    "za": [
     "anty_nmdar"
    ],
    "pr": [
     "psychoza"
    ]
   },
   "pamiec": {
    "t": "Nie pamięta ostatnich dni, pyta o to samo co kilka minut",
    "src": "badanie przy łóżku",
    "obj": "zaburzenia_pamieci",
    "za": [
     "anty_nmdar"
    ],
    "pr": [
     "psychoza"
    ]
   },
   "zdrowa": {
    "t": "Nigdy wcześniej nie leczona psychiatrycznie, dobra studentka, bez narkotyków",
    "src": "rozmowa: matka",
    "pr": [
     "psychoza",
     "odstawienie_alkoholu"
    ]
   },
   "narastanie": {
    "t": "Objawy narastają od dwóch tygodni, stopniowo i bez przerwy",
    "src": "rozmowa: matka",
    "za": [
     "anty_nmdar"
    ],
    "pr": [
     "padaczka"
    ]
   },
   "noc_drgawki": {
    "t": "Współlokatorka widziała nocny napad drgawek przed przyjęciem na psychiatrię; bała się przyznać",
    "src": "rozmowa: współlokatorka",
    "obj": "napady",
    "za": [
     "anty_nmdar"
    ]
   },
   "leki_bez": {
    "t": "Po lekach przeciwpsychotycznych nie było poprawy, a sztywność narastała",
    "src": "rozmowa: psychiatra",
    "pr": [
     "psychoza"
    ]
   },
   "brzuch_bol": {
    "t": "Od pół roku miewała bóle podbrzusza; ginekolog zlecił USG, na które nie poszła",
    "src": "rozmowa: matka",
    "za": [
     "anty_nmdar"
    ]
   },
   "termin": {
    "t": "Matka przyznaje: sama odwołała córce wizytę u ginekologa, „bo sesja”",
    "src": "rozmowa: matka",
    "za": [
     "anty_nmdar"
    ]
   },
   "bez_opryszczki": {
    "t": "Nie przechodziła ostatnio opryszczkowego zapalenia mózgu ani ciężkiej infekcji",
    "src": "rozmowa: matka",
    "pr": [
     "opryszczkowe_zapalenie_mozgu"
    ]
   },
   "bez_kleszcza": {
    "t": "Nie była w lesie, nie miała kleszcza ani rumienia",
    "src": "rozmowa: współlokatorka",
    "pr": [
     "kleszczowe_zapalenie_mozgu",
     "neuroborelioza"
    ]
   },
   "kark": {
    "t": "Kark miękki, bez objawów oponowych",
    "src": "badanie przy łóżku",
    "pr": [
     "bakteryjne_zapalenie_opon",
     "zapalenie_opon"
    ]
   },
   "zrenice": {
    "t": "Źrenice równe, prawidłowo reagują",
    "src": "badanie przy łóżku"
   },
   "nazywanie": {
    "t": "Mówi mało i z przerwami, czasem nie nazywa prostych przedmiotów",
    "src": "badanie przy łóżku",
    "obj": "splatanie"
   },
   "rys": {
    "t": "Spirala traci kształt, cyfry zegara rozrzucone poza tarczą",
    "src": "badanie przy łóżku",
    "obj": "zaburzenia_pamieci"
   },
   "tk": {
    "t": "TK głowy bez zmian",
    "src": "obrazowanie",
    "pr": [
     "krwotok_srodmozgowy",
     "guz_mozgu"
    ]
   },
   "mr": {
    "t": "MR głowy: bez zmian w płatach skroniowych",
    "src": "obrazowanie",
    "pr": [
     "opryszczkowe_zapalenie_mozgu",
     "limbiczne_zapalenie_mozgu"
    ]
   },
   "plyn": {
    "t": "Płyn mózgowo-rdzeniowy: umiarkowana limfocytoza, glukoza prawidłowa",
    "src": "punkcja lędźwiowa",
    "pr": [
     "bakteryjne_zapalenie_opon",
     "psychoza"
    ]
   },
   "pcr_hsv": {
    "t": "PCR płynu w kierunku wirusa opryszczki ujemne",
    "src": "punkcja lędźwiowa",
    "pr": [
     "opryszczkowe_zapalenie_mozgu"
    ]
   },
   "eeg": {
    "t": "EEG: uogólnione zwolnienie z ostrymi falami, bez napadu w zapisie",
    "src": "EEG",
    "pr": [
     "psychoza"
    ]
   },
   "nmdar": {
    "t": "Przeciwciała przeciw receptorowi NMDA obecne w płynie i w surowicy",
    "src": "badanie immunologiczne",
    "za": [
     "anty_nmdar"
    ]
   },
   "usg": {
    "t": "USG miednicy: w jajniku torbiel z jasnym guzkiem i cieniem, obraz potworniaka",
    "src": "obrazowanie",
    "za": [
     "anty_nmdar"
    ]
   },
   "toks": {
    "t": "Badania toksykologiczne ujemne",
    "src": "badanie krwi",
    "pr": [
     "psychoza",
     "odstawienie_alkoholu"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Maja Rybak",
    "rola": "pacjentka, 23 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "(patrzy obok ciebie) Oni to nagrywają. Mówiłam już. Proszę zabrać stąd te twarze z obrazu.",
      "op": [
       {
        "t": "Majo, jaki dziś mamy dzień?",
        "do": "dzien"
       },
       {
        "t": "Wiesz, gdzie jesteś?",
        "do": "gdzie"
       },
       {
        "t": "Boli cię coś?",
        "do": "bol"
       },
       {
        "t": "Co ostatnio robiłaś na uczelni?",
        "do": "uczelnia"
       }
      ]
     },
     "dzien": {
      "t": "Dzień… (milczy pół minuty) Mówiłam już panu. Przecież mówiłam. Mówiłam?",
      "op": [
       {
        "t": "Spokojnie. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "pamiec"
     },
     "gdzie": {
      "t": "W szpitalu. W tamtym. Albo w tym. Mama tu była, prawda? Mama tu była?",
      "op": [
       {
        "t": "Spokojnie. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "pamiec"
     },
     "bol": {
      "t": "(ruchy ust nasilają się) Nie. Brzuch czasem. Ale to stare.",
      "op": [
       {
        "t": "Od kiedy brzuch?",
        "do": "brzuch"
       },
       {
        "t": "Spokojnie. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     },
     "brzuch": {
      "t": "Od zawsze. Od wiosny. Miałam iść… miałam gdzieś iść.",
      "op": [
       {
        "t": "Spokojnie. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     },
     "uczelnia": {
      "t": "Odnawiałam ołtarz. Święty miał popękaną twarz i ja… ja umiem to naprawić. Umiałam. (milknie)",
      "op": [
       {
        "t": "Spokojnie. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "usg": {
      "t": "(patrzy na ekran bez zrozumienia) To we mnie? To mnie podmienili."
     },
     "usta": {
      "t": "(nie odpowiada; ruchy ust trwają dalej)"
     }
    },
    "domysl": "Nie wiem. Niech pan zapyta mamy. Mama zawsze wie."
   },
   "matka": {
    "n": "Elżbieta Rybak",
    "rola": "matka, 51 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Osiem dni temu powiedzieli mi, że to schizofrenia i że tak już będzie. Nie wierzę w to, panie doktorze. To nie moja córka.",
      "op": [
       {
        "t": "Jak zaczęły się objawy?",
        "do": "poczatek"
       },
       {
        "t": "Czy chorowała wcześniej psychicznie?",
        "do": "wczesniej"
       },
       {
        "t": "Czy w ostatnich miesiącach coś ją bolało?",
        "do": "brzuch"
       },
       {
        "t": "Czy miała ostatnio gorączkę albo opryszczkę?",
        "do": "infekcje"
       }
      ]
     },
     "poczatek": {
      "t": "Dwa tygodnie temu zrobiła się dziwna. Potem gorzej z dnia na dzień. To nie przyszło nagle, to narastało.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "narastanie"
     },
     "wczesniej": {
      "t": "Nigdy. Normalne dziecko, dobre oceny, żadnych narkotyków. Pracowita jak jej ojciec.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zdrowa"
     },
     "brzuch": {
      "t": "(po chwili) Narzekała na podbrzusze. Była u ginekologa wiosną, miał być jakiś USG.",
      "op": [
       {
        "t": "Zrobiła to USG?",
        "do": "usg"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "brzuch_bol"
     },
     "usg": {
      "t": "Nie pamiętam. Chyba przełożyła. Wtedy miała sesję, same ważne rzeczy.",
      "op": [
       {
        "t": "Kto przełożył tę wizytę?",
        "do": "kto"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "kto": {
      "t": "(cisza) Ja. Ja zadzwoniłam i odwołałam. Zrobiłam to dla niej, żeby miała spokój do egzaminów.",
      "op": [
       {
        "t": "Rozumiem. Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "termin"
     },
     "infekcje": {
      "t": "Nic takiego. Ani opryszczki, ani zapalenia mózgu, nic. Była zdrowa jak rydz do tych dwóch tygodni.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "bez_opryszczki"
     }
    },
    "przedstaw": {
     "noc_drgawki": {
      "t": "Drgawki? Nikt mi nie powiedział o żadnych drgawkach. (patrzy na Kingę przez szybę)"
     },
     "usg": {
      "t": "Guz? W jajniku? To przez to ona… Panie doktorze, ja odwołałam tę wizytę. Ja to zrobiłam.",
      "daje": "termin"
     },
     "brzuch_bol": {
      "t": "Mówiła, że boli. Ja mówiłam, że to stres przed sesją."
     }
    },
    "domysl": "Że to nie jest choroba psychiczna. Tylko tyle wiem i tyle powtarzam od ośmiu dni."
   },
   "kinga": {
    "n": "Kinga Mazur",
    "rola": "współlokatorka",
    "start": "s",
    "w": {
     "s": {
      "t": "Przyjechałam od razu. Mogę ją zobaczyć? To znaczy… czy ona będzie pamiętać, że przyjechałam?",
      "op": [
       {
        "t": "Co działo się w akademiku przed przyjęciem?",
        "do": "akademik"
       },
       {
        "t": "Czy w nocy działo się coś dziwnego?",
        "do": "noc"
       },
       {
        "t": "Czy brała coś: dopalacze, leki, alkohol?",
        "do": "uzywki"
       },
       {
        "t": "Byłyście ostatnio w lesie?",
        "do": "las"
       }
      ]
     },
     "akademik": {
      "t": "Najpierw przestała sypiać i gadała do siebie przy obrazie. Potem zaczęła się bać wszystkiego. Myślałam, że to przemęczenie sesją.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "noc": {
      "t": "(patrzy w podłogę) Nie wiem. Spałam.",
      "op": [
       {
        "t": "Kingo, ja nie szukam winnych. Szukam tego, co jej jest.",
        "do": "prawda"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "prawda": {
      "t": "Trzy noce przed psychiatrią trzęsła się cała, sztywno, chyba ze dwie minuty. Potem spała jak kamień. Nagrałam to telefonem i nikomu nie pokazałam, bo bałam się, że ją zamkną na zawsze. Mam to nagranie.",
      "op": [
       {
        "t": "Dziękuję. To bardzo ważne.",
        "do": "s"
       }
      ],
      "daje": "noc_drgawki"
     },
     "uzywki": {
      "t": "Nic. Maja nie piła nawet piwa, bo mówiła, że ręce muszą jej być pewne przy pracy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "las": {
      "t": "Nie, od lata nie. Żadnych kleszczy, nic takiego.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "bez_kleszcza"
     }
    },
    "przedstaw": {
     "usg": {
      "t": "To da się wyciąć? To znaczy… ona wróci? Normalna?"
     },
     "eeg": {
      "t": "Czyli to nagranie coś znaczyło. Powinnam była pokazać od razu.",
      "daje": "noc_drgawki"
     }
    },
    "domysl": "Że to nie schizofrenia. Maja jest najzdrowszą osobą, jaką znam. Była."
   },
   "psychiatra": {
    "n": "dr Marian Felde",
    "rola": "psychiatra dyżurny",
    "start": "s",
    "w": {
     "s": {
      "t": "Przysłałem ją do państwa, bo coś mi tu nie gra. Pierwszy epizod po dwudziestce u kobiety, owszem, bywa. Ale nie z gorączką i nie z takim tętnem.",
      "op": [
       {
        "t": "Jak reagowała na leki przeciwpsychotyczne?",
        "do": "leki"
       },
       {
        "t": "Co pana najbardziej zaniepokoiło?",
        "do": "niepokoj"
       },
       {
        "t": "Czy badano ją toksykologicznie?",
        "do": "toks"
       }
      ]
     },
     "leki": {
      "t": "Żadnej poprawy, a sztywność rosła. Odstawiłem i nie zamierzam wracać, póki ktoś mi nie wykluczy zapalenia mózgu.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "leki_bez"
     },
     "niepokoj": {
      "t": "Te ruchy ust. To nie są ruchy polekowe, bo zaczęły się przed pierwszą tabletką. I to, że ona naprawdę nie pamięta, że jadła obiad.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "usta"
     },
     "toks": {
      "t": "Owszem, na przyjęciu. Czysto. Bez dopalaczy, bez amfetaminy, bez niczego.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "toks"
     }
    },
    "przedstaw": {
     "nmdar": {
      "t": "Przeciwciała. Osiem dni trzymałem na oddziale chorą z zapaleniem mózgu. Napiszę o tym pracę, żeby następnej trafiło się lepiej."
     },
     "noc_drgawki": {
      "t": "Napad drgawkowy przed przyjęciem? Gdybym to wiedział, nie zacząłbym od neuroleptyku."
     }
    },
    "domysl": "Organiczne. Jakie, to już państwa działka, ale na pewno nie czysta psychiatria."
   }
  },
  "zblizenie": {
   "n": "Ręce Mai",
   "img": "close_hands",
   "w": [
    80,
    52
   ],
   "t0": "Maja leży z rękami na kocu. Palce poruszają się same, powoli, jakby ugniatały coś niewidzialnego.",
   "t": "Na paznokciach i skórkach zostały ślady farby i werniksu: ktoś, kto jeszcze dwa tygodnie temu pracował pędzelkiem przez osiem godzin dziennie. Ręce pamiętają więcej niż ona.",
   "daje": "usta"
  },
  "wizyta": {
   "n": "Pokój w akademiku",
   "img": "scene_dorm",
   "hit": "scene_dorm",
   "h": 2,
   "t": "Kinga otwiera drzwi pokoju. Po stronie Mai nic nie zostało posprzątane od ośmiu dni. Kliknij w przedmioty, które chcesz obejrzeć.",
   "strefy": {
    "kalendarz": {
     "n": "kalendarz",
     "t": "Na ścianie kalendarz. Przy dacie z kwietnia napisane „ginekolog, USG”, przekreślone i podpisane: „mama przełożyła”.",
     "daje": "termin"
    },
    "notes": {
     "n": "notatki",
     "t": "Notatki z konserwacji malarstwa, pismo równe, aż do strony sprzed dwóch tygodni. Potem litery rosną, a zdania się urywają.",
     "daje": "narastanie"
    },
    "szuflada": {
     "n": "szuflada",
     "t": "W szufladzie skierowanie na USG miednicy, nieodebrane, i paragon z apteki za leki przeciwbólowe, cztery w ciągu pół roku.",
     "daje": "brzuch_bol"
    },
    "lozko_mai": {
     "n": "łóżko Mai",
     "t": "Pościel skotłowana i ściągnięta na podłogę po jednej stronie. Kinga: „Tak było rano, po tamtej nocy”.",
     "daje": "noc_drgawki"
    },
    "sztaluga": {
     "n": "sztaluga",
     "t": "Na sztaludze nieskończona kopia: twarz świętego ma domalowaną tylko połowę. Pędzle zostały nieumyte, z zaschniętą farbą."
    },
    "lustro": {
     "n": "lustro",
     "t": "Lustro zasłonięte ręcznikiem. Kinga mówi, że Maja zasłoniła je sama, bo „patrzyli przez nie”."
    },
    "okno": {
     "n": "okno",
     "t": "Okno uchylone od tygodnia, mimo zimna. „Mówiła, że inaczej jej duszno.”"
    },
    "lozko_kingi": {
     "n": "łóżko Kingi",
     "t": "Zasłane. Na poduszce leży telefon z pękniętym ekranem."
    },
    "krzeslo": {
     "n": "krzesło",
     "t": "Na oparciu kurtka Mai, w kieszeni bilet do teatru na jutro. Z zeszłego miesiąca."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Czwartek. Maja prawie nie mówi, ruchy ust są wyraźniejsze, a tętno dalej skacze.",
    "daje": [
     "usta"
    ]
   },
   "3": {
    "t": "Piątek. Matka nie wychodzi z sali. Psychiatra dzwoni i pyta o wyniki."
   }
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Bez krwawienia i bez zmiany ogniskowej.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "mr": {
    "n": "MR głowy z kontrastem",
    "h": 2,
    "t": "Płaty skroniowe prawidłowe: obraz nie przemawia za opryszczkowym zapaleniem mózgu.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_brain"
    },
    "ryz": {
     "id": "mr_pobudzenie",
     "zanim": [
      "toks"
     ],
     "naj": "Uzgodnij badanie z anestezjologiem i zadbaj o nadzór.",
     "fx": "drgawki",
     "t": "Pobudzona chora nie wytrzymuje w tunelu. Technik podaje coś na uspokojenie na własną rękę; po chwili oddech robi się płytki, a ciśnienie spada.",
     "nagly": {
      "t": "Maja zrywa cewki rezonansu, a po podanym pospiesznie leku przestaje reagować. Oddech płytki, ciśnienie niskie.",
      "fx": "oddech",
      "mon": {
       "hr": 58,
       "spo2": 86
      },
      "op": [
       {
        "t": "Udrożnić drogi oddechowe, natlenić, wezwać anestezjologa",
        "ok": 1,
        "wyj": "Po kilku oddechach workiem saturacja wraca. Anestezjolog zostaje przy niej do końca badania."
       },
       {
        "t": "Dokończyć badanie, skoro wreszcie leży spokojnie",
        "ok": -1,
        "wyj": "Leży spokojnie, bo coraz słabiej oddycha."
       },
       {
        "t": "Podać jeszcze jedną dawkę, żeby się nie wybudziła",
        "ok": -1,
        "wyj": "Druga dawka kończy to, co zaczęła pierwsza."
       },
       {
        "t": "Wysunąć stół i czekać, aż się wybudzi",
        "ok": 0,
        "wyj": "Czekanie nie udrożni dróg oddechowych."
       }
      ],
      "zle": "Nikt nie zabezpieczył oddechu."
     }
    }
   },
   "lp": {
    "n": "Punkcja lędźwiowa z badaniem płynu",
    "h": 2,
    "t": "Umiarkowana limfocytoza, glukoza prawidłowa, bez bakterii.",
    "daje": "plyn",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    },
    "wym": [
     "tk"
    ]
   },
   "hsv": {
    "n": "PCR płynu w kierunku wirusa opryszczki",
    "h": 2,
    "t": "Ujemne. Do czasu wyniku chora i tak dostaje acyklowir.",
    "daje": "pcr_hsv",
    "wym": [
     "plyn"
    ]
   },
   "eeg": {
    "n": "EEG",
    "h": 1,
    "t": "Uogólnione zwolnienie z ostrymi falami. Zapis pasuje do zapalenia mózgu, ale nie wskazuje przyczyny.",
    "daje": "eeg",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   "nmdar": {
    "n": "Przeciwciała przeciw receptorowi NMDA w płynie i surowicy",
    "h": 3,
    "t": "Obecne w obu próbkach.",
    "daje": "nmdar",
    "wym": [
     "plyn"
    ]
   },
   "usg": {
    "n": "USG miednicy",
    "h": 1,
    "t": "W jajniku dobrze odgraniczona torbiel z jasnym guzkiem rzucającym cień: obraz dojrzałego potworniaka.",
    "daje": "usg",
    "obraz": {
     "typ": "skan",
     "img": "scan_usg_jajnik",
     "w": [
      64,
      62,
      20
     ]
    }
   },
   "toks": {
    "n": "Badania toksykologiczne",
    "h": 1,
    "t": "Ujemne.",
    "daje": "toks"
   },
   "neuro2": {
    "n": "Kolejna dawka leku przeciwpsychotycznego",
    "h": 1,
    "t": "Pielęgniarka pyta, czy na pewno.",
    "szkoda": 2,
    "ryz": {
     "id": "neuroleptyk",
     "fx": "drgawki",
     "t": "Po kolejnej dawce Maja sztywnieje, temperatura rośnie, a tętno przyspiesza. To obraz złośliwego zespołu neuroleptycznego, a nie poprawy."
    }
   }
  },
  "leczenie": [
   {
    "id": "immuno",
    "t": "Immunoterapia pierwszego rzutu: steroidy, plazmafereza albo immunoglobuliny",
    "ok": 1,
    "wyj": "Im wcześniej zacznie się immunoterapię, tym większa szansa na dobry powrót do zdrowia."
   },
   {
    "id": "guz",
    "t": "Usunięcie potworniaka jajnika",
    "ok": 1,
    "wyj": "U kobiet, u których znajduje się guz, jego usunięcie jest częścią leczenia."
   },
   {
    "id": "acyklo",
    "t": "Acyklowir do czasu wykluczenia opryszczkowego zapalenia mózgu",
    "ok": 1,
    "wyj": "Dopóki nie ma ujemnego wyniku, leczy się tak, jakby to była opryszczka."
   },
   {
    "id": "drugi",
    "t": "Drugi rzut (rytuksymab, czasem cyklofosfamid), jeśli nie ma poprawy",
    "ok": 0,
    "wyj": "Brak poprawy na początku nie przesądza o złym rokowaniu, ale bywa wskazaniem do leczenia drugiego rzutu."
   },
   {
    "id": "psych",
    "t": "Powrót na psychiatrię z rozpoznaniem schizofrenii",
    "ok": -1,
    "wyj": "To leczenie samego objawu. Przeciwciała będą niszczyć mózg dalej.",
    "smierc": "Maja wróciła na oddział psychiatryczny. Chwiejność autonomiczna i napady narastały przez trzy tygodnie, w miejscu, w którym nikt nie monitorował tętna."
   },
   {
    "id": "neuro2",
    "t": "Zwiększyć dawkę leku przeciwpsychotycznego",
    "ok": -1,
    "wyj": "Nie leczy przyczyny, a grozi złośliwym zespołem neuroleptycznym."
   },
   {
    "id": "bezguza",
    "t": "Immunoterapia bez szukania guza",
    "ok": -1,
    "wyj": "Po rozpoznaniu trzeba poszukać guza: u około 30% kobiet w tym wieku jest potworniak jajnika."
   }
  ],
  "wymaga": [
   "nmdar",
   "usg"
  ],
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
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty; próbki do badań",
    "upust": false
   },
   "opony": {
    "kark": 0,
    "kernig": 0,
    "brudz": 0
   },
   "czucie": {
    "wzor": null,
    "mod": "oba"
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Odpowiada z dużym opóźnieniem, myli dni i pyta o to samo co kilka minut. Między zdaniami powtarza ruchy ust.",
    "daje": "pamiec"
   },
   "reka:glowa": {
    "t": "Kark miękki, bez objawów oponowych. Skóra gorąca: podgorączkowa.",
    "daje": "kark"
   },
   "latarka:oczy": {
    "t": "Źrenice równe, reagują prawidłowo.",
    "daje": "zrenice"
   },
   "reka:twarz": {
    "t": "Ruchy ust i języka powtarzają się same, także gdy nikt do niej nie mówi.",
    "daje": "usta"
   },
   "steto:klatka": "Serce miarowe, ale tętno zmienia się w trakcie badania ze 120 na 60.",
   "mlotek:kolanoP": "Odruchy kolanowe żywe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe żywe, symetryczne."
  },
  "bedmap": {
   "Nazywanie": "nazywanie",
   "Spirala i zegar": "rys",
   "Punkcja lędźwiowa": "plyn",
   "Objawy oponowe": {
    "bez sztywn": "kark"
   }
  },
  "odprawa": [
   {
    "kto": "zielinski",
    "h": "psychoza",
    "t": "Dwadzieścia trzy lata, urojenia, pobudzenie. Psychiatria już postawiła rozpoznanie.",
    "spr": "Sprawdź, czy to naprawdę pierwszy epizod i czy ma gorączkę.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "opryszczkowe_zapalenie_mozgu",
    "t": "Gorączka, zaburzenia pamięci i zachowania. To może być opryszczka i to nie czeka.",
    "spr": "Rezonans, punkcja lędźwiowa i PCR w kierunku wirusa opryszczki.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "anty_nmdar",
    "t": "Młoda kobieta, psychoza, potem ruchy ust i skaczące tętno. Pytałabym o przeciwciała i o jajniki.",
    "spr": "Przeciwciała przeciw receptorowi NMDA w płynie i USG miednicy.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "bakteryjne_zapalenie_opon",
    "t": "Gorączka i splątanie. Opon nie skreślam bez płynu.",
    "spr": "Zbadaj kark i obejrzyj płyn.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "padaczka",
    "t": "A może to stan po napadach, których nikt nie widział?",
    "spr": "Zapytaj współlokatorkę o noce i zrób EEG.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "kleszczowe_zapalenie_mozgu",
    "t": "Wirusowe zapalenie mózgu po kleszczu też zaczyna się od zmiany zachowania.",
    "spr": "Zapytaj o las, kleszcza i rumień.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "autoimmun"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Zaburzenia pamięci, zachowania i ruchy mimowolne: to kora i struktury głębokie, nie opony.",
    "co": "Narastanie przez tygodnie, brak zakażenia w płynie i guz w miednicy.",
    "pilne": "Każdy dzień zwłoki pogarsza powrót do zdrowia, ale to nie są minuty."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "usta",
     "tetno"
    ],
    "t": "Na korytarzu monitor pokazuje tętno sprzątaczki, która podłączyła się dla żartu. Liczba skacze, choć kobieta stoi spokojnie i śpiewa pod nosem.",
    "m": "Urojenia tłumaczy psychiatria. Ale tętno i ciśnienie, które skaczą same, i usta, które ruszają się bez jej zgody, biorą się z mózgu, nie z myśli."
   },
   {
    "wym": [
     "brzuch_bol"
    ],
    "t": "Kruk ogląda w szufladzie dyżurki nieodebrane skierowania. Połowa dotyczy badań, które nic by nie zmieniły. Połowa nie.",
    "m": "Choroba, która siedzi w głowie, nie zawsze zaczyna się w głowie. Komu wyszło USG miednicy, a kto na nie nie dotarł?"
   }
  ],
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
   },
   {
    "tytul": "Benign Adnexal Masses",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/gynecology-and-obstetrics/benign-gynecologic-lesions/benign-ovarian-masses",
    "dostep": "2026-12-24"
   }
  ],
  "niesmiertelny": false,
  "nagly": {
   "n": "uogólniony napad drgawkowy",
   "po": 5,
   "fx": "drgawki",
   "mon": {
    "hr": 138,
    "spo2": 89
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
   "t": "Maja urywa w pół ruchu, sztywnieje i zaczyna drgać całym ciałem. Matka krzyczy, żeby włożyć jej coś między zęby.",
   "op": [
    {
     "t": "Na bok, coś miękkiego pod głowę, rozluźnić ubranie, liczyć czas",
     "ok": 1,
     "wyj": "Po półtorej minuty drgawki ustają. Maja oddycha, ślina spływa swobodnie na bok."
    },
    {
     "t": "Włożyć coś między zęby, żeby nie przygryzła języka",
     "ok": -1,
     "wyj": "Łamie się ząb, a drogi oddechowe robią się niedrożne. Języka i tak nie da się w ten sposób ochronić."
    },
    {
     "t": "Przytrzymać ramiona i nogi",
     "ok": 0,
     "wyj": "Drgawek nie da się przytrzymać, a siniaki zostaną."
    },
    {
     "t": "Wynieść matkę z sali i wezwać ochronę",
     "ok": 0,
     "wyj": "Na korytarzu robi się spokojniej. Przy chorej nie."
    }
   ],
   "dalej": "Drgawki trwają, twarz sinieje.",
   "dobrze": "Po napadzie jest senna, ale oddycha sama. Wracaj do diagnostyki, bo to nie był ostatni napad.",
   "zle": "Napad skończył się zachłyśnięciem i trzema dniami na respiratorze.",
   "skutek": "trwale"
  },
  "zwloka": {
   "od": 4,
   "t": "Maja prawie nie mówi, tętno skacze coraz mocniej, a napady powtarzają się co kilka godzin.",
   "smierc": "Bez immunoterapii chwiejność autonomiczna doprowadziła do zatrzymania krążenia."
  },
  "epilog": {
   "dobry": "Po usunięciu potworniaka i immunoterapii Maja spędza w szpitalu jeszcze trzy miesiące. Powrót jest powolny: najpierw wraca sen, potem słowa, na końcu pamięć. Po roku kończy kopię świętego, choć twarz maluje wolniej niż kiedyś.",
   "zly": "Maja wraca do domu po pół roku. Mówi, czyta i poznaje bliskich, ale studiów nie kończy. Pędzelek trzyma pewnie dopiero po południu, kiedy nie jest zmęczona.",
   "smierc": "Na uczelni zostaje jej nieskończona kopia ołtarza. Profesor nie pozwala jej nikomu dokończyć."
  },
  "sceny": {
   "dobry": {
    "img": "epi_nmdar",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Rok później. Pracownia konserwacji malarstwa, późne popołudnie."
     ],
     [
      "pacjentka",
      "Twarz świętego skończyłam w maju. Pół roku na jedną twarz."
     ],
     [
      "kruk",
      "Znam kogoś, kto na jedną twarz potrzebował ośmiu dni i się pomylił."
     ],
     [
      "matka",
      "Panie doktorze, ja do końca życia będę pamiętać, że odwołałam tamtą wizytę."
     ],
     [
      "kruk",
      "Proszę pamiętać też, że to pani nie dała za wygraną po ośmiu dniach na psychiatrii. Jedno i drugie było pani decyzją."
     ],
     [
      "pacjentka",
      "Kinga mi powiedziała o tym nagraniu. Bała się, że ją znienawidzę."
     ],
     [
      "kruk",
      "A pani?"
     ],
     [
      "pacjentka",
      "Poprosiłam, żeby mi je pokazała. Chcę wiedzieć, co się ze mną działo, skoro sama tego nie pamiętam."
     ],
     [
      "kruk",
      "To najzdrowsze zdanie, jakie dziś usłyszałem. A słyszałem dziś dwie odprawy."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Korytarz oddziału, kontrola."
     ],
     [
      "matka",
      "Ona mówi, czyta, poznaje wszystkich. Tylko nie wróci na uczelnię."
     ],
     [
      "kruk",
      "Mózg goi się wolniej niż obraz."
     ],
     [
      "psychiatra",
      "Trzymałem ją osiem dni. Gdyby przeciwciała zbadano wcześniej…"
     ],
     [
      "kruk",
      "Pan ją przysłał. Większość nie przysyła. Niech pan na tym nie poprzestaje i napisze o tym tak, żeby przeczytali to inni."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Kruk siedzi nad szachownicą, obok leży nieotwarta koperta z uczelni."
     ],
     [
      "nowicka",
      "Miała dwadzieścia trzy lata i rozpoznanie, które do niej nie pasowało."
     ],
     [
      "kruk",
      "Pasowało wszystkim oprócz niej."
     ],
     [
      "nowicka",
      "Mówił pan, że tętno zawsze mówi prawdę."
     ],
     [
      "kruk",
      "Mówiłem. I patrzyłem, jak mówi, przez cztery dni. Proszę usiąść, zagramy jedną partię. Potem obie napiszemy, co trzeba zmienić w przyjęciach z psychiatrii."
     ]
    ]
   }
  }
 },
 "wil": {
  "id": "wil",
  "tytul": "Wskazówka sekundowa",
  "sub": "uczeń zegarmistrza bełkocze i drżą mu ręce, a wszyscy czują alkohol, którego nie ma",
  "dz": "wilson",
  "poziom": 3,
  "pacjent": {
   "n": "Kacper Dudek",
   "wiek": 19,
   "img": "er_young_m"
  },
  "intro": "Wtorek, południe. Kacpra Dudka (19 lat), ucznia zegarmistrza, przywiozła matka. Od roku drżą mu ręce, od wiosny mówi niewyraźnie i wybucha złością. W szkole dostał naganę za przychodzenie na zajęcia po alkoholu.",
  "kruk": "Kruk podaje Kacprowi kubek z wodą i patrzy nie na ręce, tylko na kącik ust. Kruk: „Rok temu ustawiał pan włos w zegarku. Od piwa ręka drży rano. Panu drży od roku.”",
  "dowody": {
   "drzenie": {
    "t": "Od roku drżą mu ręce, coraz mocniej",
    "src": "objaw",
    "obj": "drzenie",
    "start": true,
    "za": [
     "wilson",
     "drzenie_samoistne"
    ]
   },
   "mowa": {
    "t": "Mówi niewyraźnie, jakby miał kluski w ustach",
    "src": "objaw",
    "obj": "dyzartria",
    "start": true,
    "za": [
     "wilson"
    ],
    "pr": [
     "drzenie_samoistne"
    ]
   },
   "zlosc": {
    "t": "Od wiosny wybuchy złości, oceny poleciały w dół",
    "src": "objaw",
    "obj": "zmiana_osobowosci",
    "start": true,
    "za": [
     "wilson"
    ]
   },
   "slina": {
    "t": "Ślina zbiera się w kąciku ust, ociera ją rękawem",
    "src": "badanie przy łóżku",
    "obj": "slinienie",
    "za": [
     "wilson"
    ],
    "pr": [
     "drzenie_samoistne"
    ]
   },
   "rok": {
    "t": "W zeszycie majstra: pierwsze pomyłki rok temu, potem co miesiąc więcej",
    "src": "rozmowa: majster",
    "za": [
     "wilson"
    ],
    "pr": [
     "guz_mozgu"
    ]
   },
   "trzezwy": {
    "t": "Majster codziennie z nim pracuje: Kacper nigdy nie pachniał alkoholem",
    "src": "rozmowa: majster",
    "pr": [
     "upojenie_alkoholowe"
    ]
   },
   "alko": {
    "t": "Alkoholu we krwi nie wykryto",
    "src": "badanie krwi",
    "pr": [
     "upojenie_alkoholowe"
    ]
   },
   "krztusi": {
    "t": "Krztusi się przy jedzeniu, więc je sam, żeby nikt nie widział",
    "src": "rozmowa: pacjent",
    "obj": "dysfagia",
    "za": [
     "wilson"
    ]
   },
   "polyk": {
    "t": "Kaszel po pierwszych łykach wody",
    "src": "badanie przy łóżku",
    "obj": "dysfagia",
    "za": [
     "wilson"
    ],
    "pr": [
     "drzenie_samoistne"
    ]
   },
   "rodzice": {
    "t": "Rodzice i dziadkowie nie mieli drżenia, ruchów mimowolnych ani otępienia",
    "src": "rozmowa: matka",
    "pr": [
     "huntington",
     "drzenie_samoistne"
    ]
   },
   "brat": {
    "t": "Starszy brat zmarł w wieku 17 lat na niewydolność wątroby, przyczyny nie ustalono",
    "src": "rozmowa: matka",
    "za": [
     "wilson"
    ]
   },
   "siostra": {
    "t": "Kacper ma młodszą siostrę, Hanię, 14 lat. Zdrowa, nigdy niebadana",
    "src": "rozmowa: matka"
   },
   "spirala": {
    "t": "Spirala w regularnych ząbkach, zegar rozplanowany dobrze",
    "src": "badanie przy łóżku",
    "obj": "drzenie"
   },
   "proby": {
    "t": "Aminotransferazy podwyższone, w starych wynikach też",
    "src": "badanie krwi",
    "obj": "objawy_watrobowe",
    "za": [
     "wilson"
    ],
    "pr": [
     "drzenie_samoistne",
     "huntington"
    ]
   },
   "wirusy": {
    "t": "Wirusowe zapalenie wątroby wykluczone",
    "src": "badanie krwi"
   },
   "kf": {
    "t": "Pierścień Kaysera-Fleischera w obu oczach",
    "src": "badanie przy łóżku",
    "obj": "pierscien_kf",
    "za": [
     "wilson"
    ],
    "pr": [
     "huntington",
     "stwardnienie_rozsiane"
    ]
   },
   "cerulo": {
    "t": "Ceruloplazmina we krwi niska",
    "src": "badanie krwi",
    "za": [
     "wilson"
    ]
   },
   "miedz": {
    "t": "Dobowe wydalanie miedzi z moczem wyraźnie zwiększone",
    "src": "badanie moczu",
    "za": [
     "wilson"
    ]
   },
   "mr": {
    "t": "MR głowy: bez guza i bez ognisk demielinizacji",
    "src": "obrazowanie",
    "pr": [
     "guz_mozgu",
     "stwardnienie_rozsiane"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Kacper Dudek",
    "rola": "pacjent, 19 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Nie piłem. Od tego zacznijmy, bo wszyscy od tego zaczynają. Nie piłem.",
      "op": [
       {
        "t": "Wierzę panu. Od kiedy drżą ręce?",
        "do": "rece"
       },
       {
        "t": "Jak idzie jedzenie i picie?",
        "do": "jedzenie"
       },
       {
        "t": "Skąd ta złość?",
        "do": "zlosc"
       },
       {
        "t": "Co jest najtrudniejsze w warsztacie?",
        "do": "warsztat"
       }
      ]
     },
     "rece": {
      "t": "Od zeszłej zimy. Najpierw tylko przy włosie, wie pan, taka sprężynka cieńsza od rzęsy. Teraz nie umiem zapiąć guzika.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "jedzenie": {
      "t": "Normalnie. Jem u siebie w pokoju.",
      "op": [
       {
        "t": "Dlaczego sam?",
        "do": "sam"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "sam": {
      "t": "Bo się krztuszę. Zupą, chlebem, własną śliną. Mama by zaraz płakała, a ja nie mam siły na płakanie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "krztusi"
     },
     "zlosc": {
      "t": "Nie wiem. Rzuciłem budzikiem w ścianę. Dobrym budzikiem. Potem godzinę zbierałem sprężynki i nie mogłem ich złapać.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "warsztat": {
      "t": "Wskazówka sekundowa. Trzeba ją nasadzić jednym ruchem. Majster mówi: nie oddychaj. Ja nie oddycham, a ona i tak tańczy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kf": {
      "t": "Pierścień? W oku? Mama mówiła, że mam ładne oczy, takie ze złotem."
     },
     "alko": {
      "t": "No proszę. Niech pan to wydrukuje. Dwa razy, jedno dla szkoły."
     },
     "brat": {
      "t": "Bartek. Miał siedemnaście lat. U nas się o nim nie rozmawia, bo mama wychodzi z pokoju."
     }
    },
    "domysl": "Nie wiem. Ja znam się na zegarkach. Tam, jak coś drży, to czegoś jest za dużo albo za mało."
   },
   "matka": {
    "n": "Renata Dudek",
    "rola": "matka, 46 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Panie doktorze, on się zmienił. Szkoła mówi, że pije. Ja sprawdzam plecaki i nic nie znajduję, a on na mnie krzyczy.",
      "op": [
       {
        "t": "Czy ktoś w rodzinie miał drżenie albo otępienie?",
        "do": "rodzina"
       },
       {
        "t": "Czy Kacper miał kiedyś badaną wątrobę?",
        "do": "watroba"
       },
       {
        "t": "Czy Kacper ma rodzeństwo?",
        "do": "rodzenstwo"
       }
      ]
     },
     "rodzina": {
      "t": "Nikt. Rodzice zdrowi, mąż zdrowy, dziadek męża w wieku dziewięćdziesięciu lat nawlekał igłę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "rodzice"
     },
     "watroba": {
      "t": "(odwraca wzrok) Coś mu tam wychodziło w szkole podstawowej. Podwyższone. Pani doktor mówiła, że to po wirusie i że przejdzie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "rodzenstwo": {
      "t": "Hania, czternaście lat. Zdrowa jak ryba.",
      "op": [
       {
        "t": "Tylko Hania?",
        "do": "tylko"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "siostra"
     },
     "tylko": {
      "t": "Tylko Hania. Teraz tylko Hania.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "proby": {
      "t": "Znowu wątroba? Nie. Proszę, tylko nie wątroba. Bartek też miał wątrobę. Mój starszy syn. Siedemnaście lat, dwa tygodnie i koniec. Nikt nam nie powiedział, od czego.",
      "daje": "brat"
     },
     "kf": {
      "t": "Miedź? To się dziedziczy? To Bartek… Mój starszy syn umarł na wątrobę. Miał siedemnaście lat.",
      "daje": "brat"
     },
     "alko": {
      "t": "Czyli mówił prawdę. A ja mu wąchałam kurtkę."
     },
     "siostra": {
      "t": "Hania też? Przywiozę ją dzisiaj. Teraz. Powiedzcie tylko, na które piętro."
     }
    },
    "domysl": "Myślałam, że to dorastanie. Potem, że złe towarzystwo. Teraz to już boję się myśleć."
   },
   "majster": {
    "n": "Edward Pilch",
    "rola": "zegarmistrz, 68 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Czterdzieści lat uczę chłopaków. Kacper miał najlepszą rękę ze wszystkich. Miał, panie doktorze. I nikt mi nie wmówi, że to wódka.",
      "op": [
       {
        "t": "Skąd ta pewność?",
        "do": "pewnosc"
       },
       {
        "t": "Kiedy zaczęły się pomyłki?",
        "do": "pomylki"
       },
       {
        "t": "Co pan jeszcze zauważył?",
        "do": "inne"
       }
      ]
     },
     "pewnosc": {
      "t": "Siedzimy ramię w ramię, przy jednej lampie. Czuję, co jadł na śniadanie. Alkoholu nie czułem ani razu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "trzezwy"
     },
     "pomylki": {
      "t": "Prowadzę zeszyt. Każda naprawa, każda pomyłka. Pierwsza w zeszłym roku w listopadzie. Potem dwie w miesiącu, potem dziesięć. Równo jak zegar, tylko w złą stronę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "rok"
     },
     "inne": {
      "t": "Zaczął się garbić nad stołem i trzymać łokieć przy ciele, żeby uciszyć rękę. I wyciera usta. Ciągle wyciera usta.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "slina"
     }
    },
    "przedstaw": {
     "mr": {
      "t": "Czyli nie guz. To już coś. Mogę mu powiedzieć, że stołek na niego czeka?"
     },
     "spirala": {
      "t": "Niech pan patrzy, jakie równe ząbki. Jak kółko wychwytowe. To nie jest pijana ręka."
     }
    },
    "domysl": "Zegarek, który się spieszy, też nie jest pijany. Coś mu się dostało do mechanizmu."
   }
  },
  "dni": {
   "2": {
    "t": "Środa. Kacper nie zjadł śniadania i mówi, że nie jest głodny. Na poduszce mokra plama.",
    "daje": [
     "slina"
    ]
   },
   "3": {
    "t": "Czwartek. Matka siedzi na korytarzu z młodszą córką. Dziewczynka rysuje zegary."
   }
  },
  "zlecenia": {
   "alko": {
    "n": "Alkohol i badania toksykologiczne",
    "h": 1,
    "t": "Alkoholu i innych substancji nie wykryto.",
    "daje": "alko"
   },
   "proby": {
    "n": "Próby wątrobowe",
    "h": 1,
    "t": "Aminotransferazy podwyższone. W dokumentacji z podstawówki ten sam wynik, bez wyjaśnienia.",
    "daje": "proby"
   },
   "wirusy": {
    "n": "Badania w kierunku wirusowego zapalenia wątroby",
    "h": 2,
    "t": "Ujemne.",
    "daje": "wirusy",
    "wym": [
     "proby"
    ]
   },
   "cerulo": {
    "n": "Ceruloplazmina we krwi",
    "h": 2,
    "t": "Niska. Sam wynik nie przesądza: bywa niski także u nosicieli i w innych chorobach wątroby. Obejrzyj rogówki.",
    "daje": "cerulo"
   },
   "miedz": {
    "n": "Dobowa zbiórka moczu na miedź",
    "h": 3,
    "t": "Wydalanie miedzi wyraźnie zwiększone.",
    "daje": "miedz"
   },
   "mr": {
    "n": "MR głowy",
    "h": 2,
    "t": "Bez guza i bez ognisk demielinizacji.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_brain"
    }
   },
   "miedz_krew": {
    "n": "Miedź w surowicy",
    "h": 1,
    "t": "W granicach normy. W tej chorobie bywa wysoka, prawidłowa albo niska, więc niewiele mówi."
   },
   "neuroleptyk": {
    "n": "Lek przeciwpsychotyczny na wybuchy złości",
    "h": 1,
    "t": "Pielęgniarka pyta, czy na pewno.",
    "szkoda": 2,
    "ryz": {
     "id": "neuroleptyk_ruch",
     "fx": "drgawki",
     "t": "Po leku Kacper jest spokojny i sztywny jak deska. Drżenie i połykanie są gorsze niż rano: do objawów choroby doszły objawy polekowe."
    }
   }
  },
  "leczenie": [
   {
    "id": "chelat",
    "t": "Leczenie wiążące miedź (penicylamina albo trientyna), do końca życia",
    "ok": 1,
    "wyj": "Leczenie jest dożywotnie, także gdy objawy ustąpią. Penicylamina może na początku nasilić objawy neurologiczne, więc potrzebna jest ścisła kontrola."
   },
   {
    "id": "dieta",
    "t": "Dieta uboga w miedź i sprawdzenie wody pitnej",
    "ok": 1,
    "wyj": "Bez wątróbki, orzechów nerkowca, skorupiaków, grzybów i kakao. Bez suplementów z miedzią."
   },
   {
    "id": "rodzina",
    "t": "Zbadać młodszą siostrę, rodziców i kuzynów",
    "ok": 1,
    "wyj": "Wczesne leczenie działa najlepiej. Siostra może chorować i nie mieć żadnych objawów."
   },
   {
    "id": "cynk",
    "t": "Cynk razem z penicylaminą, w tej samej porze",
    "ok": -1,
    "wyj": "Lek zwiąże cynk i żaden z nich nie zadziała. Nie wolno przyjmować ich jednocześnie."
   },
   {
    "id": "samoistne",
    "t": "Lek na drżenie samoistne i kontrola za rok",
    "ok": -1,
    "wyj": "Drżenie samoistne nie daje bełkotu, śliny i chorej wątroby.",
    "smierc": "Kacper dostał lek na drżenie i termin za rok. Wątroba nie czekała tak długo. Miał dwadzieścia lat, o trzy więcej niż brat."
   },
   {
    "id": "odwyk",
    "t": "Skierowanie na terapię uzależnień",
    "ok": -1,
    "wyj": "Alkoholu nie było ani we krwi, ani w wywiadzie. Był tylko w opinii szkoły."
   }
  ],
  "wymaga": [
   "kf",
   "cerulo"
  ],
  "bed": {
   "lampa": {
    "kf": true
   },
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
   },
   "polyk": {
    "typ": "kaszel"
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Odpowiada rzeczowo, wie, gdzie jest i jaki jest dzień. Słowa zlewają się, jakby język był za duży.",
    "daje": "mowa"
   },
   "glos:twarz": {
    "t": "Usta lekko otwarte, w kąciku zbiera się ślina. Kacper wyciera ją, zanim ktoś zauważy.",
    "daje": "slina"
   },
   "reka:twarz": {
    "t": "Usta lekko otwarte, w kąciku zbiera się ślina. Kacper wyciera ją, zanim ktoś zauważy.",
    "daje": "slina"
   },
   "reka:dlonP": "Wyciągnięta ręka drży, przy sięganiu po kubek mocniej. Siła prawidłowa.",
   "reka:dlonL": "Drżenie takie jak po prawej, trochę mniejsze. Siła prawidłowa.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": "Serce i płuca bez zmian."
  },
  "bedmap": {
   "Lampa szczelinowa": {
    "pierścień": "kf"
   },
   "Spirala i zegar": "spirala",
   "Połykanie wody": {
    "kaszel": "polyk"
   }
  },
  "odprawa": [
   {
    "kto": "zielinski",
    "h": "guz_mozgu",
    "t": "Zmiana zachowania i mowy u młodego człowieka. Zróbmy rezonans, zanim zaczniemy filozofować.",
    "spr": "MR głowy.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "drzenie_samoistne",
    "t": "Drży przy precyzyjnych ruchach. Drżenie samoistne zaczyna się także u młodych.",
    "spr": "Zapytaj o rodzinę i sprawdź, czy jest coś poza drżeniem.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "wilson",
    "t": "Młody, drży, bełkocze i zmienił charakter. Zanim ktoś powie „alkohol”, zajrzałabym mu w rogówki.",
    "spr": "Lampa szczelinowa i ceruloplazmina.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "upojenie_alkoholowe",
    "t": "Szkoła nie wzięła tego z powietrza. Bełkocze, zatacza literki.",
    "spr": "Alkohol we krwi i rozmowa z kimś, kto widuje go codziennie.",
    "etap": 2
   },
   {
    "kto": "nowicka",
    "h": "stwardnienie_rozsiane",
    "t": "Dyzartria i drżenie w tym wieku. Demielinizacji nie pomijam.",
    "spr": "MR głowy.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "huntington",
    "t": "Zmiana osobowości i ruchy. Zapytałabym o dziadków.",
    "spr": "Wywiad rodzinny.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "toksyna"
   ],
   "pilne": [
    "dzis",
    "planowo"
   ],
   "wsk": {
    "gdzie": "Drżenie, mowa, połykanie i zachowanie naraz: to struktury głębokie mózgu, nie nerw i nie mięsień.",
    "co": "Wątroba, rogówka i mózg chorują razem. Coś się odkłada we wszystkich trzech.",
    "pilne": "Rozwijało się rok, nie minuty. Ale leczenia nie odkłada się na później, bo zniszczonego nie zawsze da się odzyskać."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "drzenie",
     "proby"
    ],
    "t": "Kruk próbuje oczyścić ekspres w dyżurce. Rurka jest zielona od nalotu, a kawa smakuje jak moneta.",
    "m": "Ręce i wątroba. Dwa różne oddziały, dwa różne skierowania. A gdyby to była jedna rura, w której coś się odkłada?"
   },
   {
    "wym": [
     "brat"
    ],
    "t": "Na tablicy ogłoszeń wisi drzewo genealogiczne z konkursu dla dzieci personelu. Jedna gałąź jest ucięta w pół.",
    "m": "Dwóch synów i dwie chore wątroby. Zdrowi rodzice niczego tu nie wykluczają. Kto jeszcze wisi na tym drzewie?"
   }
  ],
  "zrodla": [
   {
    "tytul": "Wilson Disease (L.E. Johnson)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-05",
    "url": "https://www.msdmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease",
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
  "niesmiertelny": false,
  "nagly": {
   "n": "zadławienie",
   "po": 4,
   "fx": "oddech",
   "mon": {
    "hr": 132,
    "spo2": 84
   },
   "zrodlo": "https://www.msdmanuals.com/professional/critical-care-medicine/how-to-do-basic-airway-procedures/how-to-do-abdominal-thrusts-and-back-blows-in-the-conscious-adult-or-child-who-is-choking",
   "t": "Matka przyniosła pierogi. Kacper wstaje, łapie się obiema rękami za gardło i nie wydaje żadnego dźwięku. Nie kaszle. Nie może.",
   "op": [
    {
     "t": "Uderzenia między łopatki i uciśnięcia nadbrzusza, wezwać pomoc",
     "ok": 1,
     "wyj": "Po trzecim uciśnięciu kęs wypada na podłogę. Kacper bierze oddech, który słychać na całym korytarzu."
    },
    {
     "t": "Podać wodę do popicia",
     "ok": -1,
     "wyj": "Woda nie ma którędy spłynąć. Twarz robi się sina."
    },
    {
     "t": "Zachęcać do kaszlu i czekać",
     "ok": 0,
     "wyj": "Kaszel pomaga temu, kto może kaszleć. Kacper nie może."
    },
    {
     "t": "Położyć i podać tlen przez maskę",
     "ok": -1,
     "wyj": "Tlen dochodzi do ust i tam się kończy."
    }
   ],
   "dalej": "Usta sinieją, kolana się uginają.",
   "dobrze": "Oddycha sam. Od teraz nic doustnie, dopóki ktoś nie oceni połykania.",
   "zle": "Kęs usunięto dopiero laryngoskopem. Za późno."
  },
  "epilog": {
   "dobry": "Leczenie zaczyna się tego samego tygodnia, a po nim lista rzeczy, których już się nie je. Drżenie ustępuje miesiącami. U Hani badania też wychodzą nieprawidłowe: nie ma żadnych objawów i dzięki leczeniu ma szansę nigdy ich nie mieć.",
   "zly": "Rozpoznanie pada pół roku później, na innym oddziale. Kacper mówi już tylko krótkimi zdaniami. Do warsztatu przychodzi, żeby posłuchać zegarów.",
   "smierc": "W warsztacie jeden zegarek leży rozłożony pod kloszem. Majster nie składa go i nie oddaje."
  },
  "sceny": {
   "dobry": {
    "img": "epi_wil",
    "fx": "lampa",
    "d": [
     [
      "tekst",
      "Dziesięć miesięcy później. Warsztat zegarmistrza, wieczór."
     ],
     [
      "majster",
      "Nie oddychaj."
     ],
     [
      "pacjent",
      "Nie oddycham."
     ],
     [
      "majster",
      "Siedzi. Za pierwszym razem. Panie docencie, niech pan spojrzy."
     ],
     [
      "kruk",
      "Spóźnia się o cztery minuty."
     ],
     [
      "pacjent",
      "To pański zegarek, panie docencie. Spóźniał się, zanim go dotknąłem."
     ],
     [
      "matka",
      "Hania bierze leki od lutego. Nic jej nie jest. Pierwszy raz mam dziecko, któremu nic nie jest, i wiem dlaczego."
     ],
     [
      "kruk",
      "Bartka nikt nie zapytał o oczy. Kacpra zapytano. O jednego za późno, o dwoje w porę."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Osiem miesięcy później. Korytarz poradni."
     ],
     [
      "majster",
      "Stołek trzymam. Powiedziałem mu, że stołek trzymam."
     ],
     [
      "pacjent",
      "Zegary… słyszę. Dobrze słyszę."
     ],
     [
      "kruk",
      "Patrzyliśmy na ręce. Trzeba było spojrzeć w oczy."
     ],
     [
      "majster",
      "A teraz?"
     ],
     [
      "kruk",
      "A teraz się leczy. I siostra się leczy. To mniej, niż powinno być, i więcej, niż miał jego brat."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na biurku Kruka tyka cudzy zegarek."
     ],
     [
      "lis",
      "Miał dziewiętnaście lat. Jego brat siedemnaście."
     ],
     [
      "kruk",
      "I dwa razy ta sama odpowiedź: nie wiadomo, od czego."
     ],
     [
      "lis",
      "Teraz wiadomo."
     ],
     [
      "kruk",
      "Więc proszę zadzwonić do matki i umówić dziewczynkę. Dzisiaj. Jeszcze zanim pani zacznie płakać."
     ]
    ]
   }
  }
 },
 "szy": {
  "id": "szy",
  "tytul": "Coś chrupnęło",
  "sub": "znana migrena, nowy ból i powieka, która opadła tylko trochę",
  "dz": "rozwarstwienie_szyjnej",
  "pilne": 1,
  "poziom": 3,
  "pacjent": {
   "n": "Dorota Sawicka",
   "wiek": 38,
   "img": "er_mid_f"
  },
  "intro": "Sobota, wieczór. Dorota Sawicka (38 lat), fryzjerka, przyjechała z mężem. Od trzech dni boli ją lewa strona szyi, twarzy i głowy. Od lat leczy się na migrenę. Lekarz w nocnej pomocy zapisał jej silniejsze tabletki i kazał spać w ciemności.",
  "kruk": "Kruk gasi światło w gabinecie, liczy do pięciu i zapala. Patrzy tylko na oczy pacjentki. Kruk: „Migrenę zna pani od dwudziestu lat. Proszę mi ją przedstawić. Bo ta, z którą pani dziś przyszła, wygląda mi na kogoś obcego.”",
  "dowody": {
   "szyja": {
    "t": "Od trzech dni ból lewej strony szyi i twarzy",
    "src": "objaw",
    "obj": "bol_szyi_twarzy",
    "start": true,
    "za": [
     "rozwarstwienie_szyjnej"
    ]
   },
   "glowa": {
    "t": "Ból głowy po lewej stronie",
    "src": "objaw",
    "obj": "bol_glowy",
    "start": true,
    "za": [
     "migrena",
     "rozwarstwienie_szyjnej"
    ]
   },
   "migreny": {
    "t": "Od lat leczona na migrenę",
    "src": "dokumentacja",
    "start": true,
    "za": [
     "migrena",
     "rozwarstwienie_szyjnej"
    ]
   },
   "inny": {
    "t": "Ten ból nie przypomina jej migren: jest w szyi, bez mdłości i nie mija po śnie",
    "src": "rozmowa: pacjentka",
    "za": [
     "rozwarstwienie_szyjnej"
    ],
    "pr": [
     "migrena"
    ]
   },
   "ciagly": {
    "t": "Ból trwa bez przerwy trzy dni, narastał godzinami; bez napadów i łzawienia",
    "src": "rozmowa: pacjentka",
    "pr": [
     "klasterowy_bol_glowy",
     "krwotok_podpajeczynowkowy"
    ]
   },
   "oko": {
    "t": "Wczoraj na kilka minut przestała widzieć na lewe oko",
    "src": "rozmowa: pacjentka",
    "obj": "przemijajace_zaniewidzenie",
    "za": [
     "rozwarstwienie_szyjnej"
    ]
   },
   "szum": {
    "t": "W lewym uchu słyszy szum w rytm tętna",
    "src": "rozmowa: mąż",
    "obj": "szum_pulsacyjny",
    "za": [
     "rozwarstwienie_szyjnej"
    ],
    "pr": [
     "migrena"
    ]
   },
   "masaz": {
    "t": "Dzień przed bólem była na masażu karku",
    "src": "rozmowa: mąż",
    "za": [
     "rozwarstwienie_szyjnej"
    ]
   },
   "nastawil": {
    "t": "Masażysta gwałtownie skręcił jej głowę; chrupnęło, a ona zbladła",
    "src": "rozmowa: masażysta",
    "za": [
     "rozwarstwienie_szyjnej"
    ]
   },
   "hormony": {
    "t": "Przyjmuje antykoncepcję hormonalną",
    "src": "rozmowa: mąż",
    "za": [
     "rozwarstwienie_szyjnej"
    ]
   },
   "horner": {
    "t": "Lewa źrenica węższa, powieka lekko opadnięta: zespół Hornera",
    "src": "badanie przy łóżku",
    "obj": "zwezona_zrenica",
    "za": [
     "rozwarstwienie_szyjnej"
    ],
    "pr": [
     "migrena"
    ]
   },
   "krople": {
    "t": "Po kroplach z apraklonidyną lewa źrenica się rozszerzyła",
    "src": "badanie przy łóżku",
    "za": [
     "rozwarstwienie_szyjnej"
    ]
   },
   "reka": {
    "t": "Barki i ręce nie bolą, siła i czucie prawidłowe",
    "src": "badanie przy łóżku",
    "pr": [
     "guz_pancoasta"
    ]
   },
   "kark": {
    "t": "Kark miękki, nie ma sztywności",
    "src": "badanie przy łóżku",
    "pr": [
     "krwotok_podpajeczynowkowy",
     "neuroborelioza"
    ]
   },
   "tk": {
    "t": "TK głowy: bez krwawienia i bez świeżego zawału",
    "src": "obrazowanie",
    "pr": [
     "krwotok_podpajeczynowkowy"
    ]
   },
   "angio": {
    "t": "Angio-TK szyi: rozwarstwienie lewej tętnicy szyjnej wewnętrznej",
    "src": "obrazowanie",
    "za": [
     "rozwarstwienie_szyjnej"
    ],
    "pr": [
     "migrena"
    ]
   },
   "rtg": {
    "t": "RTG klatki: szczyty płuc czyste",
    "src": "obrazowanie",
    "pr": [
     "guz_pancoasta"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Dorota Sawicka",
    "rola": "pacjentka, 38 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Mam migrenę od liceum, panie doktorze. Proszę mi dać zastrzyk i pojadę do domu. Jutro mam trzy panny młode od siódmej.",
      "op": [
       {
        "t": "Czy ten ból jest taki jak zawsze?",
        "do": "taki"
       },
       {
        "t": "Jak się zaczął i czy ma przerwy?",
        "do": "przerwy"
       },
       {
        "t": "Czy działo się coś z oczami?",
        "do": "oczy"
       },
       {
        "t": "Robiła pani coś z karkiem?",
        "do": "karkiem"
       }
      ]
     },
     "taki": {
      "t": "Nie… Zwykle mnie mdli i muszę spać. A tu ani mdłości, ani sen nie pomaga. I ciągnie od szyi, o tędy, pod szczęką.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "inny"
     },
     "przerwy": {
      "t": "Bez przerwy. Zaczęło się w środę, przez parę godzin rosło i tak stoi. Oko mi nie łzawi, nos czysty.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "ciagly"
     },
     "oczy": {
      "t": "Klientka mi powiedziała, że mam jedno oko mniejsze. Myślałam, że ze zmęczenia.",
      "op": [
       {
        "t": "Widziała pani przez cały czas dobrze?",
        "do": "ciemno"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "ciemno": {
      "t": "Wczoraj przy suszarce lewe oko zgasło. Jak zasłona. Parę minut i wróciło. Nie mówiłam mężowi, bo by mnie tu przywiózł wczoraj.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "oko"
     },
     "karkiem": {
      "t": "Nic takiego. (zerka na męża) Byłam się rozluźnić. Fryzjerki mają kark z betonu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "horner": {
      "t": "Czyli klientka miała rację. Cały dzień stoję przed lustrem i widzę wszystkich, tylko nie siebie."
     },
     "nastawil": {
      "t": "Igor to dobry chłopak. Chciał pomóc. Chrupnęło, zakręciło mi się w głowie i śmialiśmy się z tego."
     },
     "angio": {
      "t": "W tętnicy? Od masażu? A ja jutro miałam czesać panny młode."
     }
    },
    "domysl": "Że to migrena. Zawsze to jest migrena."
   },
   "maz": {
    "n": "Adam Sawicki",
    "rola": "mąż, 41 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Ona zawsze mówi, że to nic. Tym razem przywiozłem ją prawie siłą. Trzymała się za szyję całą drogę.",
      "op": [
       {
        "t": "Co robiła w dniu, kiedy zaczęło boleć, i dzień wcześniej?",
        "do": "dzien"
       },
       {
        "t": "Czy skarżyła się na coś jeszcze?",
        "do": "jeszcze"
       },
       {
        "t": "Jakie leki przyjmuje żona?",
        "do": "leki"
       }
      ]
     },
     "dzien": {
      "t": "We wtorek była na masażu karku. Dostała karnet na urodziny. Ode mnie. W środę rano już ją bolało.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "masaz"
     },
     "jeszcze": {
      "t": "W nocy mnie budzi i pyta, czy słyszę. Szumi jej w lewym uchu, w rytm serca. Ja nic nie słyszę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "szum"
     },
     "leki": {
      "t": "Te na migrenę, jak boli. I tabletki antykoncepcyjne, od dawna.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "hormony"
     }
    },
    "przedstaw": {
     "oko": {
      "t": "Straciła wzrok w jednym oku i nic mi nie powiedziała? Dorota!"
     },
     "angio": {
      "t": "To ja jej kupiłem ten karnet. Panie doktorze, to ja go kupiłem."
     }
    },
    "domysl": "Że się przepracowała. Stoi dziesięć godzin z rękami w górze."
   },
   "masazysta": {
    "n": "Igor Kos",
    "rola": "masażysta, 33 lata (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Pani Dorota? Tak, była we wtorek. Zwykły masaż relaksacyjny. Wyszła zadowolona.",
      "op": [
       {
        "t": "Czy ruszał pan jej głową?",
        "do": "glowa"
       },
       {
        "t": "Jak się czuła zaraz po?",
        "do": "po"
       }
      ]
     },
     "glowa": {
      "t": "Lekko. To znaczy normalnie. Wszystko było normalnie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "po": {
      "t": "Dobrze. Może trochę blada. Dałem jej wody.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "horner": {
      "t": "Oko? Od karku? (długo milczy) Skręciłem jej głowę. Tak mocniej, na raz, widziałem to w internecie. Chrupnęło i zrobiła się biała jak ściana. Nie jestem fizjoterapeutą, skończyłem kurs weekendowy.",
      "daje": "nastawil"
     },
     "masaz": {
      "t": "Dobrze, powiem. Nastawiłem jej kark. Jednym ruchem. Chrupnęło, zbladła, usiadła. Myślałem, że tak ma być.",
      "daje": "nastawil"
     },
     "angio": {
      "t": "Boże. Czy ona będzie żyła? Ja już nikogo nie dotknę."
     }
    },
    "domysl": "Napięcie mięśni. U fryzjerek to klasyka."
   }
  },
  "dni": {
   "2": {
    "t": "Niedziela. Dorota nie spała. Mąż mówi, że rano przez chwilę szukała słowa „grzebień”.",
    "daje": [
     "szum"
    ]
   }
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Bez krwawienia i bez świeżego zawału. Szyi na tym badaniu nie widać.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "angio": {
    "n": "Angio-TK tętnic szyi i głowy",
    "h": 1,
    "t": "Krew weszła w ścianę lewej tętnicy szyjnej wewnętrznej i zwęziła jej światło: rozwarstwienie.",
    "daje": "angio",
    "obraz": {
     "typ": "skan",
     "img": "scan_angio_szyja",
     "w": [
      86,
      50,
      14
     ],
     "tk": 1
    }
   },
   "krople": {
    "n": "Krople z apraklonidyną",
    "h": 1,
    "t": "Lewa źrenica się rozszerzyła, prawa prawie się nie zmieniła. To potwierdza zespół Hornera, ale nie mówi, skąd się wziął.",
    "daje": "krople",
    "wym": [
     "horner"
    ]
   },
   "rtg": {
    "n": "RTG klatki piersiowej",
    "h": 1,
    "t": "Szczyty płuc bez zmian.",
    "daje": "rtg"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 2,
    "t": "Płyn prawidłowy. Badanie niczego nie wniosło, a czas minął.",
    "szkoda": 1,
    "wym": [
     "tk"
    ],
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   },
   "masaz": {
    "n": "Rozluźnienie karku przez fizjoterapeutę",
    "h": 1,
    "t": "Fizjoterapeuta pyta, czy na pewno wolno ruszać tą szyją.",
    "szkoda": 2,
    "ryz": {
     "id": "manipulacja",
     "fx": "nogi",
     "t": "Przy skręcie głowy Dorota milknie w pół zdania, a prawa ręka zsuwa się z kozetki. Uraz szyi jest jedną z przyczyn rozwarstwienia, a tu tętnica była już uszkodzona."
    }
   }
  },
  "leczenie": [
   {
    "id": "przeciw",
    "t": "Leczenie przeciwpłytkowe albo przeciwkrzepliwe, wybór z zespołem udarowym",
    "ok": 1,
    "wyj": "Żadne z nich nie ma udowodnionej przewagi. Cel jest jeden: żeby z uszkodzonej ściany nic nie popłynęło do mózgu."
   },
   {
    "id": "udarowy",
    "t": "Oddział udarowy i częsta ocena neurologiczna",
    "ok": 1,
    "wyj": "Ból często wyprzedza udar. Te dni trzeba spędzić tam, gdzie ktoś zauważy pierwszą minutę."
   },
   {
    "id": "szyjazakaz",
    "t": "Żadnych manipulacji szyi, kontrola naczyń",
    "ok": 1,
    "wyj": "Zapisz to w wypisie dużymi literami."
   },
   {
    "id": "stent",
    "t": "Od razu stent w tętnicy szyjnej",
    "ok": 0,
    "wyj": "Stent rozważa się u wybranych chorych, u których niedokrwienie utrzymuje się mimo leczenia."
   },
   {
    "id": "dom",
    "t": "Silniejszy lek na migrenę i wypis do domu",
    "ok": -1,
    "wyj": "Bolesny zespół Hornera zawsze wymaga diagnostyki.",
    "smierc": "Dorota wróciła do domu z receptą. W niedzielę rano mąż znalazł ją na podłodze łazienki. Lewa półkula nie dostała krwi od wielu godzin."
   },
   {
    "id": "tromboliza",
    "t": "Tromboliza, zanim dojdzie do udaru",
    "ok": -1,
    "wyj": "Leczenie trombolityczne stosuje się w ostrym udarze z objawami, a nie na zapas. Grozi krwotokiem do mózgu."
   }
  ],
  "wymaga": [
   "horner",
   "angio"
  ],
  "bed": {
   "oczy": {
    "horner": "L"
   },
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
  },
  "exam": {
   "glos:glowa": "Mówi płynnie, wie, gdzie jest. Lewą dłoń cały czas trzyma na szyi, pod kątem żuchwy.",
   "reka:szyja": "Dotyk lewej strony szyi boli. Nie uciskasz i nie skręcasz głowy.",
   "reka:glowa": {
    "t": "Broda dotyka mostka, kark miękki. Boli z boku, nie z tyłu.",
    "daje": "kark"
   },
   "reka:dlonP": {
    "t": "Uścisk mocny i równy, barki i ramiona nie bolą.",
    "daje": "reka"
   },
   "reka:dlonL": {
    "t": "Uścisk mocny i równy, barki i ramiona nie bolą.",
    "daje": "reka"
   },
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": "Serce miarowe, płuca czyste."
  },
  "bedmap": {
   "Źrenice": {
    "Hornera": "horner"
   },
   "Objawy oponowe": {
    "bez sztywn": "kark"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "migrena",
    "t": "Dwadzieścia lat migreny w papierach. Częste rzeczy zdarzają się często.",
    "spr": "Zapytaj, czy ten ból jest taki jak zawsze.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "krwotok_podpajeczynowkowy",
    "t": "Nowy, silny ból głowy. Krwotok wykluczamy pierwszy, potem się rozmawia.",
    "spr": "TK głowy, sztywność karku i pytanie, jak szybko narastał ból.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "klasterowy_bol_glowy",
    "t": "Ból po jednej stronie i oko po tej samej. Klaster też tak potrafi.",
    "spr": "Zapytaj o napady, przerwy i łzawienie.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "rozwarstwienie_szyjnej",
    "t": "Jeśli źrenice nie są równe, to nie jest już migrena. W ścianie tętnicy szyjnej biegną włókna do oka.",
    "spr": "Obejrzyj źrenice w półmroku i zleć angio-TK szyi.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "guz_pancoasta",
    "t": "Zespół Hornera daje też guz szczytu płuca.",
    "spr": "RTG klatki. Zapytaj o ból barku i ręki.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "neuroborelioza",
    "t": "Ból szyi i nerwy czaszkowe. Kleszcza mogła nie zauważyć.",
    "spr": "Zbadaj kark i zapytaj o inne objawy.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "nerwy"
   ],
   "co": [
    "naczyniowe"
   ],
   "pilne": [
    "natychmiast",
    "dzis"
   ],
   "wsk": {
    "gdzie": "Źrenica i powieka bez niedowładu. Mózg jeszcze działa, zawodzi cienki nerw po drodze do oka.",
    "co": "Ten nerw biegnie w ścianie tętnicy. Szum w rytm serca podpowiada resztę.",
    "pilne": "Ból wyprzedza udar o godziny albo dni. Nie wiesz, które to godziny."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "horner"
    ],
    "t": "W dyżurce miga jedna z dwóch lampek nad lustrem. Elektryk mówi, że żarówka jest dobra, tylko kabel przetarł się w ścianie, za rurą.",
    "m": "Oko jest zdrowe. Powieka jest zdrowa. Przetarł się kabel. Którędy idzie kabel do źrenicy i wzdłuż jakiej rury?"
   },
   {
    "wym": [
     "masaz",
     "inny"
    ],
    "t": "Kruk odkręca termos jednym szarpnięciem. Coś chrupie, a kawa cieknie między ściankami, choć z zewnątrz termos jest cały.",
    "m": "Z zewnątrz nic nie widać, a w środku ściana się rozeszła. Co jej szarpnięto dzień przed bólem?"
   }
  ],
  "zrodla": [
   {
    "tytul": "Aneurysms and dissection of arteries (C. Tidy)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2023-05-10",
    "url": "https://patient.info/doctor/general-surgery/aneurysms-and-dissection-of-arteries",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Horner's syndrome (T. Hazell)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2026-03-31",
    "url": "https://patient.info/doctor/history-examination/horners-syndrome",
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
  "niesmiertelny": false,
  "nagly": {
   "n": "udar niedokrwienny",
   "po": 3,
   "fx": "nogi",
   "mon": {
    "hr": 96,
    "spo2": 96
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
   "t": "Dorota urywa w pół słowa. Prawy kącik ust opada, prawa ręka leży na kocu jak cudza. Mąż patrzy na ciebie.",
   "op": [
    {
     "t": "Zapisać godzinę, wezwać zespół udarowy, zbadać cukier i od razu na TK z angio",
     "ok": 1,
     "wyj": "Osiem minut później Dorota jest na stole tomografu. Zespół zna godzinę początku co do minuty, a od niej zależy całe leczenie."
    },
    {
     "t": "Podać aspirynę, a potem zrobić TK",
     "ok": -1,
     "wyj": "Bez TK nie wiesz, czy to nie krwotok. A po aspirynie rozmowa o trombolizie robi się trudniejsza."
    },
    {
     "t": "Poczekać kwadrans, poprzednio samo minęło",
     "ok": -1,
     "wyj": "Kwadrans mija. Ręka nie wraca."
    },
    {
     "t": "Posadzić ją i podać coś słodkiego",
     "ok": 0,
     "wyj": "Cukier trzeba zmierzyć, a nie zgadywać. Do ust teraz nic."
    }
   ],
   "dalej": "Dorota próbuje coś powiedzieć. Wychodzi jedna sylaba, ciągle ta sama.",
   "dobrze": "Po leczeniu wraca mowa, potem palce. Teraz trzeba leczyć tętnicę.",
   "zle": "Zawał objął prawie całą lewą półkulę.",
   "skutek": "trwale"
  },
  "zwloka": {
   "od": 2,
   "t": "Lewe oko gaśnie coraz częściej, a Dorota myli słowa.",
   "smierc": "Skrzeplina z uszkodzonej ściany zamknęła tętnicę. Obrzęku mózgu nie udało się opanować."
  },
  "epilog": {
   "dobry": "Dorota spędza tydzień na oddziale udarowym i ani razu nie traci słowa. Po kilku miesiącach kontrola naczyń wypada dobrze. Powieka zostaje odrobinę niżej. Dorota mówi, że to jej asymetryczna grzywka.",
   "zly": "Udar zabrał Dorocie sprawną prawą rękę. Uczy się strzyc lewą. Mąż siada na fotelu pierwszy.",
   "smierc": "Karnet na masaż leży w szufladzie. Zostało w nim dziewięć zabiegów."
  },
  "sceny": {
   "dobry": {
    "img": "epi_szy",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Pół roku później. Salon fryzjerski, sobota rano."
     ],
     [
      "pacjentka",
      "Proszę nie ruszać głową, panie docencie. Ja panu nic nie nastawiam, tylko przycinam."
     ],
     [
      "kruk",
      "Doceniam. Znam panią od tej strony, od której boli."
     ],
     [
      "maz",
      "Oddałem karnet. Kupiłem jej za to krzesło na kółkach."
     ],
     [
      "pacjentka",
      "Klientka znowu patrzy mi w oko. Mówię jej, że to pamiątka."
     ],
     [
      "kruk",
      "Niech pani jej podziękuje. Zauważyła to przed dwoma lekarzami."
     ],
     [
      "pacjentka",
      "A grzywkę zostawiamy?"
     ],
     [
      "kruk",
      "Grzywkę zostawiamy. Rezydenci muszą się czegoś bać."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Cztery miesiące później. Korytarz rehabilitacji."
     ],
     [
      "pacjentka",
      "Lewą… też… się da. Krzywo, ale się da."
     ],
     [
      "maz",
      "Strzyże mnie co tydzień. Nie mam już z czego."
     ],
     [
      "kruk",
      "Miała pani jedno oko mniejsze od środy. W papierach było napisane „migrena” i nikt nie podniósł wzroku znad papierów."
     ],
     [
      "maz",
      "A pan?"
     ],
     [
      "kruk",
      "Ja podniosłem za późno. Proszę przyjść w sobotę. Mnie też trzeba ostrzyc."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Telefon w gabinecie dzwoni drugi raz."
     ],
     [
      "nowicka",
      "To ja napisałam „migrena”. Na samej górze, drukowanymi."
     ],
     [
      "kruk",
      "Przepisała pani. To co innego. Tak się rodzą rozpoznania: ktoś kiedyś napisał, a reszta przepisuje."
     ],
     [
      "nowicka",
      "Kto dzwoni?"
     ],
     [
      "kruk",
      "Masażysta. Dzwoni co godzinę i pyta, czy ona się obudziła. Ja odbiorę."
     ]
    ]
   }
  }
 },
 "wer": {
  "id": "wer",
  "tytul": "Danie dnia",
  "sub": "kucharz zatacza się na przystanku, ale w wydechu ma same zera",
  "dz": "wernicke",
  "pilne": 1,
  "poziom": 2,
  "pacjent": {
   "n": "Robert Mazurek",
   "wiek": 45,
   "img": "er_mid_m"
  },
  "intro": "Piątek, noc. Roberta Mazurka (45 lat), kucharza, przywiozła straż miejska. Zataczał się na przystanku i nie umiał powiedzieć, dokąd jedzie. W karcie ktoś wpisał ołówkiem: „pijany, do wytrzeźwienia”.",
  "kruk": "Kruk nie pochyla się, żeby powąchać. Podnosi pasek od spodni pacjenta i liczy dziurki. Kruk: „Trzy nowe dziurki, zrobione nożem. Ten człowiek nie pije, proszę państwa. Ten człowiek znika.”",
  "dowody": {
   "chwieje": {
    "t": "Zatacza się, nie utrzymuje kierunku",
    "src": "objaw",
    "obj": "ataksja",
    "start": true,
    "za": [
     "wernicke",
     "upojenie_alkoholowe"
    ]
   },
   "splatany": {
    "t": "Nie wie, dokąd jechał i jaki jest dzień",
    "src": "objaw",
    "obj": "splatanie",
    "start": true,
    "za": [
     "wernicke"
    ],
    "pr": [
     "guillain_barre"
    ]
   },
   "pasek": {
    "t": "W pasku trzy nowe dziurki: szybko schudł",
    "src": "obserwacja Kruka",
    "start": true,
    "za": [
     "wernicke"
    ]
   },
   "alko": {
    "t": "Alkoholu w wydechu i we krwi nie wykryto",
    "src": "badanie krwi",
    "pr": [
     "upojenie_alkoholowe"
    ]
   },
   "cukier": {
    "t": "Cukier we krwi prawidłowy",
    "src": "badanie krwi",
    "pr": [
     "hipoglikemia"
    ]
   },
   "oczoplas": {
    "t": "Oczopląs przy patrzeniu w bok",
    "src": "badanie przy łóżku",
    "obj": "oczoplas",
    "za": [
     "wernicke"
    ],
    "pr": [
     "botulizm"
    ]
   },
   "galki": {
    "t": "Lewe oko nie odwodzi się na zewnątrz, chory widzi podwójnie",
    "src": "badanie przy łóżku",
    "obj": "porazenie_galek",
    "za": [
     "wernicke"
    ],
    "pr": [
     "upojenie_alkoholowe",
     "hipoglikemia"
    ]
   },
   "chod": {
    "t": "Chód powolny, na szerokiej podstawie",
    "src": "badanie przy łóżku",
    "obj": "ataksja",
    "za": [
     "wernicke"
    ]
   },
   "blizny": {
    "t": "Na brzuchu pięć małych, świeżych blizn",
    "src": "badanie przy łóżku",
    "za": [
     "wernicke"
    ]
   },
   "operacja": {
    "t": "Siedem tygodni temu miał operację zmniejszenia żołądka i ukrywał ją przed kolegami",
    "src": "rozmowa: żona",
    "za": [
     "wernicke"
    ]
   },
   "wymioty": {
    "t": "Od miesiąca wymiotuje prawie po każdym posiłku",
    "src": "rozmowa: żona",
    "obj": "objawy_zoladkowe",
    "za": [
     "wernicke"
    ]
   },
   "niepije": {
    "t": "Nie pije alkoholu od lat",
    "src": "rozmowa: żona",
    "pr": [
     "upojenie_alkoholowe",
     "odstawienie_alkoholu"
    ]
   },
   "witaminy": {
    "t": "Nie zgłosił się na kontrolę po operacji i nie bierze zaleconych witamin",
    "src": "rozmowa: chirurg",
    "za": [
     "wernicke"
    ]
   },
   "narasta": {
    "t": "Objawy narastały przez kilka dni, nie nagle",
    "src": "rozmowa: żona",
    "za": [
     "wernicke"
    ],
    "pr": [
     "udar_pnia"
    ]
   },
   "rys": {
    "t": "Spirala faluje, cyfry zegara ściśnięte, brak wskazówek",
    "src": "badanie przy łóżku",
    "obj": "splatanie"
   },
   "tk": {
    "t": "TK głowy: bez krwawienia",
    "src": "obrazowanie",
    "pr": [
     "krwotok_srodmozgowy"
    ]
   },
   "mr": {
    "t": "MR głowy: symetryczne zmiany w przyśrodkowej części wzgórz",
    "src": "obrazowanie",
    "za": [
     "wernicke"
    ],
    "pr": [
     "udar_pnia"
    ]
   },
   "probka": {
    "t": "Krew na tiaminę pobrana przed leczeniem, wynik za kilka dni",
    "src": "badanie krwi"
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Robert Mazurek",
    "rola": "pacjent, 45 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Stolik czwarty czeka. Kto wziął moje noże? Proszę pana, tu nie wolno wchodzić, tu jest kuchnia.",
      "op": [
       {
        "t": "Panie Robercie, gdzie pan jest?",
        "do": "gdzie"
       },
       {
        "t": "Co pan dziś jadł?",
        "do": "jadl"
       },
       {
        "t": "Czy coś pana boli albo przeszkadza?",
        "do": "widzi"
       }
      ]
     },
     "gdzie": {
      "t": "Na zmianie. Jest wtorek, danie dnia. Nie. Przystanek. Ja jechałem na przystanek.",
      "op": [
       {
        "t": "Dobrze. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     },
     "jadl": {
      "t": "Próbowałem sosu. Kucharz zawsze próbuje. Potem… potem idę na zaplecze. Nikomu nie mówić.",
      "op": [
       {
        "t": "Dobrze. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     },
     "widzi": {
      "t": "Pan jest dwa razy. Jak zamknę jedno oko, to pan jest raz. Tak jest lepiej.",
      "op": [
       {
        "t": "Dobrze. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "blizny": {
      "t": "To? To od kuchni. Od kuchni człowiek ma różne blizny."
     },
     "pasek": {
      "t": "Schudłem. Wreszcie schudłem. Wszyscy mówią, że świetnie wyglądam."
     }
    },
    "domysl": "Trzeba dosolić. Zawsze trzeba dosolić."
   },
   "zona": {
    "n": "Izabela Mazurek",
    "rola": "żona, 43 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Pijany? Kto to napisał? Proszę to skreślić. Teraz, przy mnie.",
      "op": [
       {
        "t": "Czy mąż pije alkohol?",
        "do": "pije"
       },
       {
        "t": "Od kiedy jest taki chwiejny?",
        "do": "kiedy"
       },
       {
        "t": "Czy chorował ostatnio albo miał operację?",
        "do": "operacja"
       },
       {
        "t": "Jak je w ostatnich tygodniach?",
        "do": "je"
       }
      ]
     },
     "pije": {
      "t": "Jego ojciec pił. Robert od dwudziestu lat nie wziął do ust nawet wina do sosu. Każe próbować innym.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "niepije"
     },
     "kiedy": {
      "t": "Od wtorku. Najpierw mówił, że mu się dwoi, potem zaczął się obijać o futryny. Z dnia na dzień gorzej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "narasta"
     },
     "operacja": {
      "t": "Nie. To znaczy… był w sanatorium. Dwa tygodnie. Proszę o to nie pytać, obiecałam mu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "je": {
      "t": "Mało. Schudł, wszyscy go chwalą. (ciszej) Ale ja słyszę, co się dzieje w łazience po każdym obiedzie. Od miesiąca.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wymioty"
     }
    },
    "przedstaw": {
     "blizny": {
      "t": "No dobrze. Nie było sanatorium. Miał operację żołądka, siedem tygodni temu, prywatnie. Wstydził się. Kucharz, który nie może jeść. Kazał mi przysiąc, że nikomu nie powiem.",
      "daje": "operacja"
     },
     "pasek": {
      "t": "On był z tych dziurek taki dumny. Miał operację, panie doktorze. Zmniejszenie żołądka. Nie mówcie w restauracji.",
      "daje": "operacja"
     },
     "alko": {
      "t": "Zero. Oprawię to sobie i zaniosę na komendę."
     }
    },
    "domysl": "Na pewno nie wódka. Wszystko, tylko nie wódka."
   },
   "chirurg": {
    "n": "dr Lena Orłowska",
    "rola": "chirurg bariatryczny (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Orłowska, słucham. Mazurek? Tak, pamiętam. Zabieg bez powikłań. Dlaczego pan dzwoni w nocy?",
      "op": [
       {
        "t": "Czy był na kontroli?",
        "do": "kontrola"
       },
       {
        "t": "Czego się pani boi po takiej operacji, gdy chory wymiotuje?",
        "do": "boi"
       }
      ]
     },
     "kontrola": {
      "t": "Nie przyszedł. Dzwoniliśmy dwa razy, mówił, że świetnie się czuje i nie ma czasu. Witaminy miał brać codziennie. Rozumiem, że nie bierze.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "witaminy"
     },
     "boi": {
      "t": "Zwężenia zespolenia. I niedoborów. Przy długich wymiotach tiamina kończy się pierwsza, a mózg bez niej nie umie spalać cukru.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "wymioty": {
      "t": "Od miesiąca? I nikt do mnie nie zadzwonił? Podajcie mu tiaminę, zanim odłożę słuchawkę. Nie po badaniach. Teraz."
     },
     "galki": {
      "t": "Oczy, chód i splątanie po operacji żołądka. Doktorze, pan już wie. Niech pan nie czeka na mnie."
     },
     "operacja": {
      "t": "Tak, to moja operacja. Na kontrolę nie przyszedł, a witaminy, jak widać, zostały w szufladzie.",
      "daje": "witaminy"
     }
    },
    "domysl": "Bez zbadania chorego nie zgaduję. Ale proszę zapytać, czy wymiotuje."
   }
  },
  "dni": {
   "2": {
    "t": "Sobota. Robert śpi coraz głębiej i trudniej go dobudzić. Żona pyta, na co czekamy.",
    "daje": [
     "narasta"
    ]
   }
  },
  "zlecenia": {
   "alko": {
    "n": "Alkohol we krwi i badania toksykologiczne",
    "h": 1,
    "t": "Alkoholu i innych substancji nie wykryto.",
    "daje": "alko"
   },
   "cukier": {
    "n": "Cukier we krwi z palca",
    "h": 1,
    "t": "Prawidłowy.",
    "daje": "cukier"
   },
   "probka": {
    "n": "Tiamina w pełnej krwi",
    "h": 1,
    "t": "Próbka pobrana. Wynik będzie za kilka dni i nie wolno na niego czekać z leczeniem.",
    "daje": "probka"
   },
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Bez krwawienia. Prawidłowe TK nie wyklucza choroby.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "mr": {
    "n": "MR głowy",
    "h": 3,
    "t": "Symetryczne zmiany w przyśrodkowej części wzgórz, przy trzeciej komorze. Pasuje, ale rozpoznanie i tak jest kliniczne.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_wernicke",
     "w": [
      64,
      66,
      13
     ]
    }
   },
   "glukoza": {
    "n": "Całonocna kroplówka z glukozą na wzmocnienie",
    "h": 2,
    "t": "Pielęgniarka pyta, czy najpierw nie podać tiaminy.",
    "szkoda": 2,
    "ryz": {
     "id": "glukoza_przed",
     "fx": "zapasc",
     "t": "Rano Robert już nie odpowiada na pytania. Długi wlew glukozy zużył resztkę tiaminy, której i tak prawie nie miał."
    }
   }
  },
  "leczenie": [
   {
    "id": "tiamina",
    "t": "Tiamina dożylnie natychmiast, bez czekania na wyniki",
    "ok": 1,
    "wyj": "Objawy oczne zwykle zaczynają ustępować w ciągu doby. To jednocześnie leczenie i najlepszy test."
   },
   {
    "id": "magnez",
    "t": "Pozostałe witaminy z grupy B, magnez, nawodnienie i elektrolity",
    "ok": 1,
    "wyj": "Bez magnezu tiamina nie działa jak trzeba."
   },
   {
    "id": "chirurgia",
    "t": "Kontrola u chirurga i tiamina także po wypisie",
    "ok": 1,
    "wyj": "Trzeba znaleźć przyczynę wymiotów. Po operacji żołądka tiaminę podaje się jeszcze przez pół roku."
   },
   {
    "id": "glukoza1",
    "t": "Najpierw glukoza dożylnie, tiamina jutro",
    "ok": -1,
    "wyj": "U niedożywionego tiamina idzie przed glukozą. Przedłużony wlew glukozy może wywołać albo pogorszyć chorobę."
   },
   {
    "id": "czekac",
    "t": "Zaczekać na wynik tiaminy i opis rezonansu",
    "ok": -1,
    "wyj": "Nie ma badania, które rozstrzyga. Rozpoznanie jest kliniczne, a czas kosztuje pamięć.",
    "smierc": "Wynik przyszedł w środę. Tiamina była niska, tak jak wszyscy podejrzewali. Robert nie obudził się od poniedziałku."
   },
   {
    "id": "izba",
    "t": "Wypisać do izby wytrzeźwień",
    "ok": -1,
    "wyj": "W wydechu zero, a oko się nie odwodzi. To nie jest pijany człowiek.",
    "smierc": "W izbie wytrzeźwień pozwolono mu się wyspać. Nikt nie próbował go obudzić aż do południa."
   }
  ],
  "wymaga": [
   "galki",
   "wymioty"
  ],
  "bed": {
   "oczy": {
    "oczoplas": "poziomy",
    "porazenie": {
     "oko": "L",
     "kier": "bok"
    }
   },
   "mozdzek": {
    "chod": "ataktyczny"
   },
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
  },
  "exam": {
   "glos:glowa": {
    "t": "Myśli, że jest w kuchni. Dnia nie zna, po chwili pyta o to samo. Oddech bez zapachu alkoholu.",
    "daje": "splatany"
   },
   "reka:brzuch": {
    "t": "Brzuch miękki. Pięć małych, różowych blizn, jeszcze świeżych. Skóra wisi, jakby była uszyta na kogoś większego.",
    "daje": "blizny"
   },
   "reka:dlonP": "Siła prawidłowa, ręka lekko drży.",
   "reka:dlonL": "Siła prawidłowa, ręka lekko drży.",
   "mlotek:kolanoP": "Odruchy kolanowe osłabione, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe osłabione, symetryczne.",
   "steto:klatka": "Serce miarowe, przyspieszone. Płuca czyste."
  },
  "bedmap": {
   "Ruchy gałek": {
    "oczopląs poziomy": "oczoplas",
    "nie odwodzi": "galki"
   },
   "Chód": {
    "szerokiej podstawie": "chod",
    "ataktyczny": "chod"
   },
   "Spirala i zegar": "rys"
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "hipoglikemia",
    "t": "Splątany i chwiejny. Cukier z palca, zanim zdejmę kurtkę.",
    "spr": "Cukier we krwi.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "upojenie_alkoholowe",
    "t": "Straż miejska widziała, jak się zatacza. Dajmy mu się wyspać.",
    "spr": "Alkohol we krwi. I spójrz mu w oczy, zanim go odeślesz.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "guillain_barre",
    "t": "Podwójne widzenie i chwiejny chód. Odmiana zespołu Guillaina-Barrégo tak się zaczyna.",
    "spr": "Sprawdź, czy przytomność jest naprawdę prawidłowa.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "wernicke",
    "t": "Splątanie, oczy i chód. Zapytałabym, co je i czy to w nim zostaje.",
    "spr": "Zbadaj ruchy gałek ocznych i zapytaj o wymioty.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "udar_pnia",
    "t": "Oczy i chód to także pień mózgu.",
    "spr": "Zapytaj, czy przyszło nagle.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "botulizm",
    "t": "Kucharz, który próbuje wszystkiego. Konserwy też.",
    "spr": "Oczopląs i splątanie do tego nie pasują. Sprawdź.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg",
    "pien"
   ],
   "co": [
    "toksyna"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Oczopląs, porażone oko i splątanie: okolica trzeciej komory i pień.",
    "co": "Nie zakażenie i nie zator. Komórkom czegoś brakuje do spalania cukru.",
    "pilne": "Lek jest w każdej apteczce oddziału, a każda godzina kosztuje pamięć."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "blizny"
    ],
    "t": "Kruk wkłada monetę do automatu z batonikami. Baton się zawiesza za szybą: widać go, ale nie spada.",
    "m": "On je. Tylko że nic nie dochodzi. Człowiek może głodować przy pełnym talerzu, jeśli zmieniono mu drogę."
   },
   {
    "wym": [
     "galki",
     "chwieje"
    ],
    "t": "Salowa podgrzewa zupę na kuchence w dyżurce. Gaz odkręcony na pełno, płomień i tak gaśnie.",
    "m": "Paliwo jest, a ogień gaśnie. Dołożenie paliwa nic nie da. Czego brakuje w palniku?"
   }
  ],
  "zrodla": [
   {
    "tytul": "Wernicke Encephalopathy (M. Khan, A. Semaan)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/wernicke-encephalopathy",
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
  "niesmiertelny": false,
  "nagly": {
   "n": "omdlenie przy wstawaniu",
   "po": 3,
   "fx": "zapasc",
   "mon": {
    "hr": 64,
    "spo2": 95
   },
   "zrodlo": "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope",
   "t": "Robert wstaje „do stolika czwartego”, robi dwa kroki, blednie i osuwa się po ścianie. Skóra chłodna, ciśnienie ledwo oznaczalne.",
   "op": [
    {
     "t": "Położyć płasko, unieść nogi, sprawdzić tętno i cukier, podłączyć płyny",
     "ok": 1,
     "wyj": "Po chwili otwiera oczy i pyta, kto pilnuje sosu. Ciśnienie wraca."
    },
    {
     "t": "Posadzić na krześle i podać wodę",
     "ok": -1,
     "wyj": "Na siedząco mózg dalej nie dostaje krwi. Głowa opada mu na pierś."
    },
    {
     "t": "Podnieść go we dwóch i odprowadzić do łóżka",
     "ok": -1,
     "wyj": "Po trzecim kroku w pionie pojawiają się drgawki."
    },
    {
     "t": "Poklepać po twarzy i wołać po imieniu",
     "ok": 0,
     "wyj": "Słyszy, ale nie ma siły odpowiedzieć."
    }
   ],
   "dalej": "Leży skulony pod ścianą, usta białe.",
   "dobrze": "Leży i mówi. Od teraz wstaje tylko z kimś. Układ autonomiczny też jest chory.",
   "zle": "Upadł drugi raz, tym razem głową o próg."
  },
  "zwloka": {
   "od": 2,
   "t": "Robert przysypia w pół zdania, a ciała nie da się rozgrzać kocami.",
   "smierc": "Bez tiaminy osłupienie przeszło w śpiączkę."
  },
  "epilog": {
   "dobry": "Po dobie Robert odwodzi lewe oko. Po tygodniu idzie prosto, po miesiącu pamięta wszystkie stoliki. Chirurg poszerza zwężone zespolenie. W szufladzie z nożami leży teraz pudełko z witaminami.",
   "zly": "Robert chodzi i widzi dobrze. Przepisy sprzed lat zna na pamięć, ale nie pamięta, co ugotował rano. Żona zapisuje mu to na kartkach. To zespół Korsakowa.",
   "smierc": "W restauracji jeden stolik stoi pusty przez cały tydzień. Czwarty."
  },
  "sceny": {
   "dobry": {
    "img": "epi_wer",
    "fx": "lampa",
    "d": [
     [
      "tekst",
      "Trzy miesiące później. Kuchnia restauracji, po zamknięciu."
     ],
     [
      "pacjent",
      "Łyżeczka. Tyle teraz jem naraz. Ale czuję każdy smak osobno."
     ],
     [
      "zona",
      "Powiedział wszystkim o operacji. Kelner się przyznał, że miał taką samą."
     ],
     [
      "pacjent",
      "Danie dnia dla pana docenta. Mała porcja."
     ],
     [
      "kruk",
      "U nas w stołówce to duża."
     ],
     [
      "zona",
      "A ta karta, na której było napisane „pijany”?"
     ],
     [
      "kruk",
      "Wisi w dyżurce. Zieliński musi ją przeczytać na głos, zanim kogokolwiek odeśle."
     ],
     [
      "pacjent",
      "I co, brakuje czegoś?"
     ],
     [
      "kruk",
      "Nie. Pierwszy raz od dawna niczego nie brakuje."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Cztery miesiące później. Korytarz poradni."
     ],
     [
      "pacjent",
      "Dzień dobry. My się znamy?"
     ],
     [
      "kruk",
      "Trochę. Lubi pan dosolić."
     ],
     [
      "zona",
      "Pyta mnie o to co rano. Kto to był ten pan w fartuchu."
     ],
     [
      "kruk",
      "Oczy wróciły w dobę. Pamięć stała w kolejce za badaniami, na które nie trzeba było czekać."
     ],
     [
      "zona",
      "Mam mu coś zapisać na kartce?"
     ],
     [
      "kruk",
      "Że jest trzeźwy od dwudziestu lat. To niech pamięta."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na biurku karta z ołówkowym dopiskiem."
     ],
     [
      "zielinski",
      "Powiedziałem: dajmy mu się wyspać."
     ],
     [
      "kruk",
      "Słyszałem. Nie zaprotestowałem dość głośno."
     ],
     [
      "zielinski",
      "To była jedna ampułka. Mieliśmy ją w szufladzie."
     ],
     [
      "kruk",
      "Proszę wziąć gumkę i zetrzeć to słowo z karty. Potem pójdzie pan do żony i powie jej, że mąż był trzeźwy. Ona musi to usłyszeć od pana."
     ]
    ]
   }
  }
 }
};
