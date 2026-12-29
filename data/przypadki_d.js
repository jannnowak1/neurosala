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
  "kruk": "Kruk patrzy, jak pan Tomasz siada: bokiem, sztywno, jakby siedzenie było nie jego. Brat co pół godziny pyta o toaletę. Pan Tomasz ani razu. Kruk: „Zastrzyk w pośladek i do domu. Dobry plan, gdyby pan ten pośladek jeszcze czuł. Najpierw porozmawiajmy o tym, o czym nikt tu nie chce mówić głośno.”",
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
      "t": "Dzień dobry. Ja tylko po zastrzyk. Krzyż mnie boli od miesiąca, to nic nowego. Jutro mam zmianę, nie mogę tu siedzieć.",
      "op": [
       {
        "t": "Co się stało w piątek?",
        "do": "kiedy"
       },
       {
        "t": "Muszę zapytać: oddaje pan mocz normalnie?",
        "do": "mocz"
       },
       {
        "t": "Czuje pan nogi tak jak zawsze?",
        "do": "czucie"
       }
      ]
     },
     "kiedy": {
      "t": "Paletę podnosiłem. Coś strzeliło w krzyżu, aż mnie zgięło. Przedtem bolała jedna noga. Od piątku bolą obie.",
      "op": [
       {
        "t": "Czemu nie przyjechał pan od razu?",
        "do": "dom"
       },
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "paleta"
     },
     "mocz": {
      "t": "Tak. Normalnie. A co to ma do pleców?",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     },
     "czucie": {
      "t": "Trochę drętwe. Od siedzenia pewnie. W aucie długo siedziałem.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     },
     "dom": {
      "t": "Bo dwa razy już byłem na zwolnieniu. Kierownik powiedział, że trzeciego nie będzie. Mam dwójkę dzieci i kredyt.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "toaleta": {
      "t": "Brat panu powiedział. Od wczoraj wieczora nie mogę. Stoję nad tym sedesem dziesięć minut i nic nie leci. Nawet mnie nie ciśnie.",
      "daje": "mocz"
     },
     "papier": {
      "t": "Żona nie powinna… Dobrze. Nie czuję, jak się podcieram. Nie czuję, na czym siedzę. Ja mam czterdzieści cztery lata. Jak ja miałem to komuś powiedzieć?",
      "daje": "krocze"
     }
    },
    "domysl": "Mówiłem już, krzyż mnie boli. Niech pan po prostu da ten zastrzyk."
   },
   "brat": {
    "n": "Krzysztof Michalak",
    "rola": "brat",
    "start": "s",
    "w": {
     "s": {
      "t": "On myśli, że to na chwilę. Ja mu powiedziałem, że jedziemy po zastrzyk, bo inaczej by nie wsiadł.",
      "op": [
       {
        "t": "Co pana zaniepokoiło?",
        "do": "co"
       },
       {
        "t": "A jak chodzi?",
        "do": "chod"
       }
      ]
     },
     "co": {
      "t": "Spałem u nich. Całą noc słyszałem, jak chodzi do łazienki. Wchodził, cisza, nawet wody nie spuszczał, i wracał. Z dziesięć razy.",
      "op": [
       {
        "t": "Zapytał go pan o to?",
        "do": "pyt"
       },
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "toaleta"
     },
     "chod": {
      "t": "Źle. Wczoraj poleciał na schodach. Mówił, że stóp nie czuje, że ma jak z waty. Ja go podnosiłem, a on się śmiał. Ale był biały jak ściana.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "stopy"
     },
     "pyt": {
      "t": "Zapytałem. Powiedział, żebym się zajął sobą. On tak nigdy do mnie nie mówi.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {},
    "domysl": "Tego nie wiem. On mi nic nie mówi. Niech pan zadzwoni do Beaty, jej prędzej powie."
   },
   "zona": {
    "n": "Beata Michalak",
    "rola": "żona (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Krzysiek pisał, że go wiezie do szpitala. Ja jestem w Gdańsku, już się pakuję. Co z nim jest?",
      "op": [
       {
        "t": "Mówił pani coś, co panią zdziwiło?",
        "do": "dziw"
       }
      ]
     },
     "dziw": {
      "t": "W sobotę. Rozmawialiśmy przez telefon i on tak niby żartem, że papieru toaletowego nie czuje. Zaśmiał się i zmienił temat. A mnie się zrobiło zimno.",
      "op": [
       {
        "t": "Co mu pani powiedziała?",
        "do": "czemu"
       },
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "papier"
     },
     "czemu": {
      "t": "Żeby poszedł do lekarza w poniedziałek. W poniedziałek. Bo w niedzielę przecież nikt nie przyjmuje.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {},
    "domysl": "Nie wiem, nie było mnie przy tym. Proszę go pilnować, dobrze? On sam nie powie, że jest źle."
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
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Ten sam dzień, przed operacją. Sala gotowa, chory gotowy, chirurga nie ma."
      ],
      [
       "zielinski",
       "Nikt do mnie nie zadzwonił. Zobaczyłem nazwisko na planie sali i tyle."
      ],
      [
       "kruk",
       "Zaplanowaliśmy operację i nie powiadomiliśmy chirurga. Brawo."
      ],
      [
       "zielinski",
       "Dobra, już się myję. Zdążymy."
      ]
     ]
    },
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
    "m": "Dwie nogi i pęcherz siadły naraz. To nie są trzy choroby. To jedno miejsce, w którym coś uciska wszystkie te nerwy. Znajdźcie je."
   },
   {
    "wym": [
     "papier"
    ],
    "t": "Salowa siada na wysokim stołku z siodełkiem i narzeka, że po dyżurze go nie czuje.",
    "m": "Nikt nie zbadał czucia w kroczu, bo było niezręcznie. Na wózku będzie mu jeszcze bardziej niezręcznie. Igła do ręki, punkt po punkcie."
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
      "Wszystko działa, panie docencie. Pan wie, o czym mówię."
     ],
     [
      "kruk",
      "Wiem. I widzę, że już pan nie szepcze."
     ],
     [
      "pacjent",
      "Kierownik dał mi wózek widłowy. Palet już nie ruszam. Żona powiedziała, że jak podniosę, to ona mi sama krzyż złamie."
     ],
     [
      "kruk",
      "Rozsądna kobieta. Wcześniej niż wszyscy wiedziała, co się dzieje."
     ],
     [
      "pacjent",
      "Ja bym wtedy pojechał do domu. Z tym zastrzykiem. Gdyby pan nie zapytał."
     ],
     [
      "kruk",
      "Wiem. Dlatego pytam wszystkich. Niech pan podziękuje bratu."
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
      "Chodzę. Reszta… z resztą uczę się żyć."
     ],
     [
      "kruk",
      "Powinien był pan trafić na stół w niedzielę. Nie w poniedziałek. W niedzielę."
     ],
     [
      "pacjent",
      "Ale to przecież nie pan mnie odesłał."
     ],
     [
      "kruk",
      "Nie. Ale pracuję tam, gdzie pana odesłano."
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
  "kruk": "Kruk przygląda się pani Alicji. Lewy policzek umalowany, prawy nie; szal owinięty na twarzy, choć w gabinecie jest ciepło. Kruk: „Szminka tylko po lewej. W ciepłym gabinecie szal na twarzy. Pani się boi dotknąć własnego policzka. Dwa zęby pani wyrwano i nikt o to nie zapytał?”",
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
      "t": "Dzień dobry. Przepraszam, będę mówić mało. Każde słowo może to uruchomić.",
      "op": [
       {
        "t": "Ile trwa jeden taki ból?",
        "do": "ile"
       },
       {
        "t": "Od czego się zaczyna?",
        "do": "co"
       },
       {
        "t": "Co zrobił dentysta?",
        "do": "dent"
       },
       {
        "t": "Co pani na to bierze?",
        "do": "leki"
       }
      ]
     },
     "ile": {
      "t": "Kilka sekund. Najdłużej dwie minuty. To mija całkowicie, jakby nic nie było. I wtedy jest najgorzej, bo wiem, że zaraz wróci.",
      "op": [
       {
        "t": "Jaki to ból?",
        "do": "jak"
       },
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "sekundy"
     },
     "co": {
      "t": "Od szczoteczki. Od łyżki. Od wiatru, kiedy ktoś otworzy okno. Wnuczka pocałowała mnie w policzek i krzyknęłam na nią. Ma pięć lat. Teraz się mnie boi.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "wyzwalacze"
     },
     "dent": {
      "t": "Usunął dwa zęby. Sama go o to prosiłam. Po pierwszym bolało tak samo. Więc poprosiłam o drugi.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "zeby"
     },
     "leki": {
      "t": "Paracetamol. Potem tramadol. Równie dobrze mogłabym pić wodę. Nic więcej.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "przeciwbolowe"
     },
     "jak": {
      "t": "Uczyłam fizyki trzydzieści pięć lat. Dzieci pytały, jak to jest, kiedy kopnie prąd. Teraz umiałabym im powiedzieć.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "tabletki": {
      "t": "Marta grzebała mi w szufladzie. To od neurologa, sprzed roku. Pomagały. Ale chodziłam po nich jak pijana i spadłam ze schodów. Złamałam nadgarstek. Odstawiłam i nikomu nie powiedziałam.",
      "daje": "karba"
     }
    },
    "domysl": "Nie teraz. Proszę chwilę poczekać."
   },
   "corka": {
    "n": "Marta Wróbel",
    "rola": "córka",
    "start": "s",
    "w": {
     "s": {
      "t": "Proszę mówić do niej cicho i nie z prawej strony. Ona od czwartku nic nie zjadła. Kładę jej łyżkę do ręki, a ona patrzy na nią, jakby to był nóż.",
      "op": [
       {
        "t": "Kiedy to się zaczęło?",
        "do": "od"
       },
       {
        "t": "Mam wrażenie, że mama nie mówi nam wszystkiego.",
        "do": "ukr"
       }
      ]
     },
     "od": {
      "t": "Trzy lata temu. Kilka tygodni piekła i nagle przeszło, na długie miesiące. Myśleliśmy, że to był ząb i że już po wszystkim.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "remisje"
     },
     "ukr": {
      "t": "Znalazłam u niej w szufladzie tabletki od neurologa. Prawie pełne opakowanie. Zapytałam, to zamknęła szufladę i wyszła. Mama nigdy tak nie robi.",
      "op": [
       {
        "t": "Czego ona się boi?",
        "do": "boi"
       },
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "tabletki"
     },
     "boi": {
      "t": "Że uznam, że już sobie sama nie radzi. Tata umarł, ona została w tym domu ze schodami. Ja ciągle mówię, żeby się do nas przeprowadziła.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "karba": {
      "t": "Ze schodów? Powiedziała, że poślizgnęła się na lodzie. Woziłam ją na zdjęcie gipsu i nic mi nie powiedziała."
     }
    },
    "domysl": "Nie wiem. Naprawdę nie wiem. Niech jej ktoś pomoże zjeść chociaż trochę."
   },
   "dentysta": {
    "n": "Piotr Grabowski",
    "rola": "dentysta (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Pani Wróbel, tak. Uczyła moją córkę. Co się z nią dzieje?",
      "op": [
       {
        "t": "Dlaczego usunął pan te zęby?",
        "do": "czemu"
       }
      ]
     },
     "czemu": {
      "t": "Zdjęcia były czyste. Zęby zdrowe, mówiłem jej to. A ona siedziała w fotelu i płakała, żebym wyrwał. No i wyrwałem.",
      "op": [
       {
        "t": "A drugi?",
        "do": "drugi"
       },
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "zeby_zdrowe"
     },
     "drugi": {
      "t": "Drugi też. Wiem, jak to brzmi. Nie śpię przez to, jeśli pana to interesuje.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {},
    "domysl": "Tego nie wiem. Ja jestem od zębów. A zęby miała zdrowe."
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
    "pom": true,
    "brak": {
     "img": "er_old_f",
     "d": [
      [
       "tekst",
       "Dzień przed zabiegiem. Pani Alicja jest blada i kręci jej się w głowie."
      ],
      [
       "nowicka",
       "Ona od czterech dni prawie nie je i nie pije. A w zleceniach nie ma o tym ani słowa."
      ],
      [
       "kruk",
       "Zajęliśmy się nerwem i zapomnieliśmy o pacjentce. Kroplówka. Teraz."
      ]
     ]
    },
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
    "maly": true,
    "skutek": {
     "img": "er_old_f",
     "d": [
      [
       "tekst",
       "Drugi dzień."
      ],
      [
       "corka",
       "Mama śpi na siedząco i gada od rzeczy. A boli ją tak samo."
      ],
      [
       "kruk",
       "Bo opioid na taki ból nie działa. Tylko ją otumanił. Odstawiamy i czekamy na operację."
      ]
     ]
    },
    "ok": -1,
    "wyj": "Zwykłe leki przeciwbólowe i opioidy w tej chorobie nie działają."
   },
   {
    "id": "zab",
    "t": "Usunąć kolejny ząb",
    "maly": true,
    "skutek": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Telefon z gabinetu dentystycznego."
      ],
      [
       "dentysta",
       "No usunąłem, szpital kazał, to usunąłem. Zdrowy był. Tak jak poprzednie."
      ],
      [
       "kruk",
       "Operację zleciliśmy dobrą. A zdrowy ząb straciła przez nas. Z naszym podpisem."
      ]
     ]
    },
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
    "m": "Dwa zdrowe zęby wyrwane, a ból został. Czyli to nie zęby. Krótki prąd, zawsze od tego samego dotyku. Tak boli podrażniony nerw. Co go drażni?"
   },
   {
    "wym": [
     "tabletki"
    ],
    "t": "Rezydentka chowa przed oddziałową otwartą paczkę ciastek do szuflady.",
    "m": "W szufladzie leżą tabletki, które jej pomagały, a ona się wstydzi przyznać, że przestała je brać. Pokażcie jej to opakowanie. I dajcie jej chwilę."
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
      "Zjadłam dziś zupę. Gorącą, normalną łyżką. Siedziałam nad talerzem i płakałam, a wcale nie bolało."
     ],
     [
      "kruk",
      "A wnuczka?"
     ],
     [
      "pacjentka",
      "Najpierw stała w drzwiach. Powiedziałam, że już można. Pocałowała mnie w prawy."
     ],
     [
      "kruk",
      "Tego na kontroli nie umiałbym sprawdzić lepiej."
     ],
     [
      "pacjentka",
      "Dentysta dzwonił, przepraszał. Nie wiedziałam, co powiedzieć. Przecież sama go prosiłam."
     ],
     [
      "kruk",
      "Pani bolało. On miał wiedzieć, że to nie ząb. Niech pani je tę zupę."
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
      "Mama schudła. Przez słomkę je, jak w ogóle coś zje."
     ],
     [
      "kruk",
      "I znowu była u dentysty."
     ],
     [
      "corka",
      "O trzeci ząb go prosiła. Odmówił."
     ],
     [
      "kruk",
      "Czyli on się czegoś nauczył. My jeszcze nie. Proszę wejść. Zaczniemy od początku, tym razem porządnie."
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
  "kruk": "Kruk nie patrzy na pacjentkę, tylko na jej męża. Ten co chwilę trze skronie i jest blady jak ściana. Kruk: „Żona ma grypę, mąż ma grypę, córkę też boli głowa. A nikt nie ma gorączki. Wszyscy patrzą na nią. Spójrzcie na niego, póki jeszcze stoi.”",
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
      "t": "Grypa, panie doktorze. Cały dom leży. Mnie też głowa pęka, ale ja to przechodzę. Żonie proszę coś dać, bo ona już głupoty gada.",
      "op": [
       {
        "t": "Od kiedy tak chorujecie?",
        "do": "od"
       },
       {
        "t": "Czym grzejecie w mieszkaniu?",
        "do": "piec"
       },
       {
        "t": "Macie w domu zwierzęta?",
        "do": "pies"
       },
       {
        "t": "Zmieniał pan coś w mieszkaniu przed zimą?",
        "do": "zmiany"
       }
      ]
     },
     "od": {
      "t": "Odkąd przyszły mrozy. Raz lepiej, raz gorzej. Gorączki nie było. Mierzyłem, bo mnie to dziwiło.",
      "op": [
       {
        "t": "A poza domem jak się pan czuje?",
        "do": "gdzie"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "piec": {
      "t": "Kaloryfery, z miasta. A woda z junkersa, w łazience. Stary jest, ale działa.",
      "op": [
       {
        "t": "Kto go ostatnio sprawdzał?",
        "do": "przeglad"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "przeglad": {
      "t": "Dawno. Kartki wieszają, a człowiek w robocie. Jak działa, to się nie rusza, tak mnie ojciec uczył.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "pies": {
      "t": "Psa. Kropkę. Też ostatnio leży i leży, w łazience, na dywaniku. Córka się martwi, a ja mówię, że stara już jest.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "pies"
     },
     "zmiany": {
      "t": "Okna uszczelniłem. Ciągnęło, żona marzła. Każdy tak robi.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "okno"
     },
     "gdzie": {
      "t": "Na zmianie mi przechodzi. Myślałem, że się po prostu rozruszam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kratka": {
      "t": "Zakleiłem ją. W listopadzie. Wiało z niej, a Teresa się w łazience trzęsła z zimna. Ja chciałem, żeby jej było ciepło. To przeze mnie?",
      "daje": "wyznanie"
     },
     "majster": {
      "t": "Ola panu powiedziała. No, w łazience też coś robiłem. Taśmą. Nic takiego.",
      "daje": null
     },
     "czujnik": {
      "t": "Ola kupiła. Za swoje. Obiecałem, że powieszę w sobotę. To było ze cztery soboty temu."
     },
     "terma": {
      "t": "Sześć lat? Niemożliwe. A może i sześć. Człowiek nie liczy."
     },
     "kominiarz": {
      "t": "Byłem na zmianie. Kartkę widziałem. Miałem zadzwonić."
     },
     "pulsoks": {
      "t": "No widzi pan. Dziewięćdziesiąt dziewięć. Czyli oddycha dobrze. Tak?"
     },
     "palniki": {
      "t": "Za ogrzewanie przyszła dopłata. Nie wyrabiamy. To zapalamy gaz, na godzinę, dwie. Pranie przy tym schnie."
     }
    },
    "domysl": "Nie wiem, naprawdę. Nie mogę się dziś skupić."
   },
   "corka": {
    "n": "Ola Malinowska",
    "rola": "córka, 16 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Zapytałam mamę, jaki dziś dzień, tak zwyczajnie. A ona się na mnie popatrzyła i zaczęła płakać, bo nie wiedziała.",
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
      "t": "Ja? Głowa mnie boli. Codziennie rano, i niedobrze mi. W szkole przechodzi. Tata mówi, że to stres.",
      "op": [
       {
        "t": "Rozumiem. Coś jeszcze?",
        "do": "s"
       }
      ],
      "daje": "corka_bol"
     },
     "pies": {
      "t": "Kropka ciągle śpi w łazience, bo tam ciepło. Wczoraj wzięłam smycz, a ona nawet głowy nie podniosła.",
      "op": [
       {
        "t": "Rozumiem. Coś jeszcze?",
        "do": "s"
       }
      ],
      "daje": "pies"
     },
     "zmiany": {
      "t": "Tata uszczelniał łazienkę. W listopadzie, bo mamie było zimno. Był z siebie taki zadowolony.",
      "op": [
       {
        "t": "Rozumiem. Coś jeszcze?",
        "do": "s"
       }
      ],
      "daje": "majster"
     },
     "czujnik": {
      "t": "Kupiłam. Mieliśmy w szkole pogadankę ze strażakiem. Leży w pudełku na pralce. Powinnam była sama powiesić.",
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
      "t": "To jest ta nad pralką. Tata ją zakleił. To po to ona tam była?"
     },
     "pulsoks": {
      "t": "Czyli dobrze? To dlaczego nie wie, jaki jest dzień?"
     },
     "palniki": {
      "t": "To mama. Wstaje pierwsza i zapala wszystkie, żebym miała ciepło przy śniadaniu. Niech jej pan nie mówi, że to od tego. Ona to dla mnie robiła.",
      "daje": "mama_pali"
     }
    },
    "domysl": "Nie wiem. Mogę już do mamy?"
   },
   "sasiad": {
    "n": "Zdzisław Kołodziej",
    "rola": "sąsiad zza ściany, 70 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Kołodziej, spod szóstki. Karetkę widziałem, to przyszedłem. Przez ścianę słyszałem, jak pies wył. Dwie noce. A teraz cicho i to mi się nie podoba.",
      "op": [
       {
        "t": "Choruje ktoś jeszcze w bloku?",
        "do": "grypa"
       },
       {
        "t": "Kto ostatnio sprawdzał wentylację?",
        "do": "kominiarz"
       }
      ]
     },
     "grypa": {
      "t": "Nikt. Ja całą klatkę znam. Tylko u nich. Od Bożego Narodzenia dziewczyna chodzi do szkoły zielona na twarzy.",
      "op": [
       {
        "t": "Dziękuję. Jeszcze jedno…",
        "do": "s"
       }
      ],
      "daje": "sasiad"
     },
     "kominiarz": {
      "t": "Kominiarz był, w październiku. U nich nikt nie otworzył, to kartkę zostawił. Widziałem ją jeszcze w grudniu, wetkniętą w drzwi. Mogłem zapukać.",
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
      "t": "Zakleił? Matko Boska. Przecież tamtędy powietrze idzie. Junkers bez tego was podusi."
     },
     "palniki": {
      "t": "Moja Wanda też tak grzała, za komuny. Raz ją z kuchni wynosiłem. Od tamtej pory śpię przy uchylonym oknie, choćby minus dwadzieścia było."
     }
    },
    "domysl": "Tego nie wiem. Mówię, co słyszałem."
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
    "bezl": 1,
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
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Ten sam wieczór. Henryk i Ola czekają na korytarzu."
      ],
      [
       "corka",
       "Mnie też głowa boli. Tylko nikt nie pytał."
      ],
      [
       "kruk",
       "Oddychaliście tym samym. Oboje na badanie i pod tlen. Trzeba było to zlecić od razu."
      ]
     ]
    },
    "wyj": "Truli się tym samym powietrzem."
   },
   {
    "id": "hbo",
    "t": "Konsultacja w sprawie tlenoterapii hiperbarycznej (była splątana)",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_noc",
     "d": [
      [
       "tekst",
       "Późny wieczór. Nowicka przegląda zlecenia."
      ],
      [
       "nowicka",
       "Ona była splątana. A do ośrodka hiperbarycznego nikt nie zadzwonił."
      ],
      [
       "kruk",
       "Zapytać to jeszcze nie znaczy wysłać. Proszę dzwonić, już."
      ]
     ]
    },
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
    "maly": true,
    "skutek": {
     "img": "er_mid_f",
     "d": [
      [
       "tekst",
       "Drugi dzień."
      ],
      [
       "nowicka",
       "Po co jej antybiotyk? Przecież nie ma zakażenia."
      ],
      [
       "kruk",
       "Na wszelki wypadek. Najczęstsze wskazanie na tym oddziale. Odstawiamy."
      ]
     ]
    },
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
    "m": "Choruje cała rodzina, a sąsiedzi zdrowi. Wirus tak nie działa. Coś im szkodzi w tym mieszkaniu. Niech ktoś tam wreszcie pojedzie."
   },
   {
    "wym": [
     "pulsoks"
    ],
    "t": "Oddziałowa zakłada sobie pulsoksymetr na palec: 99%. Potem przypala grzankę, a czujnik dymu milczy.",
    "m": "Pulsoksymetr pokazał piękny wynik i wszyscy się uspokoili. A on nie odróżnia tlenu od tlenku węgla. Zlećcie badanie, które odróżnia."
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
      "Kratkę odkleiłem. Junkersa zabrali na złom. Co wieczór chodzę i sprawdzam, czy ta dioda się świeci."
     ],
     [
      "kruk",
      "Dobrze. Niech pan chodzi."
     ],
     [
      "corka",
      "Tata w nocy wstaje i słucha, czy oddychamy. Myśli, że nie wiem."
     ],
     [
      "pac",
      "Panie docencie… to ja zapalałam te palniki. Codziennie. Dla Oli."
     ],
     [
      "kruk",
      "Wiem. Chciała pani, żeby jej było ciepło. Tego gazu nie widać i nie czuć. Nikt z was nie zrobił tego umyślnie."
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
      "Mówiłem panu, że to grypa. A pan mi uwierzył."
     ],
     [
      "kruk",
      "Tak. I to jest moja wina, nie pana."
     ],
     [
      "corka",
      "Kropka się nie obudziła."
     ],
     [
      "kruk",
      "Wiem. Zachorowała pierwsza i nikt nie zwrócił uwagi. Nikt z was nie wróci do domu, dopóki sam tam nie wejdę z miernikiem."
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
      "Miała dziewięćdziesiąt dziewięć procent. Patrzyłam na tę liczbę i byłam spokojna."
     ],
     [
      "kruk",
      "Wszyscy na nią patrzyliśmy. Dlatego jutro powie pani całemu oddziałowi, czego ten aparat nie widzi."
     ],
     [
      "lis",
      "A pan?"
     ],
     [
      "kruk",
      "A ja pojadę do Malinowskich. Ktoś musi powiedzieć tej dziewczynie, że to nie jej wina. Nie przez telefon."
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
  "kruk": "Kruk przygląda się, jak pan Zawada unosi brwi i odchyla głowę, żeby widzieć spod powiek. Kruk: „Odchyla pan głowę, żeby mnie zobaczyć spod powiek. Godzinę temu wiózł pan tak czterdzieści osób. Proszę mi nie mówić, że to zmęczenie.”",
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
      "t": "Nic nikomu nie zrobiłem. Zahamowałem. Zmęczony jestem, ostatni kurs, każdemu się zdarza. Od tygodnia mam takie ciężkie oczy, nie dłużej.",
      "op": [
       {
        "t": "Co będzie, jak pan przestanie jeździć?",
        "do": "praca"
       },
       {
        "t": "A z jedzeniem nie ma kłopotu?",
        "do": "polyk"
       },
       {
        "t": "Chorował pan ostatnio? Nowe leki?",
        "do": "grypa"
       },
       {
        "t": "Je pan domowe przetwory?",
        "do": "konserwy"
       },
       {
        "t": "Boli pana głowa albo szyja?",
        "do": "bol"
       }
      ]
     },
     "polyk": {
      "t": "Rano zjem wszystko. Wieczorem… wieczorem mi staje w gardle. Muszę popijać każdy kęs. Myślałem, że za szybko jem.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "dysfagia"
     },
     "grypa": {
      "t": "Grypę miałem, w grudniu. Leków żadnych nowych. Po tej grypie już do siebie nie doszedłem. Tak jakby ktoś mi baterię podmienił na starą.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "po_grypie"
     },
     "konserwy": {
      "t": "Żony, tak. Grzyby, ogórki. Wszyscy jemy, córka, zięć, dzieci. Nikomu nic nie jest. Tylko mnie.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "nikt_inny"
     },
     "bol": {
      "t": "Nie. Nic nie boli. Wolałbym, żeby bolało, wiedziałbym przynajmniej, że coś jest.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "bez_bolu"
     },
     "praca": {
      "t": "Nie wiem. Ja nic innego nie umiem. Ojciec też jeździł.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "jedno_oko": {
      "t": "Danka zauważyła. Od jesieni. Widzę podwójnie, a jak zamknę jedno oko, to przechodzi. Do emerytury mam siedem lat. Bałem się komukolwiek powiedzieć.",
      "daje": "od_jesieni"
     },
     "zmiana": {
      "t": "Rano mi się lepiej jeździ. Rano widzę jedną drogę."
     },
     "lod": {
      "t": "Podniosła się. Panie doktorze, ja pana widzę. Jednego. Co to jest za choroba?"
     }
    },
    "domysl": "Nie wiem. Możemy jutro rano? Rano mi się lepiej mówi."
   },
   "zona": {
    "n": "Danuta Zawada",
    "rola": "żona",
    "start": "s",
    "w": {
     "s": {
      "t": "Kierownik zadzwonił, że Marek jest w szpitalu. Pomyślałam, że kogoś przejechał. Boże, jak ja się modliłam po drodze.",
      "op": [
       {
        "t": "Jaki jest w domu, wieczorem?",
        "do": "dom"
       },
       {
        "t": "Od kiedy pani to widzi?",
        "do": "od"
       },
       {
        "t": "Ma siłę w rękach?",
        "do": "rece"
       }
      ]
     },
     "dom": {
      "t": "Siada do kolacji i po kilku zdaniach zaczyna mówić przez nos, niewyraźnie. Raz go zapytałam, czy pił. Obraził się. A rano mówi czysto.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "dyzartria"
     },
     "od": {
      "t": "Od jesieni. Jechaliśmy do córki i zobaczyłam, że prowadzi z jednym okiem zamkniętym. „Tak mi wygodniej”, powiedział. A ja nic nie zrobiłam.",
      "op": [
       {
        "t": "Dlaczego pani milczała?",
        "do": "czemu"
       },
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "jedno_oko"
     },
     "rece": {
      "t": "Wieszał pranie i po trzech koszulach musiał usiąść. Ręce mu same opadły. Udawał, że ogląda ptaki.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "rece"
     },
     "czemu": {
      "t": "Bo wiedziałam, że go zdejmą z autobusu. On bez tego zgaśnie, panie doktorze.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "grasiczak": {
      "t": "Guz. Przecież to były tylko oczy. Marek wie?"
     }
    },
    "domysl": "Nie wiem. Powiedziałabym panu, już nic nie będę ukrywać."
   },
   "kierownik": {
    "n": "Ryszard Bąk",
    "rola": "kierownik zajezdni",
    "start": "s",
    "w": {
     "s": {
      "t": "Oglądałem nagranie. Jechał prosto na krawężnik i chyba tego nie widział. Dwadzieścia lat, ani jednej rysy. To nie jest człowiek, który przysypia.",
      "op": [
       {
        "t": "O której to było?",
        "do": "pora"
       },
       {
        "t": "Zmienił coś ostatnio w pracy?",
        "do": "zmiana"
       }
      ]
     },
     "pora": {
      "t": "Po dwudziestej, ostatni kurs. Przejrzałem też poranne nagrania. Rano prowadzi wzorowo. Jakby to był inny kierowca.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "wieczor"
     },
     "zmiana": {
      "t": "Od listopada prosi tylko o ranne zmiany. Pytałem dlaczego. Powiedział, że chce być z wnukami. A powinienem był pytać dalej.",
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
    "domysl": "Na tym się nie znam. Wiem tylko, że ten człowiek się czegoś bał."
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
    "pom": true,
    "brak": {
     "img": "er_mid_m",
     "d": [
      [
       "tekst",
       "Pierwszy wieczór na oddziale. Kolacja stygnie."
      ],
      [
       "zona",
       "Powieki mu znowu opadły, zupy przełknąć nie może! Miał przecież coś dostać na te mięśnie."
      ],
      [
       "kruk",
       "Leczymy przyczynę, a o tym, że on dziś nie zje kolacji, nikt nie pomyślał. Pirydostygmina. Teraz, nie po obchodzie."
      ],
      [
       "tekst",
       "Po leku pan Zawada kończy kolację sam. Stracił jeden wieczór, którego nie musiał stracić."
      ]
     ]
    },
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
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Dzień wypisu."
      ],
      [
       "nowicka",
       "W wypisie jest guz w śródpiersiu. I ani słowa o tym, kto ma go usunąć."
      ],
      [
       "kruk",
       "Znaleźliśmy guz i nikomu o tym nie powiedzieliśmy. Świetnie. Dzwonić do torakochirurga, zanim pacjent dojdzie do windy."
      ],
      [
       "tekst",
       "Termin konsultacji trafia do wypisu."
      ]
     ]
    },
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
    "maly": true,
    "skutek": {
     "img": "er_mid_m",
     "d": [
      [
       "tekst",
       "Wieczór. Kurier z chłodziarką."
      ],
      [
       "nowicka",
       "Przyjechała antytoksyna. Na jad kiełbasiany, którego tu nie ma."
      ],
      [
       "kruk",
       "A ktoś inny może jej dziś naprawdę potrzebować. Nie podawać. Odesłać i przeprosić."
      ]
     ]
    },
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
    "m": "Rano ma siłę, wieczorem nie, a po drzemce znowu ma. To nie lenistwo. Mięsień zdrowy, nerw zdrowy. Zawodzi połączenie między nimi. Sprawdźcie je."
   },
   {
    "wym": [
     "nikt_inny",
     "zrenice"
    ],
    "t": "Kucharz na stołówce wyrzuca puszkę z wybrzuszonym wieczkiem.",
    "m": "Te same grzybki jedli wszyscy, a choruje jeden. I źrenice reagują prawidłowo. To nie jest jad kiełbasiany. Skreślcie go."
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
      "Przyszedł do mnie sam. Położył prawo jazdy na biurku i powiedział, że już nie może wozić ludzi. Dałem mu grafiki. Lepszego dyspozytora nie miałem."
     ],
     [
      "pacjent",
      "Wiem, jak to jest nie mieć siły i się nie przyznać. Ludzie mi teraz mówią."
     ],
     [
      "kruk",
      "Jeździł pan od jesieni z jednym okiem zamkniętym i z ludźmi za plecami."
     ],
     [
      "pacjent",
      "Wiem. Śni mi się ten krawężnik."
     ],
     [
      "kruk",
      "I co?"
     ],
     [
      "pacjent",
      "Wczoraj przeczytałem wnukowi całą bajkę na dobranoc. Do końca. Wieczorem, panie docencie."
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
      "I tak nie śpię."
     ],
     [
      "zona",
      "Mówił, że jest tylko zmęczony."
     ],
     [
      "kruk",
      "Wszyscy tak mówią. Moja praca polega na tym, żeby to sprawdzić."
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
      "Oddychał. Mówił do mnie. Myślałem, że jakby się dusił, to bym to zobaczył."
     ],
     [
      "kruk",
      "W tej chorobie nie widać. Nie ma siły walczyć o oddech, więc wygląda spokojnie."
     ],
     [
      "zielinski",
      "Co mam teraz zrobić?"
     ],
     [
      "kruk",
      "Zapamiętać go. A u następnego mierzyć oddech codziennie. Także wtedy, gdy się uśmiecha."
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
  "kruk": "Kruk prosi pana Stanisława, żeby przeszedł się do okna. Patrzy na stopy: drobne kroki, podeszwy prawie nie odrywają się od podłogi, obrót na kilka razy. Kruk: „Wszyscy przeczytali datę urodzenia i uznali, że to Alzheimer. Tylko że Alzheimer zaczyna się od pamięci, proszę państwa. A tu zaczęło się od nóg.”",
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
      "t": "Tata znowu upadł, w kuchni. Chcę tylko, żeby ktoś sprawdził, czy sobie czegoś w głowie nie zrobił. Resztę już wiemy. To Alzheimer.",
      "op": [
       {
        "t": "Od czego się zaczęło?",
        "do": "pierw"
       },
       {
        "t": "Czym się tata zajmował?",
        "do": "praca"
       },
       {
        "t": "Zdąża do toalety?",
        "do": "mocz"
       }
      ]
     },
     "pierw": {
      "t": "Od nóg. Półtora roku temu zaczął szurać, potykał się na dywanie. Pamięć dopiero jesienią. Babcia miała Alzheimera i to było inaczej. Ona nas nie poznawała. On poznaje.",
      "op": [
       {
        "t": "Kto powiedział, że to Alzheimer?",
        "do": "powiedz"
       },
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "najpierw_chod"
     },
     "praca": {
      "t": "Meble robił. Moim dzieciom zrobił łóżka, jeszcze rok temu. Potem zamknął warsztat. Powiedział, że ręce by jeszcze chciały, ale nogi go nie słuchają.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "stolarz"
     },
     "mocz": {
      "t": "Chyba tak. Mama nic nie mówiła. A to by miało jakieś znaczenie?",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     },
     "powiedz": {
      "t": "Rodzinny. Pięć minut to trwało. Kazał mu narysować zegar i powiedział, że w tym wieku tak bywa.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "noc": {
      "t": "Mama mi mówiła, że pralka się psuje i dlatego ciągle pierze. Od miesięcy mi to mówiła."
     },
     "tk": {
      "t": "To się leczy? My już oglądaliśmy domy opieki."
     }
    },
    "domysl": "Nie wiem. Mieszkam osobno, mama mi nie wszystko mówi."
   },
   "zona": {
    "n": "Halina Wierzbicka",
    "rola": "żona, 74 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Staś jest zdrowy. Nogi mu się plączą, to wszystko. Niech go pan nie kroi. Mój brat poszedł na operację i już nie wrócił.",
      "op": [
       {
        "t": "Uderzył się kiedyś mocno w głowę?",
        "do": "uraz"
       },
       {
        "t": "Jak mąż przesypia noce?",
        "do": "noc"
       }
      ]
     },
     "uraz": {
      "t": "Dwa lata temu. Z drabiny spadł, w warsztacie. Trzy dni leżał w szpitalu, a czwartego już kazał się wypisać, bo mu klej wysychał.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "uraz"
     },
     "noc": {
      "t": "Dobrze. Wstaje, jak każdy starszy człowiek. Nie ma o czym mówić.",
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
      "t": "Od pół roku. Prosił, żebym nikomu nie mówiła. Jeżdżę po te pieluchy na drugi koniec miasta, żeby sąsiadki nie zobaczyły. On płacze, jak go przebieram. Myśli, że nie widzę.",
      "daje": "pol_roku"
     },
     "upust_plus": {
      "t": "Podszedł do okna. Sam. I powiedział: Halinka, śnieg pada. Niech pan robi tę operację."
     }
    },
    "domysl": "Nie wiem. Proszę zapytać jego, on tu przecież siedzi."
   },
   "siostra": {
    "n": "Grażyna Lis-Kowalczyk",
    "rola": "pielęgniarka oddziałowa",
    "start": "s",
    "w": {
     "s": {
      "t": "Pan Stanisław? Spokojny, wszystkich przeprasza. Mnie też, za to, że wstaje. O co pan chce zapytać?",
      "op": [
       {
        "t": "Jak minęła mu noc?",
        "do": "noc"
       },
       {
        "t": "Bywa raz przytomniejszy, a raz mniej?",
        "do": "wahania"
       }
      ]
     },
     "noc": {
      "t": "Dwa razy nie zdążył. Stał na środku sali i nogi mu się nie chciały ruszyć. Przebrałam go po ciemku. Prosił, żeby córka się nie dowiedziała.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "noc"
     },
     "wahania": {
      "t": "Nie. Rano i wieczorem taki sam. Powolny, gubi wątek, ale wie, gdzie jest i po co. Widziałam dużo otępień. To mi nie pasuje.",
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
    "domysl": "Tego nie wiem. Będę patrzeć i powiem."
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
    "m": "Najpierw nogi, potem pęcherz, na końcu pamięć. Starość nie trzyma się takiej kolejności. Nadmiar płynu w komorach mózgu już tak."
   },
   {
    "wym": [
     "tk"
    ],
    "t": "Hydraulik odkręca korek w zlewie i woda od razu ucieka.",
    "m": "Upuśćcie mu trochę płynu i każcie przejść się korytarzem. Jeśli pójdzie lepiej, to zastawka mu pomoże. Nikt tego dotąd nie sprawdził."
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
      "Rano wstaję, a jego nie ma w łóżku. Serce mi stanęło. A on w warsztacie, kawę pije."
     ],
     [
      "pac",
      "Półka mi wyszła krzywo. Poprawię. Mam czas."
     ],
     [
      "kruk",
      "Ma pan."
     ],
     [
      "pac",
      "Jak mi wpisali tego Alzheimera, to zacząłem się z wnukami żegnać. Po trochu, żeby nie zauważyły."
     ],
     [
      "kruk",
      "Zauważyły."
     ],
     [
      "pac",
      "Mam coś dla pana. Skoczek. Z jesionu. Ręce mi się przy nim nie trzęsły."
     ],
     [
      "kruk",
      "Od miesiąca brakowało mi skoczka. Dziękuję."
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
      "Znalazł pan stare zdjęcia Wierzbickiego?"
     ],
     [
      "kruk",
      "Komory poszerzone już wtedy. Było to widać. A wszyscy spojrzeli na wiek i na tym skończyli."
     ],
     [
      "nowicka",
      "Już w ogóle nie chodzi. Dzwoniłam do domu opieki."
     ],
     [
      "kruk",
      "Proszę zadzwonić jeszcze raz i zapytać, czy gra w szachy. W sobotę mam wolne."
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
  "kruk": "Kruk staje z boku łóżka i czeka. Pan Jerzy zauważa go dopiero, gdy Kruk się odzywa. Kruk: „Słyszy pan ćwierć tonu fałszu, a mnie, metr od łóżka, pan nie zauważył. Pan mnie nie zignorował. Pan mnie nie widzi. I to nie zaczęło się dzisiaj.”",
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
      "t": "Proszę… ciszej. Jakby mi w głowie pękła struna. Basowa. I ciągle drży.",
      "op": [
       {
        "t": "Jak pan widział wcześniej, przed dzisiaj?",
        "do": "wzrok"
       },
       {
        "t": "Bierze pan coś na rozrzedzenie krwi?",
        "do": "leki"
       },
       {
        "t": "Jak się pan czuł przez ostatni rok?",
        "do": "samop"
       }
      ]
     },
     "wzrok": {
      "t": "Dobrze. Mam okulary do nut. Reszta w porządku.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ]
     },
     "leki": {
      "t": "Nic. Żadnych tabletek. Nie lubię lekarzy. Bez urazy.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "bez_lekow"
     },
     "samop": {
      "t": "Jak stary człowiek. Zasypiam przy instrumencie. Marznę w lipcu. Żona mówi, że mnie nie ma, nawet jak siedzę obok.",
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
      "t": "Krysia mówiła. Od pół roku boki mi znikają. Przed skrzyżowaniem zatrzymuję się i kręcę głową, bo inaczej nie wiem, czy ktoś idzie. Bałem się, że każą mi przestać jeździć.",
      "daje": "pol_roku"
     },
     "pole": {
      "t": "Ruszał pan tą ręką? Nic nie widziałem."
     }
    },
    "domysl": "Nie wiem. Nie mogę teraz myśleć."
   },
   "zona": {
    "n": "Krystyna Baran",
    "rola": "żona",
    "start": "s",
    "w": {
     "s": {
      "t": "Rano pił kawę i mówił, że Steinway w dużej sali się rozstroił. A po południu dzwoni obca osoba i mówi, że leży na podłodze.",
      "op": [
       {
        "t": "Zauważyła pani wcześniej coś niepokojącego?",
        "do": "co"
       },
       {
        "t": "Zmienił się przez ostatni rok?",
        "do": "zmiana"
       }
      ]
     },
     "co": {
      "t": "Dwa razy zahaczył lusterkiem o bramę. Ten sam garaż od dwudziestu lat. I wchodzę do pokoju, staję obok, a on podskakuje, jakbym się zakradła.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "lusterko"
     },
     "zmiana": {
      "t": "Śpi. Wraca i śpi, w swetrze, w środku lata. Przestał słuchać muzyki. Myślałam, że to depresja. Albo że to ja go już nie obchodzę.",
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
      "t": "Guz. Czyli to nie on się ode mnie odsuwał. On mnie po prostu nie widział."
     }
    },
    "domysl": "Nie wiem. Mogę przy nim usiąść? Z przodu, żeby widział."
   },
   "kierowniczka": {
    "n": "Iwona Sadowska",
    "rola": "kierowniczka sali koncertowej",
    "start": "s",
    "w": {
     "s": {
      "t": "Jestem z sali koncertowej. To ja dzwoniłam po karetkę. Ręce mi się jeszcze trzęsą.",
      "op": [
       {
        "t": "Proszę opowiedzieć, co pani widziała.",
        "do": "jak"
       },
       {
        "t": "Mówił coś ratownik?",
        "do": "rat"
       }
      ]
     },
     "jak": {
      "t": "Uderzał jeden dźwięk, w kółko, jak zawsze. I nagle przestał. Złapał się za głowę, krzyknął, że go piorun trafił, i zwymiotował. A potem było tak cicho.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "piorun"
     },
     "rat": {
      "t": "Zmierzył mu ciśnienie i zmierzył jeszcze raz. Powiedział do kolegi, że przy takim bólu powinno być wysokie, a jest bardzo niskie. Nie spodobała mi się jego mina.",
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
    "domysl": "Tego nie wiem. My się znamy z pracy. Mówimy sobie dzień dobry od piętnastu lat."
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
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Dzień wypisu."
      ],
      [
       "zona",
       "A tabletki jakieś? Kontrola? Bo tu nic nie jest napisane."
      ],
      [
       "kruk",
       "Proszę jeszcze nie wychodzić. Operowaliśmy przysadkę i nikt nie sprawdził, czy dalej produkuje hormony. Nikt, czyli my. Badania, teraz."
      ],
      [
       "nowicka",
       "Dopisuję badania hormonów i termin kontroli."
      ]
     ]
    },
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
    "m": "Najgorszy ból głowy w życiu, a ciśnienie spada. Przy takim bólu powinno rosnąć. Zabrakło mu hormonów, które je trzymają. Kto nimi rządzi?"
   },
   {
    "wym": [
     "boki"
    ],
    "t": "Kruk patrzy przez wizjer w drzwiach dyżurki. Widzi środek korytarza, boków nie.",
    "m": "Nie widzi boków. W obu oczach. Oczy ma zdrowe. Coś uciska miejsce, w którym nerwy wzrokowe się krzyżują. Zbadajcie pole widzenia, zanim ktoś wypisze mu okulary."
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
      "Słyszy pan? Jeszcze trochę pływa."
     ],
     [
      "kruk",
      "Nie słyszę. Wierzę panu."
     ],
     [
      "pacjent",
      "Pierwszy raz od roku chce mi się przychodzić do pracy. Nie wiedziałem, że to też była choroba."
     ],
     [
      "kruk",
      "Przysadka jest wielkości grochu. A wyłącza człowieka po kawałku i tak wolno, że wszyscy się przyzwyczajają."
     ],
     [
      "zona",
      "Tabletki bierze rano, razem ze mną, przy kawie. A wczoraj stanęłam z boku, specjalnie. I się uśmiechnął."
     ],
     [
      "kruk",
      "Dobrze. Proszę dokończyć ten fortepian. Posłucham."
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
      "Stroję dalej. Uszy mi zostały."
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
      "Ciśnienie mu spadało od wieczora. Zapisałam to. Zapisałam i poszłam dalej."
     ],
     [
      "kruk",
      "Zapisać umie każdy. Trzeba się jeszcze tym zdziwić."
     ],
     [
      "nowicka",
      "Żona pytała, czy cierpiał."
     ],
     [
      "kruk",
      "Idę do niej. Pójdzie pani ze mną?"
     ],
     [
      "nowicka",
      "Pójdę."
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
  "kruk": "Kruk zdejmuje z płaszcza pani Zofii długi, rudy kłak sierści i ogląda go pod lampą. Kruk: „Rude, długie i na pewno nie pani. Na skierowaniu jest rozpoznanie, zabieg i pieczątka. Z kim ona mieszka, nie zapytał nikt.”",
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
      "t": "Dzień dobry. Ewa mówi, że to szpital. Ja wiem, że szpital. Tylko nie pamiętam, czemu.",
      "op": [
       {
        "t": "Co jeszcze pani dokucza, oprócz nóg?",
        "do": "rece"
       },
       {
        "t": "Na co się pani leczy?",
        "do": "leki"
       },
       {
        "t": "Kto z panią mieszka?",
        "do": "kto"
       }
      ]
     },
     "rece": {
      "t": "Ręce. Lewa gorzej. Listy nosiłam czterdzieści lat, torba ważyła swoje. A teraz szklanki nie doniosę do stołu.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "rece"
     },
     "leki": {
      "t": "Na nic. Lekarza to ja widziałam, jak mu pocztę przynosiłam. Aż tamtej zimy.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "odpornosc"
     },
     "kto": {
      "t": "Burek. Odkąd mąż umarł, to tylko Burek. W nocy słyszę, jak oddycha, i mogę spać.",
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
      "t": "Przynosi, pod próg. Taki dumny. Sprzątam po nim, w ogródku i na podwórku. Gołą ręką, tak jak wszyscy na wsi. Czy zawsze myję… nie. Nie zawsze pamiętam.",
      "daje": "rece_pies"
     },
     "odrobacz": {
      "t": "Nie wiedziałam, że trzeba. Jemu coś jest?"
     }
    },
    "domysl": "Nie wiem. Wiedziałam, a teraz nie wiem."
   },
   "corka": {
    "n": "Ewa Kmiecik",
    "rola": "córka",
    "start": "s",
    "w": {
     "s": {
      "t": "Mama miała mieć zastawkę. Czekaliśmy na ten termin pół roku. A teraz słyszę, że pan ma wątpliwości.",
      "op": [
       {
        "t": "Kiedy zauważyła pani, że coś jest nie tak?",
        "do": "kiedy"
       },
       {
        "t": "Mama ma jakieś zwierzęta?",
        "do": "pies"
       }
      ]
     },
     "kiedy": {
      "t": "W zimie, ponad rok temu. Szła do furtki i trzymała się płotu. Potem zaczęła prać pościel codziennie. A potem zadzwoniła i zapytała, kiedy tata wraca.",
      "op": [
       {
        "t": "Nie boi się jej pani zostawiać samej?",
        "do": "dom"
       },
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "zima"
     },
     "pies": {
      "t": "Psa. Burka. Biega luzem po polach, a potem śpi z mamą na kanapie. Kłóciłam się z nią o to. Ale on jeden z nią tam jest.",
      "op": [
       {
        "t": "Rozumiem.",
        "do": "s"
       }
      ],
      "daje": "pies"
     },
     "dom": {
      "t": "Boję się. Mieszkam sto kilometrów stamtąd. Co wieczór dzwonię i liczę sygnały.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "plyn_eo": {
      "t": "Zapalenie? Czyli gdyby jej wstawili tę zastawkę, to nikt by tego nie szukał?"
     }
    },
    "domysl": "Nie wiem. Powinnam wiedzieć, a nie wiem."
   },
   "weterynarz": {
    "n": "Lek. wet. Marek Sowa",
    "rola": "weterynarz z gminy (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Tak, Sowa, słucham. Pani Zofia? Coś się stało?",
      "op": [
       {
        "t": "Co pan wie o jej psie?",
        "do": "mysz"
       },
       {
        "t": "Kiedy był odrobaczany?",
        "do": "odr"
       },
       {
        "t": "Jakie dzikie zwierzęta tam podchodzą?",
        "do": "lis"
       }
      ]
     },
     "mysz": {
      "t": "Burek? Łowny. Myszy, nornice, wszystko, co się rusza. Znosi jej pod drzwi, sam widziałem. Cały rządek.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "myszy"
     },
     "odr": {
      "t": "Zaraz… wścieklizna, wścieklizna, wścieklizna. Odrobaczania nie mam. Ani razu. To mój błąd, powinienem był przypomnieć.",
      "op": [
       {
        "t": "Dziękuję.",
        "do": "s"
       }
      ],
      "daje": "odrobacz"
     },
     "lis": {
      "t": "Lisy. Zimą pod same domy. Jej ogródek jest ostatni przed lasem, przechodzą tamtędy co noc.",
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
    "domysl": "Tego nie wiem, ja leczę zwierzęta. Jak pan będzie wiedział, co to, proszę dać mi znać. Ja mam tu sto takich psów."
   },
   "neurolog": {
    "n": "Dr Adam Lipski",
    "rola": "neurolog z przychodni (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Lipski. Pani Kmiecik, pamiętam. Chód, pęcherz, pamięć, szerokie komory. Obraz książkowy. O co chodzi?",
      "op": [
       {
        "t": "Badał pan płyn mózgowo-rdzeniowy?",
        "do": "lp"
       }
      ]
     },
     "lp": {
      "t": "Nie. Miałem tomografię i dwanaście minut na pacjenta. Na rezonans czeka się u nas pół roku. Uznałem, że nie ma na co czekać.",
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
      "t": "Eozynofile. To nie jest wodogłowie normotensyjne. Wysłałem ją na niepotrzebną operację."
     },
     "rece": {
      "t": "Ręce? Nie mówiła. Nie zapytałem."
     }
    },
    "domysl": "Tego nie mam w dokumentacji. Coś jeszcze?"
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
    "pom": true,
    "brak": {
     "img": "scene_garden",
     "d": [
      [
       "tekst",
       "Dwa tygodnie później. Ogród pani Zofii."
      ],
      [
       "corka",
       "Burek przyniósł mysz. Pod drzwi położył, jak zawsze."
      ],
      [
       "kruk",
       "Panią Zofię leczymy, a psa nikt nie odrobaczył. Czyli jaja dalej lądują w jej ogródku. Powinienem był zadzwonić dwa tygodnie temu."
      ],
      [
       "weterynarz",
       "Przyjadę jutro. I wpiszę go do kalendarza na stałe."
      ]
     ]
    },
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
    "maly": true,
    "skutek": {
     "img": "er_old_f",
     "d": [
      [
       "tekst",
       "Trzeci dzień."
      ],
      [
       "lis",
       "Posiewy czyste, a antybiotyk dalej leci."
      ],
      [
       "kruk",
       "Bo to nie bakteria. Pasożyta ten antybiotyk nie ruszy. Żołądek pani Zofii już ruszył. Odstawiamy."
      ]
     ]
    },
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
    "m": "Chód, pęcherz, pamięć, duże komory. Wszystko pasuje do wodogłowia normotensyjnego. Oprócz zapalenia w płynie. Kto z was zapytał, z kim ona śpi na kanapie?"
   },
   {
    "wym": [
     "pies",
     "serologia"
    ],
    "t": "Kot oddziałowej przynosi mysz pod drzwi dyżurki i dumnie siada obok.",
    "m": "Wynik wątpliwy to nie jest wynik ujemny. Mysz, pies, człowiek. Tasiemiec się zgadza, tylko gatunek nie ten, którego szukacie. Zlećcie badanie, które go rozpozna."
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
      "Ulica Leśna: Nowakowie, Kos, wdowa po organiście. Dalej Polna. Pamiętam wszystkie, doktorze. Sprawdzałam w nocy."
     ],
     [
      "kruk",
      "Ja nie pamiętam nazwisk sąsiadów. Proszę mówić dalej."
     ],
     [
      "corka",
      "Zadzwoniła wczoraj. Pierwsza. Zapytała, co u mnie."
     ],
     [
      "zielinski",
      "Miałem dla niej wolną salę na wtorek. Wstawiłbym jej tę zastawkę i byłbym z siebie zadowolony."
     ],
     [
      "kruk",
      "Wiem. I przyszedł pan to powiedzieć przy niej. Tego nie uczą."
     ],
     [
      "pacjentka",
      "Burek już odrobaczony. Myszy dalej znosi. Ale ja teraz w rękawiczkach."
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
      "My pamiętamy."
     ],
     [
      "nowicka",
      "Od czego zaczynamy?"
     ],
     [
      "kruk",
      "Od płynu. I od psa. Od wszystkiego, czego nam się nie chciało sprawdzić za pierwszym razem."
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
      "A trzeba było najpierw pomyśleć. I to ja miałem pana zatrzymać."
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
  "kruk": "Kruk ogląda nie chorego, tylko jego teściową na korytarzu. Kobieta trzyma się ściany i mruży jedno oko. Kruk: „Zięć nie może przełknąć śliny, a teściowa trzyma się ściany i mruży jedno oko. Dwoje ludzi, ten sam obiad. Co było na stole?”",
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
      "t": "Przepraszam… niewyraźnie mówię. W poniedziałek mam audycję. Da się coś… zrobić z tym głosem?",
      "op": [
       {
        "t": "Kiedy się to zaczęło?",
        "do": "od"
       },
       {
        "t": "Jest lepiej, jak pan odpocznie?",
        "do": "rano"
       },
       {
        "t": "Co pan jadł wczoraj?",
        "do": "obiad"
       },
       {
        "t": "Boli pana coś?",
        "do": "bol"
       }
      ]
     },
     "od": {
      "t": "Otworzyłem oczy rano… i były dwa sufity. Dwie żony nade mną. Myślałem, że jeszcze śpię.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "rano": {
      "t": "Nie. Leżałem całe przedpołudnie… i nic. Tylko gorzej. W ustach mam sucho jak po piasku.",
      "op": [
       {
        "t": "A w nocy coś się działo?",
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
      "t": "Mdliło mnie. Skurcze… nad ranem biegunka. Nie budziłem Marty. Głupio mi było.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "brzuch"
     },
     "obiad": {
      "t": "U teściowej. Rosół… schabowy. I jej grzybki, w occie. Ona zawsze patrzy, czy biorę dokładkę.",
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
      "t": "Ona i ja. Marta octu nie może. A dzieci… dzieci na szczęście nie lubią.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zona_nie"
     },
     "bol": {
      "t": "Nic. To jest właśnie dziwne. Nic nie boli… a ja się po kolei wyłączam.",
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
      "t": "Dlatego mnie tak razi? Od rana proszę, żeby zasłonili okno."
     },
     "tesciowa_oczy": {
      "t": "Mama też? Ona się nie przyzna. Musi ją pan… zapytać dwa razy."
     },
     "vc": {
      "t": "Brakuje mi… na koniec zdania. Dwadzieścia lat… uczyłem się oddychać. A teraz… muszę o tym myśleć."
     },
     "sloik_dyzurka": {
      "t": "Tutaj? Niech to ktoś zabierze. Szybko."
     }
    },
    "domysl": "Nie wiem. Przepraszam… muszę odpocząć od mówienia."
   },
   "zona": {
    "n": "Marta Gawron",
    "rola": "żona",
    "start": "s",
    "w": {
     "s": {
      "t": "Rano mówił normalnie. Trochę niewyraźnie, ale mówił. A teraz ja go nie rozumiem. Piętnaście lat jesteśmy małżeństwem i go nie rozumiem.",
      "op": [
       {
        "t": "Kto był na obiedzie?",
        "do": "obiad"
       },
       {
        "t": "A pani? Dobrze się pani czuje?",
        "do": "ja"
       },
       {
        "t": "Co z dziećmi?",
        "do": "dzieci"
       },
       {
        "t": "Czy mama też się na coś skarżyła?",
        "do": "mama"
       }
      ]
     },
     "obiad": {
      "t": "My, dzieci, mama. I Jurek od Pawła z radia. Mama miała imieniny. Cały tydzień się szykowała.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "ja": {
      "t": "Mnie nic nie jest. Mam wrzody, octu nie mogę, więc grzybów nie jadłam. Czemu pan pyta o grzyby?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zona_nie"
     },
     "dzieci": {
      "t": "Zdrowe. Zjadły ciasto i poszły na dwór. Stały przy tych grzybach. Syn chciał spróbować, a ja powiedziałam, żeby najpierw zjadł mięso.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "dzieci"
     },
     "mama": {
      "t": "Mama nigdy nie powie. Ale rano zapytała, kto koło mnie stoi. A ja byłam sama.",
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
      "t": "Wiedziała? Widziała, że jest zepsute, i postawiła przed moimi dziećmi."
     },
     "sloik_prezent": {
      "t": "Ona te słoiki rozdaje całej rodzinie. Sąsiadom. Muszę do wszystkich zadzwonić."
     }
    },
    "domysl": "Nie wiem. Niech mi pan powie, czy on oddycha tak, jak powinien."
   },
   "tesciowa": {
    "n": "Genowefa Borowik",
    "rola": "teściowa, 71 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Ja tu tylko siedzę przy zięciu. Mną się proszę nie zajmować.",
      "op": [
       {
        "t": "Dobrze pani widzi?",
        "do": "oczy"
       },
       {
        "t": "Co pani podała na obiad?",
        "do": "stol"
       },
       {
        "t": "Sama pani robiła te grzyby?",
        "do": "sloiki"
       },
       {
        "t": "Dała pani komuś słoik do domu?",
        "do": "prezent"
       }
      ]
     },
     "oczy": {
      "t": "Trochę mi się rozjeżdża. Mam ciśnienie. Zawsze coś jest w moim wieku.",
      "op": [
       {
        "t": "Od kiedy pani tak widzi?",
        "do": "odkad"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "odkad": {
      "t": "Od rana. Jak wstałam. I przełknąć mi trudno. Ale co ja będę mówić, jak on tam leży.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "tesciowa_oczy"
     },
     "stol": {
      "t": "Rosół, schabowe, surówkę. I grzybki, bo Paweł lubi. Zawsze mu odkładam największe.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "sloiki": {
      "t": "Sama. Od czterdziestu lat. Mąż zbierał, ja marynowałam. Teraz już zbieram sama.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "prezent": {
      "t": "Dałam jeden. Z tydzień temu, w podziękowaniu. Czemu pan pyta?",
      "op": [
       {
        "t": "Komu? To ważne.",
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
      "t": "Nie chcę nikomu robić kłopotu. Jurek niósł siatkę. Niech on powie.",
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
      "t": "Było wypukłe. Nacisnęłam, syknęło. Pomyślałam, że szkoda. Pachniały dobrze. Ja mu sama nałożyłam. Drugi raz.",
      "daje": "tesciowa_przyznaje"
     },
     "tesciowa_oczy": {
      "t": "Marta panu powiedziała. Dobrze. Niech mnie pan bada. Ale jak zabraknie leku, to dla Pawła."
     },
     "sloik_dyzurka": {
      "t": "To mój. Dałam go oddziałowej, za to, że siostrą się opiekowała. Jezu. Ona to jadła?",
      "daje": "siostra"
     }
    },
    "domysl": "Nie wiem. Niech pan pójdzie do Pawła, nie do mnie."
   },
   "realizator": {
    "n": "Jerzy Sikora",
    "rola": "realizator dźwięku",
    "start": "s",
    "w": {
     "s": {
      "t": "Byłem na tym obiedzie. I nic mi nie jest. Siedzę tu od godziny i sprawdzam, czy na pewno.",
      "op": [
       {
        "t": "Niósł pan komuś słoik od pani Genowefy?",
        "do": "sloik"
       },
       {
        "t": "A co pan jadł? I jak Paweł brzmiał w piątek?",
        "do": "praca"
       }
      ]
     },
     "sloik": {
      "t": "Tak. Dla waszej oddziałowej, Lis-Kowalczyk. Ona opiekowała się siostrą pani Genowefy. Sam jej go do ręki dałem.",
      "op": [
       {
        "t": "Dziękuję. Jeszcze jedno…",
        "do": "s"
       }
      ],
      "daje": "siostra"
     },
     "praca": {
      "t": "Rosół i ciasto. Grzybów nie ruszam. A Paweł w piątek nagrał całą godzinę bez jednej pomyłki. Mam to na dysku. Dziś włączyłem, żeby porównać, i musiałem wyjść z pokoju.",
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
      "t": "Ten sam. To jest jej pismo na naklejce."
     }
    },
    "domysl": "Nie wiem. Ja znam tylko jego głos. I tak źle nie brzmiał nigdy."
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
    "bezl": 1,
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
    "pom": true,
    "brak": {
     "img": "epi_oiom",
     "d": [
      [
       "tekst",
       "Pierwsza noc po antytoksynie."
      ],
      [
       "nowicka",
       "Nikt nie zlecił pomiarów oddechu. Zmierzyłam sama. Spada."
      ],
      [
       "kruk",
       "Antytoksyna zatrzymuje truciznę, ale nie naprawia tego, co już zniszczyła. Mierzyć dalej i dzwonić na OIOM."
      ],
      [
       "tekst",
       "Pan Paweł trafia pod respirator w porę. Tym razem dzięki komuś, kto nie czekał na zlecenie."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Niewydolność oddechowa jest głównym zagrożeniem i może przyjść nagle."
   },
   {
    "id": "sanepid",
    "t": "Zgłoszenie do sanepidu i wycofanie pozostałych słoików",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "scene_cellar",
     "d": [
      [
       "tekst",
       "Następny ranek. Piwnica teściowej."
      ],
      [
       "tesciowa",
       "A reszta słoików? No stoi. Sąsiadka miała dziś dwa wziąć."
      ],
      [
       "kruk",
       "Nikt tego nie zgłosił? Pani dzwoni do sąsiadki. Ja do sanepidu. Teraz."
      ],
      [
       "tekst",
       "Słoiki wracają nieotwarte."
      ]
     ]
    },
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
    "m": "Kto jadł grzybki, ten choruje. Kto był na diecie, ten jest zdrowy. Pierwszy raz dieta komuś naprawdę pomogła. Szukajcie trucizny, nie zarazka."
   },
   {
    "wym": [
     "zrenice",
     "bez_meczliwosci"
    ],
    "t": "Kruk przykręca lampę w gabinecie. Płomień gaśnie równo, bez drgnienia, i nie wraca po chwili odpoczynku.",
    "m": "W miastenii po odpoczynku jest lepiej, a źrenice są zdrowe. Jemu nic nie wraca, a źrenice są szerokie i leniwe. To nie jest miastenia."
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
      "Dobry wieczór państwu. Długo mnie nie było. Uczyłem się od nowa mówić „dobry wieczór”."
     ],
     [
      "kruk",
      "Pełnym zdaniem. Na jednym oddechu."
     ],
     [
      "pacjent",
      "Dziś nie będzie muzyki na początek. Opowiem państwu o jednym słoiku. Może ktoś z państwa ma taki w piwnicy."
     ],
     [
      "tesciowa",
      "Wyrzuciłam wszystkie. Marta stała obok i liczyła."
     ],
     [
      "kruk",
      "Powiedziała pani prawdę o tym wieczku. Dzięki temu oddziałowa żyje."
     ],
     [
      "tesciowa",
      "Ja mu największe odkładałam, panie docencie."
     ],
     [
      "kruk",
      "Wiem. On też to wie. Proszę posłuchać, mówi o pani."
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
      "Dwa dni. Wszystko słyszałem… i nie mogłem powiedzieć słowa."
     ],
     [
      "kruk",
      "Teraz pan może. Proszę mówić wolno. Mam czas."
     ],
     [
      "zona",
      "Siostra oddziałowa też tu leżała. Przez ten sam słoik."
     ],
     [
      "kruk",
      "I przez nasze czekanie na wynik. Antytoksynę podaje się przy podejrzeniu. Nie wtedy, gdy laboratorium się zgodzi."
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
      "Dwa dni. A on tych dwóch dni nie miał."
     ],
     [
      "lis",
      "Siostra oddziałowa dostała antytoksynę po czterech godzinach. Będzie żyła."
     ],
     [
      "kruk",
      "Tak. Bo przy niej już wiedzieliśmy, czym się kończy czekanie."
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
  "kruk": "Kruk ogląda nie kartę psychiatryczną, tylko zapis tętna z karetki: raz sto czterdzieści, raz pięćdziesiąt, bez powodu. Kruk: „Tętno sto czterdzieści, za chwilę pięćdziesiąt. Bez powodu. Psychoza świetnie tłumaczy urojenia. Niech mi teraz ktoś wytłumaczy to tętno. Poczekam.”",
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
      "t": "(patrzy obok ciebie) Oni to nagrywają. Mówiłam już. Zabierzcie stąd te twarze.",
      "op": [
       {
        "t": "Maju, wiesz, jaki dziś dzień?",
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
        "t": "Nad czym ostatnio pracowałaś?",
        "do": "uczelnia"
       }
      ]
     },
     "dzien": {
      "t": "Dzień… (milczy pół minuty) Mówiłam już. Przecież mówiłam. Mówiłam?",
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
      "t": "Ołtarz odnawiałam. Święty miał popękaną twarz i ja… ja to umiem naprawić. Umiałam. (milknie)",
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
      "t": "(patrzy na ekran bez zrozumienia) To we mnie? Podmienili mnie."
     },
     "usta": {
      "t": "(nie odpowiada; ruchy ust trwają dalej)"
     }
    },
    "domysl": "Nie wiem. Mamy zapytajcie. Mama zawsze wie."
   },
   "matka": {
    "n": "Elżbieta Rybak",
    "rola": "matka, 51 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Osiem dni temu usłyszałam: schizofrenia, proszę się z tym pogodzić. Nie pogodzę się. Ja znam swoje dziecko. To nie jest ona.",
      "op": [
       {
        "t": "Jak to się zaczęło?",
        "do": "poczatek"
       },
       {
        "t": "Miała wcześniej kłopoty psychiczne?",
        "do": "wczesniej"
       },
       {
        "t": "Bolało ją coś w ostatnich miesiącach?",
        "do": "brzuch"
       },
       {
        "t": "Chorowała na coś ostatnio?",
        "do": "infekcje"
       }
      ]
     },
     "poczatek": {
      "t": "Dwa tygodnie temu zadzwoniła w nocy, że ktoś jej przestawia farby. Potem dzwoniła co noc. Każdego dnia była trochę dalej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "narastanie"
     },
     "wczesniej": {
      "t": "Nigdy. Żadnych leków, żadnych narkotyków, sprawdzali. Uczyła się, śmiała, spóźniała na obiad. Normalna dziewczyna.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zdrowa"
     },
     "brzuch": {
      "t": "(po chwili) Na brzuch narzekała. Tu, na dole. Wiosną była u ginekologa, miała mieć jakieś USG.",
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
      "t": "Nie pamiętam. Chyba przełożyła. Sesję wtedy miała, ważniejsze rzeczy na głowie.",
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
      "t": "(cisza) Ja. Ja zadzwoniłam i odwołałam. Żeby miała spokój przed egzaminami.",
      "op": [
       {
        "t": "Rozumiem. Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "termin"
     },
     "infekcje": {
      "t": "Nie. Ani opryszczki, ani gorączki. Aż do wczoraj.",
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
      "t": "Drgawki? Nikt mi nie powiedział o żadnych drgawkach! (patrzy na Kingę przez szybę)"
     },
     "usg": {
      "t": "Guz? Na jajniku? I to przez to ona… Panie doktorze, ja tę wizytę odwołałam. Ja to zrobiłam.",
      "daje": "termin"
     },
     "brzuch_bol": {
      "t": "Mówiła, że boli. A ja jej na to, że to ze stresu."
     }
    },
    "domysl": "Tego nie wiem. Mogę wrócić do niej? Uspokaja się, jak trzymam ją za rękę."
   },
   "kinga": {
    "n": "Kinga Mazur",
    "rola": "współlokatorka",
    "start": "s",
    "w": {
     "s": {
      "t": "Jestem jej współlokatorką. Mogę do niej wejść? Ona mnie w ogóle pozna?",
      "op": [
       {
        "t": "Co się z nią działo w akademiku?",
        "do": "akademik"
       },
       {
        "t": "Zdarzyło się coś w nocy?",
        "do": "noc"
       },
       {
        "t": "Brała coś? Mnie możesz powiedzieć.",
        "do": "uzywki"
       },
       {
        "t": "Byłyście ostatnio w lesie?",
        "do": "las"
       }
      ]
     },
     "akademik": {
      "t": "Nie spała. Siedziała w nocy przed tym obrazem i coś do niego mówiła. Potem zasłoniła lustro. Myślałam, że jest przemęczona, wszyscy byliśmy przed sesją.",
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
      "t": "Trzy noce przed psychiatrią cała się trzęsła. Sztywna była, ze dwie minuty. A potem nie mogłam jej dobudzić. Nagrałam to. I nikomu nie pokazałam, bo się bałam, że ją zamkną na zawsze. Mam to w telefonie.",
      "op": [
       {
        "t": "Dziękuję. To bardzo ważne.",
        "do": "s"
       }
      ],
      "daje": "noc_drgawki"
     },
     "uzywki": {
      "t": "Nie, naprawdę. Nawet piwa nie piła przed pracą. Mówiła, że nie może sobie pozwolić na drżącą rękę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "las": {
      "t": "Nie, ostatni raz latem. Żadnych kleszczy, nic.",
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
      "t": "To się da wyciąć? I ona… wróci? Taka jak była?"
     },
     "eeg": {
      "t": "Czyli ten film był ważny. Mogłam od razu pokazać.",
      "daje": "noc_drgawki"
     }
    },
    "domysl": "Nie wiem. Ona jest moją najlepszą przyjaciółką, a ja się jej przez te dwa tygodnie bałam."
   },
   "psychiatra": {
    "n": "dr Marian Felde",
    "rola": "psychiatra dyżurny",
    "start": "s",
    "w": {
     "s": {
      "t": "Przysłałem ją, bo coś mi się tu nie zgadza. Pierwszy epizod w tym wieku, owszem, bywa. Ale nie z gorączką. I nie z takim tętnem.",
      "op": [
       {
        "t": "Jak reagowała na leki?",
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
      "t": "Zero poprawy, a robiła się coraz sztywniejsza. Odstawiłem. I nie wrócę do nich, dopóki ktoś nie wykluczy zapalenia mózgu.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "leki_bez"
     },
     "niepokoj": {
      "t": "Te ruchy ust. To nie od leków, bo zaczęły się przed pierwszą tabletką. I jeszcze jedno: ona naprawdę nie pamięta, że godzinę temu jadła obiad.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "usta"
     },
     "toks": {
      "t": "Tak, przy przyjęciu. Czysto. Żadnych dopalaczy, amfetaminy, nic.",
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
      "t": "Przeciwciała. Czyli osiem dni trzymałem na psychiatrii dziewczynę z zapaleniem mózgu. Opiszę to. Żeby następna nie czekała."
     },
     "noc_drgawki": {
      "t": "Miała napad drgawek przed przyjęciem? Gdybym wiedział, nie dałbym jej neuroleptyku."
     }
    },
    "domysl": "Na to nie odpowiem, nie wiem. Wiem, że u mnie nie powinna była leżeć ani dnia dłużej."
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
    "pom": true,
    "brak": {
     "img": "er_young_f",
     "d": [
      [
       "tekst",
       "Pierwszy wieczór leczenia."
      ],
      [
       "nowicka",
       "Opryszczki jeszcze nie wykluczyliśmy. A acyklowiru nikt nie zlecił."
      ],
      [
       "kruk",
       "A jeśli to jednak opryszczka?"
      ],
      [
       "nowicka",
       "To tracimy czas. Podaję, do wyniku."
      ],
      [
       "tekst",
       "Wynik jest ujemny. Lek można odstawić."
      ]
     ]
    },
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
    "m": "Napisano „psychoza” i wszystkim ulżyło. A tętno skacze jej samo i usta ruszają się same. Tego się nie wymyśla. To choruje mózg."
   },
   {
    "wym": [
     "brzuch_bol"
    ],
    "t": "Kruk ogląda w szufladzie dyżurki nieodebrane skierowania. Połowa dotyczy badań, które nic by nie zmieniły. Połowa nie.",
    "m": "Mózg choruje, ale powód może siedzieć gdzie indziej. Od wiosny boli ją podbrzusze. Kto to sprawdził? Tak myślałem."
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
      "Skończyłam mu twarz w maju. Pierwsze tygodnie malowałam po dziesięć minut dziennie. Potem zasypiałam przy sztaludze."
     ],
     [
      "kruk",
      "A ręka?"
     ],
     [
      "matka",
      "Pewna. A ja ciągle myślę o tamtej wizycie. O tym, że podniosłam słuchawkę i ją odwołałam."
     ],
     [
      "kruk",
      "To niech pani pamięta i to, że przez osiem dni jako jedyna mówiła pani, że to nie psychiatria. I miała pani rację."
     ],
     [
      "pacjentka",
      "Kinga mi powiedziała o tym filmie. Bała się, że ją znienawidzę."
     ],
     [
      "kruk",
      "A pani?"
     ],
     [
      "pacjentka",
      "Kazałam jej go sobie pokazać. Ja nic z tego nie pamiętam. A chcę wiedzieć, co się ze mną działo."
     ],
     [
      "kruk",
      "Dobrze, że pani zapytała. Pokażę pani też naszą dokumentację. Całą."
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
      "Mówi, czyta, wszystkich poznaje. Tylko na studia już nie wróci."
     ],
     [
      "kruk",
      "Mózg goi się długo. A my zaczęliśmy za późno."
     ],
     [
      "psychiatra",
      "Osiem dni u mnie leżała. Gdybyśmy wcześniej zbadali przeciwciała…"
     ],
     [
      "kruk",
      "Pan ją przynajmniej przysłał. Większość nie przysyła. Niech pan to opisze, tak żeby inni przeczytali."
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
      "Dwadzieścia trzy lata. I rozpoznanie, które do niej nie pasowało."
     ],
     [
      "kruk",
      "Nie pasowało od pierwszego dnia. Tylko nikomu nie przeszkadzało."
     ],
     [
      "nowicka",
      "Pan od początku mówił o tym tętnie."
     ],
     [
      "kruk",
      "Mówiłem. Przez cztery dni mówiłem i na tym się skończyło. Niech pani siada. Napiszemy, co trzeba zmienić w przyjęciach z psychiatrii. Dziś."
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
  "kruk": "Kruk podaje Kacprowi kubek z wodą i patrzy nie na ręce, tylko na kącik ust. Kruk: „Szkoła napisała: przychodzi po alkoholu. Od roku drży mu ręka, przez cały dzień, i ślina zbiera się w kąciku ust. Czy ktoś go zbadał, zanim go ukarał?”",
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
      "t": "Nie piłem. Mówię od razu, bo i tak pan zapyta. Wszyscy pytają.",
      "op": [
       {
        "t": "Wierzę panu. Kiedy ręce zaczęły drżeć?",
        "do": "rece"
       },
       {
        "t": "A jak z jedzeniem?",
        "do": "jedzenie"
       },
       {
        "t": "Mama mówi, że pan wybucha.",
        "do": "zlosc"
       },
       {
        "t": "Czego nie może pan już zrobić w warsztacie?",
        "do": "warsztat"
       }
      ]
     },
     "rece": {
      "t": "Od zeszłej zimy. Najpierw tylko przy włosie, to taka sprężynka, cieńsza od rzęsy. A teraz guzika nie zapnę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "jedzenie": {
      "t": "Normalnie. Biorę talerz do siebie.",
      "op": [
       {
        "t": "Dlaczego je pan sam?",
        "do": "sam"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "sam": {
      "t": "Bo się krztuszę. Zupą, chlebem, czasem własną śliną. Mama by patrzyła. Nie chcę, żeby patrzyła.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "krztusi"
     },
     "zlosc": {
      "t": "To nie jestem ja. To przychodzi i nie umiem tego zatrzymać. Rzuciłem budzikiem, a potem godzinę zbierałem sprężynki i nie mogłem złapać ani jednej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "warsztat": {
      "t": "Wskazówka sekundowa. Nasadza się ją jednym ruchem. Majster mówi: nie oddychaj. No to nie oddycham. A ona i tak tańczy.",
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
      "t": "Obrączka? Mama mówiła, że mam oczy po dziadku. Ze złotem."
     },
     "alko": {
      "t": "Zero. Mogę dostać to na papierze? Chcę pokazać mamie."
     },
     "brat": {
      "t": "Bartek. Siedemnaście lat miał. U nas się o nim nie mówi, bo mama wtedy wychodzi z pokoju."
     }
    },
    "domysl": "Nie wiem. Niech pan mi powie, jak pan będzie wiedział. Tylko mnie, najpierw."
   },
   "matka": {
    "n": "Renata Dudek",
    "rola": "matka, 46 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Przeszukuję mu plecak. Wącham kurtkę. Nic nie znajduję, a on przewraca się o próg i krzyczy na mnie. Co ja mam myśleć?",
      "op": [
       {
        "t": "Miał ktoś w rodzinie drżenie rąk albo otępienie?",
        "do": "rodzina"
       },
       {
        "t": "Badano mu kiedyś wątrobę?",
        "do": "watroba"
       },
       {
        "t": "Ma rodzeństwo?",
        "do": "rodzenstwo"
       }
      ]
     },
     "rodzina": {
      "t": "Nie. My zdrowi, rodzice też. Dziadek męża po dziewięćdziesiątce sam nawlekał igłę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "rodzice"
     },
     "watroba": {
      "t": "(odwraca wzrok) Coś mu wychodziło, w podstawówce. Podwyższone. Pani doktor mówiła, że po wirusie i że przejdzie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "rodzenstwo": {
      "t": "Hanię. Czternaście lat. Zdrowa jak ryba.",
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
      "t": "Znowu wątroba? Nie. Błagam, tylko nie wątroba. Bartek też miał wątrobę. Mój starszy. Siedemnaście lat. Dwa tygodnie i koniec. Nikt nam nie powiedział, od czego.",
      "daje": "brat"
     },
     "kf": {
      "t": "Miedź? I to się dziedziczy? To Bartek… Mój starszy syn umarł na wątrobę. Siedemnaście lat miał.",
      "daje": "brat"
     },
     "alko": {
      "t": "Czyli mówił prawdę. A ja mu kurtkę wąchałam."
     },
     "siostra": {
      "t": "Hania też? Przywiozę ją. Dziś, zaraz. Tylko powiedzcie, na które piętro."
     }
    },
    "domysl": "Nie wiem. Myślałam, że dorasta. Potem, że to koledzy. Teraz się boję myśleć."
   },
   "majster": {
    "n": "Edward Pilch",
    "rola": "zegarmistrz, 68 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Pilch, zegarmistrz. Uczę go od dwóch lat. Rękę miał lepszą niż ja w jego wieku. I niech mi nikt nie mówi, że to wódka.",
      "op": [
       {
        "t": "Skąd ma pan pewność, że nie pije?",
        "do": "pewnosc"
       },
       {
        "t": "Kiedy zaczęły się pomyłki?",
        "do": "pomylki"
       },
       {
        "t": "Zauważył pan coś jeszcze?",
        "do": "inne"
       }
      ]
     },
     "pewnosc": {
      "t": "Ramię w ramię siedzimy, przy jednej lampie. Ja wiem, co on jadł na śniadanie. Alkoholu nie czułem ani razu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "trzezwy"
     },
     "pomylki": {
      "t": "Mam zeszyt, zapisuję każdą naprawę. Pierwszą pomyłkę zrobił w listopadzie zeszłego roku. Potem dwie w miesiącu. Teraz dziesięć. Nie pokazywałem mu tego.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "rok"
     },
     "inne": {
      "t": "Przyciska łokieć do żeber, żeby uspokoić rękę. I wyciera usta, ciągle. Myśli, że nie widzę. To mu podsuwam chusteczki i też udaję.",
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
      "t": "Czyli nie guz. No, to już coś. Mogę mu powiedzieć, że stołek na niego czeka?"
     },
     "spirala": {
      "t": "Równe zęby, jak w kole. To nie jest pijana ręka, panie doktorze."
     }
    },
    "domysl": "Nie wiem. Niech pan go zapyta, jak nie będzie matki."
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
    "pom": true,
    "brak": {
     "img": "scene_kitchen",
     "d": [
      [
       "tekst",
       "Kilka dni po wypisie. Telefon z kuchni państwa Dudków."
      ],
      [
       "matka",
       "Wątróbkę mu usmażyłam! Na wzmocnienie."
      ],
      [
       "kruk",
       "Niech on to odłoży. W wątróbce jest najwięcej miedzi. Powinniśmy byli to pani powiedzieć przed wypisem. Doktor Nowicka zaraz podyktuje listę."
      ]
     ]
    },
    "wyj": "Bez wątróbki, orzechów nerkowca, skorupiaków, grzybów i kakao. Bez suplementów z miedzią."
   },
   {
    "id": "rodzina",
    "t": "Zbadać młodszą siostrę, rodziców i kuzynów",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Dzień wypisu. Młodsza siostra czeka na krześle i czyta."
      ],
      [
       "matka",
       "Hania? Ale Hania jest zdrowa. Nic jej nie dolega."
      ],
      [
       "kruk",
       "O Kacprze też pani tak mówiła. Nikt jej nie zapisał na badania. Zapisuję ją teraz."
      ]
     ]
    },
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
    "maly": true,
    "skutek": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Tydzień później."
      ],
      [
       "matka",
       "Wezwanie na odwyk przyszło! On nie pije, panie docencie!"
      ],
      [
       "kruk",
       "Nie pije. Wiedzieliśmy o tym i mimo to wysłaliśmy skierowanie. Odwołuję. I przeproszę go osobiście."
      ]
     ]
    },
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
    "m": "Ręce ogląda neurolog, wątrobę hepatolog, a całego chłopaka nikt. Coś się w nim odkłada. I w wątrobie, i w mózgu. Co?"
   },
   {
    "wym": [
     "brat"
    ],
    "t": "Na tablicy ogłoszeń wisi drzewo genealogiczne z konkursu dla dzieci personelu. Jedna gałąź jest ucięta w pół.",
    "m": "Dwóch synów z chorą wątrobą, rodzice zdrowi. Więc nie dziedziczne? Komuś należy się poprawka z biologii. I przypominam, że oni mają jeszcze córkę."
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
      "Powoli. Nie śpiesz się."
     ],
     [
      "pacjent",
      "Mam."
     ],
     [
      "majster",
      "Siedzi. Za pierwszym razem, panie docencie."
     ],
     [
      "kruk",
      "Widzę. Czekałem dziesięć miesięcy, żeby to zobaczyć."
     ],
     [
      "pacjent",
      "Szkoła przysłała przeprosiny. Mama powiesiła je na lodówce."
     ],
     [
      "matka",
      "Hania bierze leki od lutego. Nic jej nie jest. I pierwszy raz wiem dlaczego."
     ],
     [
      "kruk",
      "Bartkowi nikt nie spojrzał w oczy. Kacprowi tak. Hania zdążyła, zanim cokolwiek zaczęło ją boleć."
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
      "Stołek trzymam. Powiedziałem mu, że trzymam."
     ],
     [
      "pacjent",
      "Zegary… słyszę. Dobrze… słyszę."
     ],
     [
      "kruk",
      "Wszyscy patrzyli mu na ręce. Trzeba było poświecić w oczy. Mieliśmy na to rok."
     ],
     [
      "majster",
      "A teraz?"
     ],
     [
      "kruk",
      "Teraz się leczy. I siostra się leczy. Mało. Ale jego brat nie miał nawet tego."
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
      "Dziewiętnaście lat miał. Jego brat siedemnaście."
     ],
     [
      "kruk",
      "I matka dwa razy usłyszała, że nie wiadomo, od czego."
     ],
     [
      "lis",
      "Teraz wiadomo."
     ],
     [
      "kruk",
      "Więc niech pani do niej zadzwoni i umówi dziewczynkę. Dzisiaj. Płakać można potem."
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
  "kruk": "Kruk gasi światło w gabinecie, liczy do pięciu i zapala. Patrzy tylko na oczy pacjentki. Kruk: „Migrenę zna pani od dwudziestu lat. Proszę mi ją opisać. A teraz ten ból. No właśnie. Pani wie, że to coś innego.”",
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
      "t": "Migrena, mam ją od liceum. Zwykle zastrzyk wystarcza. Jutro od siódmej czeszę trzy panny młode, nie mogę się teraz położyć.",
      "op": [
       {
        "t": "Boli tak samo jak zawsze?",
        "do": "taki"
       },
       {
        "t": "Od kiedy boli? Odpuszcza na chwilę?",
        "do": "przerwy"
       },
       {
        "t": "A oczy? Coś się z nimi działo?",
        "do": "oczy"
       },
       {
        "t": "Robiła pani coś z karkiem w tym tygodniu?",
        "do": "karkiem"
       }
      ]
     },
     "taki": {
      "t": "Nie. Zwykle mnie mdli i sen pomaga. A teraz się budzę i boli dalej. I ciągnie od szyi, tędy, pod szczękę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "inny"
     },
     "przerwy": {
      "t": "Od środy. Rosło parę godzin i zostało. Ani na chwilę. Oko nie łzawi, nos czysty, jeśli o to pan pyta.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "ciagly"
     },
     "oczy": {
      "t": "Klientka mi wczoraj powiedziała, że jedno mam mniejsze. Zaśmiałam się. Potem w lustrze zobaczyłam, że ma rację.",
      "op": [
       {
        "t": "Czy wzrok panią na chwilę zawiódł?",
        "do": "ciemno"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "ciemno": {
      "t": "Wczoraj, z suszarką w ręku. Lewe oko mi zgasło, jakby ktoś zaciągnął zasłonę. Na parę minut. Dokończyłam czesanie. Mężowi nie powiedziałam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "oko"
     },
     "karkiem": {
      "t": "Nie. No, byłam się rozluźnić. Mąż mi to dał w prezencie, nie chcę, żeby myślał… nic takiego.",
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
      "t": "Czyli naprawdę jest mniejsze. Cały dzień patrzę w lustro i widzę tylko klientki."
     },
     "nastawil": {
      "t": "Chrupnęło i zrobiło mi się ciemno. Igor się przestraszył, więc powiedziałam, że nic mi nie jest. Szkoda mi go było."
     },
     "angio": {
      "t": "Tętnica? Czyli ja z tym trzy dni pracowałam. Mogę teraz dostać udaru? Tak po prostu?"
     }
    },
    "domysl": "Nie wiem. Możemy przygasić to światło?"
   },
   "maz": {
    "n": "Adam Sawicki",
    "rola": "mąż, 41 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Powiedziałem, że albo jedzie, albo dzwonię po karetkę. Całą drogę trzymała się za szyję i mówiła, że przesadzam.",
      "op": [
       {
        "t": "Co robiła dzień przed tym, jak zaczęło boleć?",
        "do": "dzien"
       },
       {
        "t": "Mówiła o czymś jeszcze?",
        "do": "jeszcze"
       },
       {
        "t": "Jakie leki bierze żona?",
        "do": "leki"
       }
      ]
     },
     "dzien": {
      "t": "We wtorek była na masażu. Karnet ode mnie, na urodziny. W środę rano wstała i już ją bolało.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "masaz"
     },
     "jeszcze": {
      "t": "Obudziła mnie w nocy i kazała mi przyłożyć ucho do swojego. Mówi, że jej szumi, równo z sercem. Ja nic nie słyszałem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "szum"
     },
     "leki": {
      "t": "Te na migrenę, jak ją boli. No i antykoncepcyjne, od lat.",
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
      "t": "Nie widziałaś na oko? I mnie nie powiedziałaś."
     },
     "angio": {
      "t": "To ja jej kupiłem ten karnet. Panie doktorze, to ja go kupiłem."
     }
    },
    "domysl": "Nie wiem. Ona zawsze mówi, że nic jej nie jest. Ja już nie umiem poznać, kiedy kłamie."
   },
   "masazysta": {
    "n": "Igor Kos",
    "rola": "masażysta, 33 lata (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Tak, była we wtorek. Zwykły masaż. A co, coś nie tak?",
      "op": [
       {
        "t": "Poruszał pan jej głową?",
        "do": "glowa"
       },
       {
        "t": "Jak się czuła zaraz po masażu?",
        "do": "po"
       }
      ]
     },
     "glowa": {
      "t": "Trochę. Jak to przy karku. A dlaczego szpital o to pyta?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "po": {
      "t": "Dobrze. Zbladła trochę, dałem jej wody. Posiedziała i poszła.",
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
      "t": "Oko? Od karku? (długo milczy) Skręciłem jej głowę. Mocniej, na raz. W internecie widziałem. Chrupnęło i zrobiła się biała jak ściana. Ja nie jestem fizjoterapeutą. Weekendowy kurs mam.",
      "daje": "nastawil"
     },
     "masaz": {
      "t": "Dobra, powiem. Kark jej nastawiłem. Jednym ruchem. Chrupnęło, zbladła, usiadła. Myślałem, że tak ma być.",
      "daje": "nastawil"
     },
     "angio": {
      "t": "O Boże. Czy ona będzie żyła? Ja już nikogo nie dotknę."
     }
    },
    "domysl": "Nie wiem. Ja jestem po kursie, nie po studiach."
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
    "pom": true,
    "brak": {
     "img": "er_mid_f",
     "d": [
      [
       "tekst",
       "Pierwsza noc. Zwykła sala na końcu korytarza."
      ],
      [
       "maz",
       "Siedzę i patrzę, czy się równo uśmiecha. Bo nikt inny nie patrzy."
      ],
      [
       "kruk",
       "Robi pan to, co powinien robić oddział udarowy. Nie zleciliśmy go. Przenosimy żonę teraz. A pan idzie spać."
      ],
      [
       "tekst",
       "Na oddziale udarowym ktoś zagląda do niej przez całą noc. Mija spokojnie."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Ból często wyprzedza udar. Te dni trzeba spędzić tam, gdzie ktoś zauważy pierwszą minutę."
   },
   {
    "id": "szyjazakaz",
    "t": "Żadnych manipulacji szyi, kontrola naczyń",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_szy",
     "d": [
      [
       "tekst",
       "Tydzień po wypisie. Salon jeszcze zamknięty."
      ],
      [
       "maz",
       "Kupiłem jej karnet na masaż! Na szyję, taki porządny."
      ],
      [
       "kruk",
       "Nie. W wypisie powinno być dużymi literami: szyi nie ruszać. Nie ma. To nasz błąd, nie pański."
      ],
      [
       "pacjentka",
       "Niech pan to dopisze, proszę. I powie mi pan, czy mogę się w nocy obracać."
      ]
     ]
    },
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
    "m": "Powieka opadła, źrenica się zwęziła, a oko zdrowe. Nerw do tego oka biegnie przez szyję, tuż przy tętnicy. A szyja ją boli od środy. Niech to ktoś wreszcie połączy."
   },
   {
    "wym": [
     "masaz",
     "inny"
    ],
    "t": "Kruk odkręca termos jednym szarpnięciem. Coś chrupie, a kawa cieknie między ściankami, choć z zewnątrz termos jest cały.",
    "m": "Na szyi nie ma nawet siniaka, więc uznaliście, że nic się nie stało. Tętnica pęka od środka. Kto jej skręcał kark dzień przed bólem?"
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
      "Proszę nie ruszać głową. Ja teraz każdemu to mówię i nikt nie wie dlaczego."
     ],
     [
      "kruk",
      "Ja wiem."
     ],
     [
      "maz",
      "Zakazałem sobie prezentów. W tym roku dostała kwiaty."
     ],
     [
      "pacjentka",
      "Ta klientka, co mi powiedziała o oku, była tu wczoraj. Nie wzięłam od niej pieniędzy."
     ],
     [
      "kruk",
      "Słusznie. Zauważyła to przed dwoma lekarzami."
     ],
     [
      "pacjentka",
      "Skracamy z boku?"
     ],
     [
      "kruk",
      "Pani decyduje. Ja się nie ruszam."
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
      "Lewą… też… się da. Krzywo. Ale się da."
     ],
     [
      "maz",
      "Co tydzień mnie strzyże. Już nie bardzo ma co."
     ],
     [
      "kruk",
      "Od środy miała pani jedną źrenicę węższą. W papierach stało „migrena” i nikt nie spojrzał pani w oczy."
     ],
     [
      "maz",
      "A pan?"
     ],
     [
      "kruk",
      "Ja za późno. Przyjdę w sobotę. Mnie też trzeba ostrzyc."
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
      "To ja napisałam „migrena”. Na samej górze. Drukowanymi."
     ],
     [
      "kruk",
      "Przepisała pani. Ktoś wcześniej napisał, a reszta przepisywała. Ja to podpisałem."
     ],
     [
      "nowicka",
      "Kto dzwoni?"
     ],
     [
      "kruk",
      "Masażysta. Co godzinę pyta, czy się obudziła. Ja odbiorę."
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
  "kruk": "Kruk nie pochyla się, żeby powąchać. Podnosi pasek od spodni pacjenta i liczy dziurki. Kruk: „Trzy nowe dziurki w pasku, wycięte nożem. Schudł, i to szybko. A w karcie ktoś napisał: pijany. Od kogo z państwa czuć tu alkohol? Bo nie od niego.”",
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
      "t": "Czwórka czeka… już trzeci raz wołają. Gdzie są moje noże? Ktoś mi zabrał noże.",
      "op": [
       {
        "t": "Panie Robercie, wie pan, gdzie pan jest?",
        "do": "gdzie"
       },
       {
        "t": "Jadł pan coś dzisiaj?",
        "do": "jadl"
       },
       {
        "t": "Jak pan mnie widzi?",
        "do": "widzi"
       }
      ]
     },
     "gdzie": {
      "t": "W kuchni. Nie. Szedłem na przystanek i nie wiedziałem, na który.",
      "op": [
       {
        "t": "Dobrze. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     },
     "jadl": {
      "t": "Próbowałem. Kucharz zawsze próbuje. A potem idę na zaplecze. Nie mówcie nikomu.",
      "op": [
       {
        "t": "Dobrze. Jeszcze jedno pytanie.",
        "do": "s"
       }
      ]
     },
     "widzi": {
      "t": "Jest was dwóch. Teraz jeden. Tak jest lepiej.",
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
      "t": "To stare. To z kuchni. Izie proszę nie mówić, że pan widział."
     },
     "pasek": {
      "t": "Trzy dziurki. Całe życie byłem gruby. A teraz mówią mi, że dobrze wyglądam."
     }
    },
    "domysl": "Nie wiem… Miałem coś zrobić. Coś ważnego miałem zrobić."
   },
   "zona": {
    "n": "Izabela Mazurek",
    "rola": "żona, 43 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Kto to napisał? „Pijany”. Jego ojciec zapił się na śmierć. Wie pan, co to słowo znaczy w naszym domu?",
      "op": [
       {
        "t": "Muszę zapytać wprost: czy mąż pije?",
        "do": "pije"
       },
       {
        "t": "Od kiedy tak się zatacza?",
        "do": "kiedy"
       },
       {
        "t": "Był ostatnio w szpitalu?",
        "do": "operacja"
       },
       {
        "t": "A jak je?",
        "do": "je"
       }
      ]
     },
     "pije": {
      "t": "Nie. Dwadzieścia lat, ani kropli. Jak trzeba spróbować sosu na winie, woła kogoś innego.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "niepije"
     },
     "kiedy": {
      "t": "Od wtorku. Najpierw mu się dwoiło, potem zaczął o framugi zahaczać. Z dnia na dzień gorzej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "narasta"
     },
     "operacja": {
      "t": "Nie. W sanatorium był. Dwa tygodnie. Proszę mnie o to nie pytać. Obiecałam mu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "je": {
      "t": "Prawie nic. A co zje, to zaraz zwraca. Od miesiąca. Odkręca wodę, żebym nie słyszała.",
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
      "t": "No dobrze. Nie było sanatorium. Żołądek mu zoperowali, siedem tygodni temu, prywatnie. Kucharz, który nie może jeść. Wstydził się. Kazał mi przysiąc, że nikomu nie powiem.",
      "daje": "operacja"
     },
     "pasek": {
      "t": "On z tych dziurek taki dumny był… Miał operację, panie doktorze. Zmniejszenie żołądka. Tylko nie mówcie w restauracji.",
      "daje": "operacja"
     },
     "alko": {
      "t": "Zero. Chodźmy do niego. Niech mu to ktoś powie na głos."
     }
    },
    "domysl": "Nie wiem. Niech pan go po prostu zbada. Nikt go jeszcze dzisiaj nie zbadał."
   },
   "chirurg": {
    "n": "dr Lena Orłowska",
    "rola": "chirurg bariatryczny (telefon)",
    "start": "s",
    "w": {
     "s": {
      "t": "Orłowska, słucham. Mazurek? Pamiętam, zabieg bez powikłań. Czemu pan dzwoni w środku nocy?",
      "op": [
       {
        "t": "Zgłosił się na kontrolę?",
        "do": "kontrola"
       },
       {
        "t": "Czym grożą wymioty po takiej operacji?",
        "do": "boi"
       }
      ]
     },
     "kontrola": {
      "t": "Nie przyszedł. Dzwoniliśmy dwa razy. Mówił, że czuje się świetnie i nie ma czasu. Witaminy miał brać codziennie. Rozumiem, że nie bierze.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie.",
        "do": "s"
       }
      ],
      "daje": "witaminy"
     },
     "boi": {
      "t": "Zwężenia zespolenia. I niedoborów. Przy wymiotach pierwsza kończy się tiamina. A bez niej mózg nie spali cukru.",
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
      "t": "Od miesiąca? I nikt do mnie nie zadzwonił?! Tiamina, zanim odłożę słuchawkę. Nie po badaniach. Teraz!"
     },
     "galki": {
      "t": "Oczy, chód i splątanie po operacji żołądka? Pan już wie, co to jest. Niech pan nie czeka na mnie."
     },
     "operacja": {
      "t": "Tak, to ja go operowałam. Na kontrolę nie przyszedł. A witaminy, jak widzę, leżą w szufladzie.",
      "daje": "witaminy"
     }
    },
    "domysl": "Na to nie odpowiem przez telefon. Niech pan zapyta, ile razy dziennie wymiotuje."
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
    "pom": true,
    "brak": {
     "img": "er_mid_m",
     "d": [
      [
       "tekst",
       "Drugi dzień leczenia."
      ],
      [
       "nowicka",
       "Tiamina leci. A magnezu i reszty witamin nikt nie zlecił."
      ],
      [
       "kruk",
       "Bez magnezu tiamina nie zadziała. Podłączyć, teraz."
      ],
      [
       "tekst",
       "Kroplówkę uzupełniono. Poprawa przyszła, tylko później, niż mogła."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Bez magnezu tiamina nie działa jak trzeba."
   },
   {
    "id": "chirurgia",
    "t": "Kontrola u chirurga i tiamina także po wypisie",
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Dzień wypisu."
      ],
      [
       "zona",
       "A kiedy mamy przyjść? I co z tymi wymiotami? Bo tu nic nie jest napisane."
      ],
      [
       "kruk",
       "Bo nikt o tym nie pomyślał. Proszę usiąść. Tiamina zostaje, a do chirurga dzwonię przy państwu."
      ],
      [
       "chirurg",
       "Niech przyjdzie w tym tygodniu. Dopilnuję go."
      ]
     ]
    },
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
    "m": "Żona mówi, że je. Je. A potem wszystko zwraca, od miesiąca, po operacji, o której nikt nam nie powiedział. Czego mu już brakuje?"
   },
   {
    "wym": [
     "galki",
     "chwieje"
    ],
    "t": "Salowa podgrzewa zupę na kuchence w dyżurce. Gaz odkręcony na pełno, płomień i tak gaśnie.",
    "m": "Splątany, słaby, więc każdy chce mu podać glukozę. A bez jednej witaminy ta glukoza zrobi mu krzywdę. Najpierw witamina. Która?"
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
      "Pół miseczki. Tyle mi teraz wystarcza. I zostaje."
     ],
     [
      "zona",
      "Powiedział chłopakom w kuchni. Sam, na odprawie. Nikt się nie śmiał."
     ],
     [
      "pacjent",
      "Danie dnia dla pana docenta. Mała porcja."
     ],
     [
      "kruk",
      "Dziękuję. Pamięta pan tamtą noc?"
     ],
     [
      "zona",
      "On nie. Ja pamiętam to słowo w karcie."
     ],
     [
      "kruk",
      "Karta wisi w dyżurce. Każdy nowy lekarz ją czyta, zanim kogoś odeśle."
     ],
     [
      "pacjent",
      "Niech pan je, bo wystygnie."
     ],
     [
      "kruk",
      "Dobre. Naprawdę dobre."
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
      "Codziennie rano mnie pyta, kim był ten pan w fartuchu."
     ],
     [
      "kruk",
      "Oczy wróciły w jeden dzień. Pamięć już nie. Czekaliśmy na wyniki, na które nie wolno było czekać."
     ],
     [
      "zona",
      "Zapisać mu coś na kartce?"
     ],
     [
      "kruk",
      "Że od dwudziestu lat nie pije. To niech wie."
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
      "To ja powiedziałem: niech się wyśpi."
     ],
     [
      "kruk",
      "Słyszałem. I nic nie powiedziałem."
     ],
     [
      "zielinski",
      "Jedna ampułka. W szufladzie leżała."
     ],
     [
      "kruk",
      "Niech pan weźmie gumkę i zetrze to słowo z karty. A potem powie żonie, że mąż był trzeźwy. Musi to usłyszeć od pana."
     ]
    ]
   }
  }
 },
 "bor": {
  "id": "bor",
  "tytul": "Sezon na kurki",
  "sub": "emerytowany listonosz przestał się uśmiechać, a w nocy chodzi po ścianach z bólu",
  "dz": "neuroborelioza",
  "poziom": 3,
  "pacjent": {
   "n": "Stanisław Gajda",
   "wiek": 67,
   "img": "er_bor"
  },
  "intro": "Środa, wczesny ranek, koniec września. Stanisława Gajdę (67 lat), emerytowanego listonosza, przywiozła żona. Od trzech tygodni ból pleców nie daje mu spać. Od dwóch dni herbata wylewa mu się z ust. W przychodni usłyszał: korzonki i nerwy.",
  "kruk": "Kruk opowiada pacjentowi dowcip o listonoszu i psie. Dowcip jest dobry. Pan Stanisław mówi „świetne” z twarzą jak maska. Kruk: „Opowiedziałem panu dowcip i pan się zaśmiał. Samym głosem. Twarz panu ani drgnęła, po obu stronach. Trzy tygodnie leczą mu kręgosłup. Kto z państwa na niego spojrzał?”",
  "dowody": {
   "plecy": {
    "t": "Od trzech tygodni palący ból pleców, najgorszy w nocy",
    "src": "objaw",
    "obj": "bole_korzeniowe",
    "start": true,
    "za": [
     "neuroborelioza",
     "rwa_kulszowa"
    ]
   },
   "herbata": {
    "t": "Od dwóch dni picie wycieka mu z obu kącików ust",
    "src": "objaw",
    "obj": "porazenie_twarzowe",
    "start": true,
    "za": [
     "neuroborelioza",
     "porazenie_bella"
    ]
   },
   "zmeczony": {
    "t": "Od lata zmęczony, latem kilka dni gorączki",
    "src": "objaw",
    "obj": "oslabienie_ogolne",
    "start": true,
    "za": [
     "neuroborelioza"
    ]
   },
   "twarz": {
    "t": "Obie połowy twarzy porażone obwodowo",
    "src": "badanie przy łóżku",
    "obj": "porazenie_twarzowe_obustronne",
    "za": [
     "neuroborelioza",
     "guillain_barre"
    ],
    "pr": [
     "porazenie_bella",
     "udar_pnia",
     "rwa_kulszowa"
    ]
   },
   "wedruje": {
    "t": "Ból wędruje: raz łopatka, raz biodro, raz pod żebrami",
    "src": "rozmowa: pacjent",
    "obj": "bole_korzeniowe",
    "za": [
     "neuroborelioza"
    ],
    "pr": [
     "rwa_kulszowa"
    ]
   },
   "odruchy": {
    "t": "Odruchy skokowe prawidłowe po obu stronach",
    "src": "badanie przy łóżku",
    "pr": [
     "guillain_barre"
    ]
   },
   "stale": {
    "t": "Twarz jest tak samo słaba rano i wieczorem, odpoczynek nic nie daje",
    "src": "rozmowa: żona",
    "pr": [
     "miastenia"
    ]
   },
   "plama": {
    "t": "W lipcu na łydce miał czerwony krąg, który rósł przez trzy tygodnie",
    "src": "rozmowa: żona",
    "obj": "rumien_wedrujacy",
    "za": [
     "neuroborelioza"
    ]
   },
   "las": {
    "t": "Od czerwca prawie codziennie w lesie na grzybach",
    "src": "rozmowa: leśniczy",
    "za": [
     "neuroborelioza"
    ]
   },
   "kleszcze": {
    "t": "W tym rewirze kleszczy jest mnóstwo, a pan Stanisław chodzi w krótkich spodniach",
    "src": "rozmowa: leśniczy",
    "za": [
     "neuroborelioza"
    ]
   },
   "masc": {
    "t": "W apteczce maść „na uczulenie”, kupiona w lipcu",
    "src": "wizyta w domu",
    "za": [
     "neuroborelioza"
    ]
   },
   "pies": {
    "t": "Pies dostaje tabletki od kleszczy, pan Stanisław nie ma nic",
    "src": "wizyta w domu",
    "za": [
     "neuroborelioza"
    ]
   },
   "kark": {
    "t": "Kark lekko sztywny",
    "src": "badanie przy łóżku",
    "obj": "sztywnosc_karku",
    "za": [
     "neuroborelioza"
    ]
   },
   "mr": {
    "t": "Rezonans kręgosłupa: bez ucisku korzeni",
    "src": "obrazowanie",
    "pr": [
     "rwa_kulszowa"
    ]
   },
   "tk": {
    "t": "TK głowy: bez krwawienia i bez guza",
    "src": "obrazowanie"
   },
   "plyn": {
    "t": "W płynie limfocyty, około stu komórek w mikrolitrze",
    "src": "badanie płynu",
    "za": [
     "neuroborelioza"
    ],
    "pr": [
     "guillain_barre",
     "porazenie_bella",
     "miastenia"
    ]
   },
   "sero": {
    "t": "Przeciwciała przeciw Borrelia dodatnie, potwierdzone drugim testem",
    "src": "badanie krwi",
    "za": [
     "neuroborelioza"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Stanisław Gajda",
    "rola": "pacjent, 67 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Trzy tygodnie nie śpię, panie doktorze. Plecy mnie palą. A teraz jeszcze herbata mi z ust leci. Wczoraj przy wnuczce.",
      "op": [
       {
        "t": "Gdzie dokładnie boli?",
        "do": "gdzie"
       },
       {
        "t": "Kiedy boli najbardziej?",
        "do": "noc"
       },
       {
        "t": "Miał pan latem coś na skórze?",
        "do": "skora"
       }
      ]
     },
     "gdzie": {
      "t": "Nie wiem, jak to powiedzieć, bo to chodzi. Wczoraj pod łopatką, przedwczoraj w biodrze. Dziś pasem, tędy, pod żebrami. Jakby kto żelazko przyłożył.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wedruje"
     },
     "noc": {
      "t": "W nocy. Wstaję o drugiej i chodzę, od okna do pieca. Janka udaje, że śpi. Wiem, że nie śpi.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "skora": {
      "t": "Uczulenie jakieś. Żona smarowała i zeszło. Przecież nie z tym przyszedłem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "plama": {
      "t": "To na łydce. Aptekarka powiedziała, że od skarpety. Duże było. Ale nie bolało, to po co głowę zawracać."
     },
     "twarz": {
      "t": "Nie uśmiecham się? Cały czas się do państwa uśmiecham. Do wnuczki też się uśmiechałem."
     },
     "kleszcze": {
      "t": "Z psa zbieram co wieczór. Siebie nie oglądam. Kto by tam starego oglądał."
     }
    },
    "domysl": "Nie wiem. Człowiek czterdzieści lat torbę nosił, to myślałem, że mi się należy."
   },
   "zona": {
    "n": "Janina Gajda",
    "rola": "żona, 65 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Myślałam, że się na mnie gniewa. Dwa dni siedział z taką kamienną twarzą. A on po prostu nie może nią ruszyć.",
      "op": [
       {
        "t": "Rano jest choć trochę lepiej?",
        "do": "rano"
       },
       {
        "t": "A latem był zdrowy?",
        "do": "lato"
       },
       {
        "t": "Smarowała go pani czymś?",
        "do": "masc"
       }
      ]
     },
     "rano": {
      "t": "Nie. Rano, wieczór, tak samo. I oka nie domyka. Budzę się w nocy, a on śpi i patrzy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "stale"
     },
     "lato": {
      "t": "W lipcu leżał trzy dni z gorączką. Potem już do siebie nie doszedł. Koszyk przynosił w połowie pusty i siadał na progu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "masc": {
      "t": "Na uczulenie, taką z apteki. Na łydce coś miał. To było w lipcu, dawno zeszło.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "masc": {
      "t": "Było czerwone kółko. Jak moneta, a potem jak talerz, i w środku blade. Trzy tygodnie rosło. Mówiłam, żeby poszedł do lekarza. Powiedział, żebym mu wstydu nie robiła.",
      "daje": "plama"
     },
     "zmeczony": {
      "t": "Bo to się wtedy zaczęło. W lipcu. Miał na łydce czerwone kółko, wielkie jak talerz, w środku blade. Rosło, a potem zniknęło i myślałam, że już dobrze.",
      "daje": "plama"
     },
     "sero": {
      "t": "Od kleszcza. Psu kupuję tabletkę co miesiąc. W kalendarzu mam zapisane."
     }
    },
    "domysl": "Nie wiem. On mi mówi dopiero, jak już nie może wytrzymać."
   },
   "lesniczy": {
    "n": "Marcin Borek",
    "rola": "leśniczy, 45 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Znam go od dziecka. Listy nam nosił, dwanaście kilometrów rowerem. Ostatnio mijałem go i mi nie odkłonił uśmiechem. Zdziwiło mnie to.",
      "op": [
       {
        "t": "Często bywa w lesie?",
        "do": "czesto"
       },
       {
        "t": "Dużo macie w tym roku kleszczy?",
        "do": "duzo"
       }
      ]
     },
     "czesto": {
      "t": "Od czerwca prawie codziennie. O piątej rano jego rower już stoi pod szlabanem. Od tygodnia nie stoi. Dlatego przyjechałem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "las"
     },
     "duzo": {
      "t": "Bardzo. Co drugi dzień zdejmuję jakiegoś z siebie. A on chodzi w sandałach i krótkich spodniach. Mówiłem mu. Śmiał się.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "kleszcze"
     }
    },
    "przedstaw": {
     "plama": {
      "t": "Z bladym środkiem? My to mamy na szkoleniach. Gdybym zobaczył jego nogę, sam bym go zawiózł."
     },
     "twarz": {
      "t": "Po obu stronach. Mój poprzednik miał po jednej. Też od kleszcza, wyszedł z tego."
     }
    },
    "domysl": "Tego nie wiem. Ale jak drzewo choruje, to ja najpierw patrzę, co po nim chodziło."
   }
  },
  "wizyta": {
   "n": "Dom państwa Gajdów",
   "img": "scene_bor",
   "hit": "scene_bor",
   "h": 2,
   "t": "Pani Janina prosi, żeby nie patrzeć na bałagan. W kuchni pachnie suszonymi grzybami. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "apteczka": {
     "n": "apteczka",
     "t": "Między plastrami wymięta maść „na uczulenia”. Paragon z połowy lipca.",
     "daje": "masc"
    },
    "pies": {
     "n": "pies",
     "t": "Bury śpi na dywaniku. Na szyi zawieszka: „tabletka przeciw kleszczom, pierwszy dzień miesiąca”. Dla pana Stanisława zawieszki nie ma.",
     "daje": "pies"
    },
    "kosz": {
     "n": "kosz z kurkami",
     "t": "Świeże kurki, jeszcze z mchem. Zebrane wczoraj, mimo bólu."
    },
    "kalosze": {
     "n": "kalosze",
     "t": "Kalosze czyste, nieużywane. Pani Janina wzdycha: „On woli sandały”."
    },
    "grzyby": {
     "n": "suszone grzyby",
     "t": "Sznury prawdziwków. Całe lato w jednym rzędzie."
    },
    "kalendarz": {
     "n": "kalendarz",
     "t": "Kalendarz bez wpisów. Tylko przy pierwszym dniu miesiąca narysowany pies."
    },
    "okno": {
     "n": "okno",
     "t": "Las zaczyna się dziesięć metrów za płotem."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Czwartek. Pan Stanisław znowu nie spał. Pielęgniarka zakleja mu na noc oko, żeby nie wyschło.",
    "daje": [
     "stale"
    ]
   }
  },
  "zlecenia": {
   "mr": {
    "n": "MR kręgosłupa lędźwiowego",
    "h": 2,
    "t": "Zmiany stosowne do wieku, bez ucisku korzeni. Bólu wędrującego po całych plecach to nie tłumaczy.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_lumbar"
    }
   },
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Bez krwawienia i bez guza.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "lp": {
    "n": "Punkcja lędźwiowa z badaniem płynu",
    "h": 2,
    "t": "Limfocyty, około stu komórek w mikrolitrze. To limfocytowe zapalenie opon, a nie „korzonki”.",
    "daje": "plyn",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    },
    "ryz": {
     "id": "lp_bez_tk",
     "zanim": [
      "tk"
     ],
     "naj": "Zrób TK głowy.",
     "fx": "zapasc",
     "t": "Anestezjolog wchodzi i zabiera igłę: chory z porażeniem nerwów czaszkowych nie miał obrazu głowy. Pan Stanisław godzinę leżał skulony na darmo, zasłabł z bólu, a wy dalej nie wiecie, czy punkcja jest bezpieczna."
    }
   },
   "sero": {
    "n": "Serologia w kierunku boreliozy",
    "h": 2,
    "t": "Test przesiewowy dodatni, potwierdzony drugim testem. Same przeciwciała IgG świadczyłyby tylko o dawnym kontakcie: liczą się razem z objawami i płynem.",
    "daje": "sero"
   },
   "ekg": {
    "n": "EKG",
    "h": 1,
    "t": "Odstęp PR wydłużony: blok przedsionkowo-komorowy pierwszego stopnia. Tę chorobę widać czasem także w sercu. Podłącz monitor."
   },
   "blokada": {
    "n": "Blokada przykręgosłupowa na ból",
    "h": 2,
    "t": "Ulga na dwie godziny. O drugiej w nocy pan Stanisław znowu chodzi.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "ceft",
    "t": "Antybiotyk dożylnie: ceftriakson, cefotaksym albo penicylina G",
    "ok": 1,
    "wyj": "W zapaleniu opon i korzeni antybiotyk podaje się dożylnie."
   },
   {
    "id": "oko",
    "t": "Ochrona rogówek: krople i zaklejanie oczu na noc",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "er_bor",
     "d": [
      [
       "tekst",
       "Trzecia noc leczenia. Pan Stanisław śpi z półotwartymi oczami."
      ],
      [
       "pacjent",
       "Piecze. Jakby mi kto piachu w oczy nasypał."
      ],
      [
       "nowicka",
       "Rogówki mu wysychają. A nikt nie zlecił kropli ani zaklejania oczu na noc."
      ],
      [
       "kruk",
       "Uśmiech może wracać tygodniami. Rogówka tyle nie wytrzyma. Krople, opatrunek, okulista. Teraz."
      ],
      [
       "tekst",
       "Oczy goją się pierwsze, przed uśmiechem."
      ]
     ]
    },
    "wyj": "Oczy, które się nie domykają, wysychają i owrzodzieją szybciej, niż wróci uśmiech."
   },
   {
    "id": "nlpz",
    "t": "Lek przeciwbólowy z grupy NLPZ i monitor EKG",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "er_bor",
     "d": [
      [
       "tekst",
       "Pierwsza noc z antybiotykiem."
      ],
      [
       "pacjent",
       "Lek na pewno dobry. Tylko boli tak samo."
      ],
      [
       "kruk",
       "Bo antybiotyk leczy przyczynę, a nie dzisiejszą noc. Nikt nie zlecił nic na ból."
      ],
      [
       "nowicka",
       "Dopisuję lek przeciwbólowy i monitor EKG."
      ]
     ]
    },
    "wyj": "Ból ustąpi po leczeniu przyczyny, ale nie tej samej nocy."
   },
   {
    "id": "steryd",
    "t": "Sam steryd, jak w porażeniu Bella",
    "ok": -1,
    "wyj": "Porażenie Bella zwykle nie jest obustronne. Tu jest zakażenie, a ono zostało bez leczenia."
   },
   {
    "id": "rok",
    "t": "Antybiotyk przez rok, dla pewności",
    "maly": true,
    "skutek": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Kontrola po leczeniu."
      ],
      [
       "zona",
       "Do przyszłego roku ma ten antybiotyk brać? Jego już brzuch od tego boli!"
      ],
      [
       "kruk",
       "Nie. Ktoś chciał mieć pewność na zapas. Kurację skończył, choroba wyleczona. Odstawiamy."
      ]
     ]
    },
    "ok": -1,
    "wyj": "Przedłużanie leczenia nie pomaga, nawet gdy zmęczenie utrzymuje się miesiącami."
   },
   {
    "id": "dom",
    "t": "Rehabilitacja kręgosłupa i wypis",
    "ok": -1,
    "wyj": "Kręgosłup jest zdrowy. Chore są korzenie, nerwy czaszkowe i, jak się okaże, serce.",
    "smierc": "Pan Stanisław wrócił do domu z ćwiczeniami. Trzeciego dnia pies szczekał pod drzwiami łazienki. Serce zwolniło i już nie przyspieszyło."
   }
  ],
  "wymaga": [
   "twarz",
   "plyn"
  ],
  "bed": {
   "twarz": {
    "typ": "obwodowe",
    "strona": "obie"
   },
   "opony": {
    "kark": 1,
    "kernig": 0,
    "brudz": 0
   },
   "rys": {
    "sp": {
     "seed": 11
    },
    "zg": {
     "kolo": 0.15
    },
    "op": "Spirala płynna, zegar kompletny, wskazówki ustawione dobrze."
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty; próbki do badań",
    "upust": false
   }
  },
  "exam": {
   "glos:glowa": "Mówi rozsądnie i z humorem, ale „p” i „b” wychodzą mu jak dmuchnięcia. Twarz ani drgnie.",
   "reka:plecy": "Ucisk kręgosłupa nie boli. Boli skóra: pan Stanisław wzdryga się od samej koszuli.",
   "reka:dlonP": "Siła prawidłowa, uścisk mocny.",
   "reka:dlonL": "Siła prawidłowa, uścisk mocny.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": "Płuca czyste. Serce wolne, miarowe. Wolniejsze, niż wypada przy takim bólu."
  },
  "bedmap": {
   "Nerw twarzowy": {
    "Obie połowy": "twarz"
   },
   "Sztywność karku": {
    "obecna": "kark"
   },
   "Odruch skokowy P": {
    "prawidłowy": "odruchy"
   },
   "Odruch skokowy L": {
    "prawidłowy": "odruchy"
   },
   "Punkcja lędźwiowa": "plyn"
  },
  "odprawa": [
   {
    "kto": "zielinski",
    "h": "rwa_kulszowa",
    "t": "Listonosz, czterdzieści lat z torbą. Plecy mają prawo boleć.",
    "spr": "MR kręgosłupa. I zapytaj, czy ból siedzi w jednym miejscu.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "porazenie_bella",
    "t": "Kącik ust opada, oko się nie domyka. Porażenie Bella widuję co tydzień.",
    "spr": "Zbadaj mimikę po obu stronach, nie tylko po jednej.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "guillain_barre",
    "t": "Ból pleców i słaba twarz z obu stron. Tak potrafi się zacząć zespół Guillaina-Barrégo.",
    "spr": "Odruchy, a potem płyn.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "miastenia",
    "t": "Maska zamiast twarzy. Miastenia też tak wygląda.",
    "spr": "Zapytaj, czy rano jest lepiej.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "udar_pnia",
    "t": "Nerwy czaszkowe to także pień. Udar trzeba wykluczyć.",
    "spr": "Sprawdź, czy porażona jest cała twarz i czy jest coś jeszcze.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "neuroborelioza",
    "t": "Grzybiarz, wrzesień, twarz po obu stronach. Zapytałabym żonę o lipiec.",
    "spr": "Skóra, las, płyn i serologia.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "nerwy",
    "ogon"
   ],
   "co": [
    "zapalenie"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Mózg pracuje bez zarzutu. Chorują nerwy twarzowe i korzenie, czyli to, co z niego wychodzi.",
    "co": "Gorączka latem, potem ból korzeni, potem nerwy. Ktoś tu wędruje i zostawia stan zapalny.",
    "pilne": "Nie minuty, ale i nie poradnia za kwartał. Posłuchaj serca."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "twarz"
    ],
    "t": "W radiu w dyżurce gra tylko jeden głośnik. Kruk stuka w drugi i ten pierwszy też milknie.",
    "m": "Jedna strona twarzy: może być pech. Obie naraz to już nie pech. Co potrafi porazić dwa nerwy jednocześnie, i to po lecie w lesie?"
   },
   {
    "wym": [
     "las",
     "zmeczony"
    ],
    "t": "Sprzątaczka zdejmuje z psa portiera coś małego i wrzuca do słoika. „Od lata już czwarty”, mówi.",
    "m": "Psa z kleszczy oglądają co wieczór. Pies ma lepszą opiekę niż pan Stanisław. Kto z was obejrzał jego łydki?"
   }
  ],
  "zrodla": [
   {
    "tytul": "Lyme Disease (L.M. Bush, M.T. Vazquez-Pertejo)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/spirochetes/lyme-disease",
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
  "niesmiertelny": false,
  "nagly": {
   "n": "całkowity blok serca",
   "po": 4,
   "fx": "zapasc",
   "mon": {
    "hr": 28,
    "spo2": 90
   },
   "zrodlo": "https://www.msdmanuals.com/professional/infectious-diseases/spirochetes/lyme-disease",
   "t": "Pan Stanisław siada, mówi „jakoś mi ciemno” i osuwa się na poduszkę. Na monitorze załamki P biegną swoim rytmem, a komory swoim, dwadzieścia osiem na minutę.",
   "op": [
    {
     "t": "Wezwać pomoc i kardiologa, przygotować czasową stymulację serca",
     "ok": 1,
     "wyj": "Elektrody na klatce, impuls, i komory wracają do marszu. Pan Stanisław pyta, kto zgasił światło."
    },
    {
     "t": "Podać lek zwalniający serce, bo rytm jest nierówny",
     "ok": -1,
     "wyj": "Rytm już był za wolny. Teraz znika."
    },
    {
     "t": "Położyć na boku i poczekać, to omdlenie",
     "ok": 0,
     "wyj": "Omdlenie mija. To nie mija."
    },
    {
     "t": "Podać lek przeciwpadaczkowy, bo drgnęły mu ręce",
     "ok": -1,
     "wyj": "Ręce drgnęły, bo mózg nie dostaje krwi. Lek tego nie zmieni."
    }
   ],
   "dalej": "Przerwy między uderzeniami się wydłużają.",
   "dobrze": "To blok w przebiegu tej samej choroby. Stymulacja zwykle jest potrzebna tylko na czas leczenia.",
   "zle": "Serce stanęło, zanim ktoś spojrzał na zapis."
  },
  "epilog": {
   "dobry": "Po tygodniu antybiotyku pan Stanisław przesypia noc. Po sześciu tygodniach unosi prawy kącik ust, po dziesięciu lewy. Do lasu wraca w kaloszach. Pies nadal pod ścisłą opieką.",
   "zly": "Ból w końcu ustąpił, ale lewa połowa twarzy została słabsza. Pan Stanisław mówi, że uśmiecha się teraz na pół etatu.",
   "smierc": "W przedpokoju stoją dwa kosze. Pies kładzie się między nimi i nie daje ich ruszyć."
  },
  "sceny": {
   "dobry": {
    "img": "epi_bor",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Rok później. Las, szósta rano."
     ],
     [
      "pacjent",
      "Niech pan patrzy pod nogi, docencie. Tu rosną. Tę niech pan zostawi, to lisówka."
     ],
     [
      "kruk",
      "Dobrze pan śpi?"
     ],
     [
      "pacjent",
      "Całą noc. A wnuczka wczoraj mówi: dziadek, znowu się śmiejesz."
     ],
     [
      "zona",
      "Oglądam go co wieczór z latarką. Marudzi. Ale stoi i czeka."
     ],
     [
      "lesniczy",
      "Rower znowu stoi o piątej."
     ],
     [
      "pacjent",
      "W długich spodniach."
     ],
     [
      "kruk",
      "Widzę. I widzę, że się pan uśmiecha."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Korytarz poradni."
     ],
     [
      "zona",
      "Tę lewą stronę to ja nawet lubię. Poważna jest. A prawa się śmieje."
     ],
     [
      "pacjent",
      "Dwóch listonoszy w cenie jednego."
     ],
     [
      "kruk",
      "Trzy tygodnie leczyliśmy panu kręgosłup. A kręgosłup był zdrowy."
     ],
     [
      "pacjent",
      "Listy też czasem trzy tygodnie szły. Ważne, że doszły."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na parapecie dyżurki stoi słoik suszonych grzybów."
     ],
     [
      "nowicka",
      "Pani Janina je przyniosła. Mówiła, że mąż obiecał."
     ],
     [
      "kruk",
      "Od przyjęcia miał wolne tętno. Było na monitorze."
     ],
     [
      "nowicka",
      "Pomyślałam: listonosz, wysportowany."
     ],
     [
      "kruk",
      "Ja też tak pomyślałem. I nie zleciłem EKG."
     ]
    ]
   }
  }
 },
 "kzm": {
  "id": "kzm",
  "tytul": "Ser od sąsiadki",
  "sub": "grypa minęła, minął dobry tydzień, a potem nauczycielka przestała poznawać męża",
  "dz": "kleszczowe_zapalenie_mozgu",
  "pilne": 1,
  "poziom": 3,
  "pacjent": {
   "n": "Lidia Kruszyna",
   "wiek": 44,
   "img": "er_kzm"
  },
  "intro": "Niedziela, południe, koniec maja. Lidię Kruszynę (44 lata), nauczycielkę biologii, przywiózł mąż. Od rana gorączkuje, boli ją głowa i myli słowa. Męża nazwała „panem dyrektorem”. Kleszcza nie było, tego mąż jest pewien.",
  "kruk": "Kruk pyta panią Lidię, jaki jest miesiąc, a potem przegląda kalendarz w jej telefonie. Kruk: „Dwa tygodnie temu gorączka i odwołane lekcje. Tydzień temu zdrowa, w górach. Dziś nie wie, że jest maj. To nie są trzy choroby. To jedna, która zrobiła sobie przerwę.”",
  "dowody": {
   "goraczka": {
    "t": "Od rana wysoka gorączka i silny ból głowy",
    "src": "objaw",
    "obj": "goraczka",
    "start": true,
    "za": [
     "kleszczowe_zapalenie_mozgu",
     "opryszczkowe_zapalenie_mozgu",
     "bakteryjne_zapalenie_opon"
    ]
   },
   "splatana": {
    "t": "Myli słowa, męża nazwała „panem dyrektorem”",
    "src": "objaw",
    "obj": "splatanie",
    "start": true,
    "za": [
     "kleszczowe_zapalenie_mozgu",
     "opryszczkowe_zapalenie_mozgu"
    ],
    "pr": [
     "migrena"
    ]
   },
   "brakkl": {
    "t": "Kleszcza nikt nie widział",
    "src": "rozmowa: mąż",
    "start": true
   },
   "fazy": {
    "t": "Dwa tygodnie temu „grypa” przez pięć dni, potem tydzień zdrowia",
    "src": "rozmowa: mąż",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ],
    "pr": [
     "bakteryjne_zapalenie_opon",
     "opryszczkowe_zapalenie_mozgu",
     "infekcja_wirusowa"
    ]
   },
   "ser": {
    "t": "Przed pierwszą gorączką jadła świeży kozi ser od sąsiadki",
    "src": "rozmowa: pacjentka",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ]
   },
   "surowe": {
    "t": "Sąsiadka robi ser z surowego mleka i nie podgrzewa go",
    "src": "rozmowa: sąsiadka",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ]
   },
   "wnuk": {
    "t": "Wnuk sąsiadki też jadł ser i też miał „grypę” w maju",
    "src": "rozmowa: sąsiadka",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ]
   },
   "palnik": {
    "t": "W mleczarni palnik jest zimny, a garnek do pasteryzacji zakurzony",
    "src": "wizyta: zagroda",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ]
   },
   "szczep": {
    "t": "Nigdy nie szczepiła się przeciw kleszczowemu zapaleniu mózgu",
    "src": "rozmowa: mąż",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ]
   },
   "kark": {
    "t": "Kark sztywny",
    "src": "badanie przy łóżku",
    "obj": "sztywnosc_karku",
    "za": [
     "kleszczowe_zapalenie_mozgu",
     "bakteryjne_zapalenie_opon"
    ],
    "pr": [
     "infekcja_wirusowa",
     "migrena"
    ]
   },
   "rys": {
    "t": "Zegar niedokończony: brakuje połowy cyfr i wskazówek",
    "src": "badanie przy łóżku",
    "obj": "splatanie"
   },
   "drzenie": {
    "t": "Ręce drżą przy sięganiu po kubek",
    "src": "badanie przy łóżku",
    "obj": "drzenie",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ]
   },
   "tk": {
    "t": "TK głowy: bez krwawienia, guza i obrzęku",
    "src": "obrazowanie",
    "pr": [
     "ropien_mozgu"
    ]
   },
   "plyn": {
    "t": "Płyn: limfocyty, glukoza prawidłowa, białko lekko podwyższone, bakterii nie ma",
    "src": "badanie płynu",
    "za": [
     "kleszczowe_zapalenie_mozgu",
     "opryszczkowe_zapalenie_mozgu"
    ],
    "pr": [
     "bakteryjne_zapalenie_opon"
    ]
   },
   "hsv": {
    "t": "PCR wirusa opryszczki w płynie ujemny",
    "src": "badanie płynu",
    "pr": [
     "opryszczkowe_zapalenie_mozgu"
    ]
   },
   "igm": {
    "t": "Swoiste IgM przeciw wirusowi KZM w płynie i surowicy",
    "src": "badanie płynu",
    "za": [
     "kleszczowe_zapalenie_mozgu"
    ],
    "pr": [
     "opryszczkowe_zapalenie_mozgu"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Lidia Kruszyna",
    "rola": "pacjentka, 44 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Proszę usiąść, zaraz zaczynamy. Kto zgasił… nie. Kto zapalił? Tak mi jasno. Boli.",
      "op": [
       {
        "t": "Pani Lidio, gdzie boli?",
        "do": "boli"
       },
       {
        "t": "Co pani ostatnio jadła?",
        "do": "jadla"
       },
       {
        "t": "Pamięta pani góry?",
        "do": "gory"
       }
      ]
     },
     "boli": {
      "t": "Głowa. Cała. Proszę nie mówić tak głośno, dzieci… dzieci piszą.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie, pani Lidio.",
        "do": "s"
       }
      ]
     },
     "jadla": {
      "t": "Ser. Od Jadzi. Jeszcze ciepły był. Pawłowi nie dałam, on nie lubi.",
      "op": [
       {
        "t": "Jeszcze jedno pytanie, pani Lidio.",
        "do": "s"
       }
      ],
      "daje": "ser"
     },
     "gory": {
      "t": "Góry… byliśmy. Śpiewałam. A gdzie jest Paweł?",
      "op": [
       {
        "t": "Jeszcze jedno pytanie, pani Lidio.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "tk": {
      "t": "To mózg. Uczę o tym. Czyj?"
     },
     "surowe": {
      "t": "Niegotowane… ja o tym mówię na lekcji. Co roku mówię. Dlaczego ja nie pomyślałam?"
     }
    },
    "domysl": "Nie wiem… Zapytam. Zaraz zapytam."
   },
   "maz": {
    "n": "Paweł Kruszyna",
    "rola": "mąż, 48 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Powiedziała do mnie: panie dyrektorze. Zaśmiałem się. Dwadzieścia lat się znamy, ona ciągle żartuje. A potem zobaczyłem jej oczy.",
      "op": [
       {
        "t": "Chorowała wcześniej w tym miesiącu?",
        "do": "wczesniej"
       },
       {
        "t": "Szczepiła się przeciw kleszczowemu zapaleniu mózgu?",
        "do": "szczepiona"
       },
       {
        "t": "Na pewno nie miała kleszcza?",
        "do": "pewnosc"
       }
      ]
     },
     "wczesniej": {
      "t": "Dwa tygodnie temu. Gorączka, bolały ją kości, pięć dni leżała. Potem tydzień nic, pojechaliśmy w góry. A dziś rano obudziła się i już taka była.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "fazy"
     },
     "szczepiona": {
      "t": "Nie. Uczniom co roku rozdaje ulotki. Sama ciągle przekładała, bo sprawdziany.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "szczep"
     },
     "pewnosc": {
      "t": "Na pewno. Oglądamy się po każdym spacerze, ja ją, ona mnie. Nie było. Przysięgam panu, że nie było.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "ser": {
      "t": "Ja nie jadłem, nie znoszę koziego. Ona zjadła cały. Dziękowała pani Jadwidze przez płot."
     },
     "wnuk": {
      "t": "Czyli to nie las. To stało u nas w lodówce."
     },
     "igm": {
      "t": "Jest na to lek? Nie ma. Widzę po panu, że nie ma."
     }
    },
    "domysl": "Nie wiem. Niech pan do niej mówi po imieniu, dobrze? Wtedy na chwilę wraca."
   },
   "sasiadka": {
    "n": "Jadwiga Sęk",
    "rola": "sąsiadka, 71 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Karetkę u nich widziałam. Przyniosłam rosół, w słoiku. Co z panią Lidką?",
      "op": [
       {
        "t": "Podgrzewa pani mleko, zanim zrobi pani ser?",
        "do": "mleko"
       },
       {
        "t": "Kto jeszcze jadł ten ser?",
        "do": "kto"
       }
      ]
     },
     "mleko": {
      "t": "Podgrzewam. Jak trzeba. (poprawia chustkę) A czemu pan pyta o mleko?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "kto": {
      "t": "Pół wsi go bierze. Nikt nigdy się nie skarżył. Pani Lidce dałam za darmo.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "palnik": {
      "t": "Nie gotuję. Mama nie gotowała, babcia nie gotowała. Gotowany nie wychodzi. Nie pomyślałam, że to komuś zaszkodzi.",
      "daje": "surowe"
     },
     "ser": {
      "t": "Od mojego? Ona mojego wnuka czytać nauczyła. Nie gotuję tego mleka, panie doktorze. Nigdy nie gotowałam.",
      "daje": "surowe"
     },
     "fazy": {
      "t": "Krzyś też gorączkował. Mój wnuk, w maju, tydzień po niej. Zjadł pół krążka. Jemu też się to stanie?",
      "daje": "wnuk"
     },
     "surowe": {
      "t": "To niech pan i Krzysia zobaczy. Mojego wnuka. Też jadł, i też miał gorączkę. Powiedziałam synowej, że to przeziębienie.",
      "daje": "wnuk"
     }
    },
    "domysl": "Nie wiem, ja prosta kobieta jestem. Niech pan jej tylko powie, że pytałam."
   }
  },
  "wizyta": {
   "n": "Zagroda pani Jadwigi",
   "img": "scene_kzm",
   "hit": "scene_kzm",
   "h": 2,
   "t": "Pani Jadwiga wpuszcza cię do mleczarni, ale staje w drzwiach z założonymi rękami. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "palnik": {
     "n": "palnik i garnek",
     "t": "Palnik zimny. W garnku do podgrzewania mleka warstwa kurzu i martwa mucha.",
     "daje": "palnik"
    },
    "sery": {
     "n": "sery",
     "t": "Okrągłe, białe, jeszcze wilgotne. Kartka z datą: wczoraj."
    },
    "koza": {
     "n": "koza",
     "t": "Koza patrzy na ciebie i żuje. Wygląda zdrowo. Koza z wirusem KZM też wygląda zdrowo."
    },
    "banka": {
     "n": "bańka na mleko",
     "t": "Bańka czysta, wyszorowana. Czysta to nie to samo co przegotowana."
    },
    "butelki": {
     "n": "butelki mleka",
     "t": "Mleko z dzisiejszego ranka. Na etykiecie dopisane ręcznie: „prosto od kozy”."
    },
    "zeszyt": {
     "n": "zeszyt",
     "t": "Lista odbiorców sera. Przy nazwisku Kruszyna trzy krzyżyki."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Poniedziałek. Pani Lidia prawie nie otwiera oczu. Mąż trzyma jej klucze do pracowni biologicznej."
   }
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Bez krwawienia, guza i obrzęku. Teraz punkcja jest bezpieczniejsza.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "lp": {
    "n": "Punkcja lędźwiowa z badaniem płynu",
    "h": 1,
    "t": "Limfocyty, glukoza prawidłowa, białko lekko podwyższone, w preparacie bez bakterii: obraz wirusowy.",
    "daje": "plyn",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    },
    "ryz": {
     "id": "lp_bez_tk",
     "zanim": [
      "tk"
     ],
     "naj": "Zrób TK głowy.",
     "fx": "zrenica",
     "t": "Chora jest splątana, a nikt nie sprawdził, czy w głowie nie ma obrzęku. Przy pierwszych kroplach płynu przestaje odpowiadać. Igła wyjęta."
    }
   },
   "hsv": {
    "n": "PCR w kierunku opryszczki z płynu",
    "h": 1,
    "t": "Ujemny.",
    "daje": "hsv",
    "wym": [
     "plyn"
    ]
   },
   "igm": {
    "n": "Przeciwciała przeciw wirusowi KZM",
    "h": 1,
    "t": "Swoiste IgM w płynie i surowicy. Nie była szczepiona, więc wynik da się czytać wprost.",
    "daje": "igm"
   },
   "krew": {
    "n": "Morfologia, CRP, posiewy krwi",
    "h": 1,
    "t": "CRP niewysokie. Posiewy w toku. To niczego nie rozstrzyga."
   },
   "grypa": {
    "n": "Wymaz w kierunku grypy",
    "h": 1,
    "t": "Ujemny. Pytanie było o dwa tygodnie spóźnione."
   }
  },
  "leczenie": [
   {
    "id": "acyk",
    "t": "Acyklowir dożylnie do czasu wykluczenia opryszczki",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "er_kzm",
     "d": [
      [
       "tekst",
       "Pierwszy wieczór na oddziale."
      ],
      [
       "nowicka",
       "Opryszczki nie wykluczyliśmy. A acyklowiru nie ma w zleceniach."
      ],
      [
       "kruk",
       "Bo byliśmy pewni kleszcza. A jeśli się mylimy, zapłaci za to jej mózg."
      ],
      [
       "nowicka",
       "Podaję, do wyniku."
      ],
      [
       "tekst",
       "Wynik w kierunku opryszczki jest ujemny. Lek odstawiono."
      ]
     ]
    },
    "wyj": "Opryszczkowe zapalenie mózgu zabija szybko, a acyklowir ma mało działań niepożądanych. Nie czeka się na wynik, a po jego wykluczeniu lek się odstawia."
   },
   {
    "id": "objawowe",
    "t": "Leczenie podtrzymujące: płyny, gorączka, nadzór oddechu i napadów",
    "pom": true,
    "brak": {
     "img": "er_kzm",
     "d": [
      [
       "tekst",
       "Druga noc. Gorączka rośnie."
      ],
      [
       "maz",
       "Jest rozpalona i od południa nic nie wypiła. Kogo ja mam wołać?"
      ],
      [
       "nowicka",
       "W zleceniach nie ma ani płynów, ani nadzoru. Podłączam."
      ],
      [
       "kruk",
       "Na wirusa leku nie ma, więc nikt nie zlecił niczego. A płyny i pilnowanie to jest całe leczenie."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Na KZM nie ma swoistego leku. Dobra opieka jest całym leczeniem."
   },
   {
    "id": "zgloszenie",
    "t": "Zgłosić zachorowanie i zbadać innych, którzy jedli ser",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_kzm",
     "d": [
      [
       "tekst",
       "Tydzień później. Podwórko pani Jadwigi."
      ],
      [
       "sasiadka",
       "Ser? Idzie jak woda! Wczoraj cztery sprzedałam."
      ],
      [
       "kruk",
       "Nikt pani nie powiedział? To my nie zgłosiliśmy. Proszę nie sprzedać już ani jednego."
      ],
      [
       "sasiadka",
       "A wnuk? On przecież gorączkował."
      ],
      [
       "kruk",
       "Wnuka chcę zobaczyć dzisiaj."
      ]
     ]
    },
    "wyj": "Jedno gospodarstwo to nie jeden chory. Wnuk pani Jadwigi też gorączkował."
   },
   {
    "id": "czekaj",
    "t": "Wstrzymać acyklowir do wyniku PCR",
    "ok": -1,
    "wyj": "Godziny bez leku w opryszczkowym zapaleniu mózgu kosztują pamięć albo życie.",
    "smierc": "Wynik PCR miał być w poniedziałek. W niedzielę wieczorem przyszły napady, jeden za drugim, a nikt nie był przygotowany."
   },
   {
    "id": "szczepionka",
    "t": "Podać szczepionkę przeciw KZM, skoro nie była szczepiona",
    "maly": true,
    "skutek": {
     "img": "er_kzm",
     "d": [
      [
       "tekst",
       "Ranek. Pielęgniarka z ampułką."
      ],
      [
       "nowicka",
       "Przyszła szczepionka. Tylko że pani Lidia już jest chora."
      ],
      [
       "kruk",
       "Szczepi się przed zakażeniem. Teraz nic nie da. Do apteki z tym."
      ]
     ]
    },
    "ok": -1,
    "wyj": "Szczepionka zapobiega. Tu zakażenie już trwa."
   },
   {
    "id": "doxy",
    "t": "Sam antybiotyk na kleszcze i do domu",
    "ok": -1,
    "wyj": "KZM wywołuje wirus. Antybiotyk na boreliozę go nie leczy."
   }
  ],
  "wymaga": [
   "tk",
   "plyn"
  ],
  "bed": {
   "opony": {
    "kark": 1,
    "kernig": 1,
    "brudz": 1
   },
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
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty; próbki do badań",
    "upust": false
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Otwiera oczy na głos, myśli, że jest w szkole. Zdania zaczyna i porzuca w połowie.",
    "daje": "splatana"
   },
   "reka:dlonP": {
    "t": "Ściska na polecenie, dopiero za trzecim razem. Ręka drży przy sięganiu po kubek.",
    "daje": "drzenie"
   },
   "reka:dlonL": {
    "t": "Siła prawidłowa, ręka drży.",
    "daje": "drzenie"
   },
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": "Serce szybkie, miarowe. Płuca czyste."
  },
  "bedmap": {
   "Sztywność karku": {
    "obecna": "kark"
   },
   "Spirala i zegar": "rys",
   "Punkcja lędźwiowa": "plyn"
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "bakteryjne_zapalenie_opon",
    "t": "Gorączka, ból głowy, splątanie. Bakterie wykluczamy pierwsze, bo zabijają najszybciej.",
    "spr": "TK, płyn i antybiotyk, jeśli płyn będzie mętny.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "ropien_mozgu",
    "t": "Gorączka i zmiana zachowania. Może siedzi tam ropień.",
    "spr": "TK głowy przed każdą igłą.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "infekcja_wirusowa",
    "t": "Dwa tygodnie temu grypa, teraz nawrót. Bywa.",
    "spr": "Sprawdź kark. Zwykła infekcja go nie usztywnia.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "opryszczkowe_zapalenie_mozgu",
    "t": "Dopóki nie mam wyniku, traktuję to jak opryszczkę. Lek najpierw, pytania potem.",
    "spr": "PCR z płynu.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "migrena",
    "t": "Ból głowy i światłowstręt u nauczycielki w maju. Zmęczenie też istnieje.",
    "spr": "Migrena nie daje gorączki ani sztywnego karku. Zbadaj.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "kleszczowe_zapalenie_mozgu",
    "t": "Gorączka, tydzień spokoju i druga gorączka. Kleszcz to nie jedyna droga. Zapytałabym, co jadła.",
    "spr": "Przeciwciała IgM i rozmowa z tym, kto robi ser.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "zapalenie"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Myli słowa i ludzi. Sam ból głowy byłby w oponach, ale splątanie mieszka wyżej.",
    "co": "Gorączka, sztywny kark, limfocyty. Pytanie nie brzmi „czy”, tylko „czyje”.",
    "pilne": "Dopóki opryszczka nie jest wykluczona, liczą się godziny."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "fazy"
    ],
    "t": "Kruk ogląda w telewizji mecz. Pierwsza połowa, przerwa, wszyscy idą po kawę. „Najgorzej, jak ktoś wyjdzie w przerwie i myśli, że to koniec”, mówi.",
    "m": "Gorączka, tydzień zdrowia, a potem mózg. Grypa tak nie wraca. Jest wirus, który tak właśnie robi. W dwóch rzutach."
   },
   {
    "wym": [
     "brakkl",
     "ser"
    ],
    "t": "Pielęgniarka wącha mleko z lodówki i wylewa. „Bez terminu, bez etykiety, ktoś przywiózł ze wsi.”",
    "m": "Na pani Lidii nie było kleszcza, więc wszyscy go skreślili. A kozę ktoś obejrzał? Bo jej mleka nikt nie gotuje."
   }
  ],
  "zrodla": [
   {
    "tytul": "Factsheet on tick-borne encephalitis (TBE) for health professionals",
    "wydawca": "ECDC",
    "aktualizacja": "2024-01-22",
    "url": "https://www.ecdc.europa.eu/en/tick-borne-encephalitis/facts/factsheet",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Encephalitis (R.S. Klein)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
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
  "niesmiertelny": false,
  "nagly": {
   "n": "napad drgawkowy",
   "po": 3,
   "fx": "drgawki",
   "mon": {
    "hr": 138,
    "spo2": 89
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
   "t": "Pani Lidia krzyczy jedną sylabę, sztywnieje i zaczyna się trząść. Z ust cieknie ślina, mąż próbuje włożyć jej między zęby łyżkę.",
   "op": [
    {
     "t": "Odsunąć łyżkę, ułożyć na boku, podłożyć coś pod głowę i mierzyć czas",
     "ok": 1,
     "wyj": "Napad mija po półtorej minuty. Oddech wraca, zęby całe, łyżka też."
    },
    {
     "t": "Włożyć łyżkę, żeby nie odgryzła języka",
     "ok": -1,
     "wyj": "Pęka ząb, a jego kawałek jedzie tam, gdzie powietrze."
    },
    {
     "t": "Przytrzymać ręce i nogi, żeby się nie obiła",
     "ok": 0,
     "wyj": "Drgawki nie słabną od trzymania. Bark jest już zwichnięty."
    },
    {
     "t": "Podać do ust tabletkę na uspokojenie",
     "ok": -1,
     "wyj": "Nieprzytomna nie połyka. Tabletka i ślina idą do płuc."
    }
   ],
   "dalej": "Leży na wznak, usta sinieją.",
   "dobrze": "Teraz dostęp dożylny, cukier i lek przeciwpadaczkowy pod ręką.",
   "zle": "Zachłysnęła się, zanim ktoś obrócił ją na bok."
  },
  "zwloka": {
   "od": 2,
   "t": "Pani Lidii nie można już dobudzić głosem.",
   "smierc": "Zapalenie objęło pień mózgu, a leczenie zaczęto zbyt późno."
  },
  "epilog": {
   "dobry": "Po dwóch tygodniach pani Lidia poznaje męża, po trzech poprawia pielęgniarce ortografię. Przez pół roku szybko się męczy. Wnuk pani Jadwigi przechorował tylko pierwszą fazę. W mleczarni palnik wreszcie jest gorący.",
   "zly": "Pani Lidia wróciła do domu, ale nie do szkoły. Lewa ręka jest słabsza, a hałas dwudziestu pięciu uczniów to za dużo. Uczy jednego: Krzysia, w kuchni.",
   "smierc": "Pracownia biologiczna jest zamknięta do końca roku. Na tablicy został rozdział siódmy."
  },
  "sceny": {
   "dobry": {
    "img": "epi_kzm",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Wrzesień. Łąka za wsią."
     ],
     [
      "sasiadka",
      "Teraz gotuję. Każdy litr, z termometrem. Pierwszy ser przyniosłam pani Lidce. Bałam się, że nie weźmie."
     ],
     [
      "pacjentka",
      "Wzięłam."
     ],
     [
      "sasiadka",
      "Wzięła. I zjadła przy mnie."
     ],
     [
      "maz",
      "Wczoraj powiedziała do mnie: panie dyrektorze. Serce mi stanęło."
     ],
     [
      "kruk",
      "I co?"
     ],
     [
      "maz",
      "Mrugnęła do mnie."
     ],
     [
      "pacjentka",
      "Klasa się zaszczepiła. Prawie cała. Nie musiałam ich przekonywać. Wystarczyło, że miesiąc mnie nie było."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Korytarz poradni."
     ],
     [
      "pacjentka",
      "Łacińskie nazwy pająków pamiętam. Wszystkie. A czy zakręciłam gaz, nie pamiętam."
     ],
     [
      "maz",
      "Zakręciłaś. Ja teraz sprawdzam."
     ],
     [
      "kruk",
      "Na tego wirusa nie ma leku. Zostaje pilnować chorego. A myśmy nie dopilnowali."
     ],
     [
      "pacjentka",
      "W klasie jest za głośno, nie wytrzymuję. A ja za tym hałasem tak tęsknię, panie docencie."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. W dyżurce stoi krążek białego sera, nieruszony."
     ],
     [
      "lis",
      "Pani Jadwiga go przyniosła. Pyta, czy to od niej."
     ],
     [
      "kruk",
      "I co jej pani powiedziała?"
     ],
     [
      "lis",
      "Że od wirusa."
     ],
     [
      "kruk",
      "Dobrze. To prawda. Resztę powie jej sanepid. Ja zadzwonię pierwszy, że wnuk jest zdrowy."
     ]
    ]
   }
  }
 },
 "zyl": {
  "id": "zyl",
  "tytul": "Czterdzieści dwa kilometry",
  "sub": "ból głowy po maratonie miał minąć po nawodnieniu, minął tylko czas",
  "dz": "zakrzepica_zatok",
  "pilne": 1,
  "poziom": 3,
  "pacjent": {
   "n": "Natalia Zych",
   "wiek": 29,
   "img": "er_zyl"
  },
  "intro": "Czwartek, wieczór. Natalię Zych (29 lat), graficzkę i biegaczkę, przywiózł trener. W niedzielę przebiegła maraton w upale. Od poniedziałku boli ją głowa, codziennie mocniej. Dziś w tramwaju straciła przytomność i miała drgawki.",
  "kruk": "Kruk ogląda medal Natalii, waży go w dłoni i kładzie na poduszce. Pacjentka krzywi się i siada. Kruk: „Usiadła pani i od razu boli mniej. Przy migrenie ludzie się kładą. Pani od leżenia jest gorzej. Co się dzieje w głowie, kiedy się kładziemy?”",
  "dowody": {
   "bol": {
    "t": "Ból głowy narasta od czterech dni",
    "src": "objaw",
    "obj": "bol_glowy",
    "start": true,
    "za": [
     "zakrzepica_zatok",
     "guz_mozgu"
    ],
    "pr": [
     "krwotok_podpajeczynowkowy"
    ]
   },
   "napad": {
    "t": "Dziś pierwszy w życiu napad drgawkowy",
    "src": "objaw",
    "obj": "napady",
    "start": true,
    "za": [
     "zakrzepica_zatok",
     "guz_mozgu",
     "padaczka"
    ],
    "pr": [
     "migrena"
    ]
   },
   "maraton": {
    "t": "W niedzielę maraton w upale",
    "src": "objaw",
    "start": true,
    "za": [
     "zakrzepica_zatok",
     "hiponatremia"
    ]
   },
   "lezenie": {
    "t": "Ból silniejszy na leżąco i przy kaszlu, budzi nad ranem",
    "src": "rozmowa: pacjentka",
    "za": [
     "zakrzepica_zatok",
     "guz_mozgu"
    ],
    "pr": [
     "migrena",
     "popunkcyjny_bol_glowy"
    ]
   },
   "tabletki": {
    "t": "Bierze dwuskładnikową antykoncepcję hormonalną",
    "src": "wizyta w mieszkaniu",
    "za": [
     "zakrzepica_zatok"
    ]
   },
   "odwod": {
    "t": "Po biegu wymiotowała i prawie nic nie piła przez dwa dni",
    "src": "rozmowa: trener",
    "obj": "nudnosci_wymioty",
    "za": [
     "zakrzepica_zatok"
    ],
    "pr": [
     "hiponatremia"
    ]
   },
   "woda": {
    "t": "Na szafce pełna butelka z napojem po biegu, nietknięta",
    "src": "wizyta w mieszkaniu",
    "za": [
     "zakrzepica_zatok"
    ],
    "pr": [
     "hiponatremia"
    ]
   },
   "matka": {
    "t": "Matka miała zakrzepicę żył nogi, babcia zator płuc",
    "src": "rozmowa: matka",
    "za": [
     "zakrzepica_zatok"
    ]
   },
   "tarcza": {
    "t": "Dno oka: obustronna tarcza zastoinowa",
    "src": "badanie przy łóżku",
    "obj": "tarcza_zastoinowa",
    "za": [
     "zakrzepica_zatok",
     "guz_mozgu"
    ],
    "pr": [
     "migrena",
     "padaczka",
     "hiponatremia"
    ]
   },
   "nazywanie": {
    "t": "Opisuje przedmioty zamiast je nazwać",
    "src": "badanie przy łóżku",
    "obj": "afazja",
    "za": [
     "zakrzepica_zatok"
    ],
    "pr": [
     "hiponatremia"
    ]
   },
   "sod": {
    "t": "Sód we krwi prawidłowy",
    "src": "badanie krwi",
    "pr": [
     "hiponatremia"
    ]
   },
   "dd": {
    "t": "D-dimer podwyższony",
    "src": "badanie krwi",
    "za": [
     "zakrzepica_zatok"
    ]
   },
   "tk": {
    "t": "TK bez kontrastu: krwotoku i guza nie widać, zatoka strzałkowa jaśniejsza niż zwykle",
    "src": "obrazowanie",
    "za": [
     "zakrzepica_zatok"
    ],
    "pr": [
     "krwotok_podpajeczynowkowy"
    ]
   },
   "mrv": {
    "t": "Wenografia MR: brak przepływu w zatoce strzałkowej górnej",
    "src": "obrazowanie",
    "za": [
     "zakrzepica_zatok"
    ],
    "pr": [
     "guz_mozgu",
     "padaczka"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Natalia Zych",
    "rola": "pacjentka, 29 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Byłam w tramwaju. I nagle jest karetka, i boli mnie język. Radek mówi, że się trzęsłam. Nigdy tak nie miałam.",
      "op": [
       {
        "t": "Kiedy głowa boli najbardziej?",
        "do": "kiedy"
       },
       {
        "t": "Bierze pani jakieś leki?",
        "do": "leki"
       },
       {
        "t": "Ból przyszedł nagle?",
        "do": "nagle"
       }
      ]
     },
     "kiedy": {
      "t": "Jak leżę. Budzi mnie o czwartej i muszę usiąść. Jak zakaszlę, to mi się robi ciemno i widzę… no… to, co jest w lampie. To jasne.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "lezenie"
     },
     "leki": {
      "t": "Nie. Magnez, i coś na głowę od poniedziałku. Nic nie daje.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "nagle": {
      "t": "Nie, rósł. W poniedziałek myślałam, że to po biegu. Wczoraj już nie mogłam patrzeć w ekran.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "tabletki": {
      "t": "Antykoncepcyjne? Tak, od dziesięciu lat. Nie pomyślałam, że to lek. Nikt mnie nigdy o to nie zapytał."
     },
     "nazywanie": {
      "t": "Wiem, co to jest. Używam tego codziennie. To jest… Dlaczego ja nie mogę tego powiedzieć?"
     },
     "mrv": {
      "t": "Zakrzep. Przecież ja biegam. Zdrowo jem. Ja mam dwadzieścia dziewięć lat."
     }
    },
    "domysl": "Nie wiem. Wszyscy mówili, że odwodnienie. Chciałam im wierzyć."
   },
   "trener": {
    "n": "Radosław Lach",
    "rola": "trener, 40 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Byłem z nią w tym tramwaju. Trenuję ludzi piętnaście lat i nigdy nie widziałem, żeby ktoś tak nagle zniknął.",
      "op": [
       {
        "t": "Jak się czuła zaraz za metą?",
        "do": "meta"
       },
       {
        "t": "Piła coś po biegu?",
        "do": "pila"
       }
      ]
     },
     "meta": {
      "t": "Wymiotowała. Trzydzieści stopni było, wielu wymiotowało. Dałem jej koc i medal. Zrobiłem zdjęcie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "pila": {
      "t": "Dałem jej butelkę. (obraca gwizdek w palcach) Mówiła, że pije.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "woda": {
      "t": "Napisała mi w poniedziałek, że wymiotuje i nic jej nie wchodzi. Odpisałem: zaciśnij zęby. Mam to w telefonie. Czytam to od rana.",
      "daje": "odwod"
     },
     "napad": {
      "t": "Trzymałem jej głowę, żeby nie uderzała o podłogę. Dwa dni nic nie piła, wymiotowała. Wiedziałem o tym. I uznałem, że sobie poradzi, bo zawsze sobie radzi.",
      "daje": "odwod"
     },
     "mrv": {
      "t": "To przez ten bieg? To ja ją na niego namówiłem."
     }
    },
    "domysl": "Nie wiem. Do dzisiaj myślałem, że się na tym znam."
   },
   "matka": {
    "n": "Grażyna Zych",
    "rola": "matka, 56 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Dzwoniła w poniedziałek, że boli ją głowa. Powiedziałam, żeby się położyła. A pan mówi, że od leżenia jest gorzej.",
      "op": [
       {
        "t": "Miał ktoś w rodzinie zakrzepicę?",
        "do": "rodzina"
       },
       {
        "t": "Miewała migreny?",
        "do": "migreny"
       }
      ]
     },
     "rodzina": {
      "t": "Ja. W nodze, po urodzeniu Natalii. A moja mama umarła na zator. Nigdy jej tego nie powiedziałam. Nie chciałam, żeby się bała.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "matka"
     },
     "migreny": {
      "t": "Nie, nigdy. Jak ona mówi, że boli, to boli naprawdę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "tabletki": {
      "t": "Mnie po tej nodze lekarz zabronił hormonów. Do końca życia. A ona o tym nie wie, bo jej nie powiedziałam."
     },
     "mrv": {
      "t": "Moja mama, ja i teraz ona. Mogłam to przerwać jednym zdaniem."
     }
    },
    "domysl": "Nie wiem. Mogę przy niej zostać na noc?"
   }
  },
  "wizyta": {
   "n": "Mieszkanie Natalii",
   "img": "scene_zyl",
   "hit": "scene_zyl",
   "h": 2,
   "t": "Trener ma zapasowy klucz. Zasłony są zaciągnięte od poniedziałku. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "pigulki": {
     "n": "blister",
     "t": "Tabletki antykoncepcyjne, dwuskładnikowe. Dzisiejsza jeszcze nie wzięta.",
     "daje": "tabletki"
    },
    "butelka": {
     "n": "butelka",
     "t": "Napój z elektrolitami, pełny, zakrętka zaplombowana. Na etykiecie gwizdek narysowany przez trenera.",
     "daje": "woda"
    },
    "medale": {
     "n": "medale",
     "t": "Rząd medali. Na najnowszym nie zdążyła wypisać czasu."
    },
    "buty": {
     "n": "buty",
     "t": "Buty z zaschniętym błotem i solą. Rzucone, nie odstawione."
    },
    "lozko": {
     "n": "łóżko",
     "t": "Cztery poduszki spiętrzone pod oparcie. Ktoś tu spał na siedząco."
    },
    "plan": {
     "n": "plan treningów",
     "t": "Od poniedziałku kartki puste."
    },
    "torba": {
     "n": "torba",
     "t": "Strój z niedzieli, numer startowy, folia ratunkowa."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Piątek. Prawa ręka Natalii jest słabsza niż wczoraj. Trener śpi na krześle z gwizdkiem w dłoni."
   }
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy bez kontrastu",
    "h": 1,
    "t": "Krwotoku i guza nie widać. Zatoka strzałkowa jaśniejsza niż zwykle: to podejrzane, potrzebne jest badanie żył.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_tk_zatoka",
     "w": [
      64,
      117,
      9
     ],
     "tk": 1
    }
   },
   "mrv": {
    "n": "MR z wenografią",
    "h": 2,
    "t": "W zatoce strzałkowej górnej nie ma przepływu: zakrzep.",
    "daje": "mrv",
    "obraz": {
     "typ": "skan",
     "img": "scan_mrv",
     "w": [
      66,
      16,
      22
     ]
    }
   },
   "sod": {
    "n": "Sód i elektrolity",
    "h": 1,
    "t": "Sód prawidłowy.",
    "daje": "sod"
   },
   "dd": {
    "n": "D-dimer",
    "h": 1,
    "t": "Podwyższony. Prawidłowy i tak by nie wykluczył zakrzepicy przy takim obrazie.",
    "daje": "dd"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Ciśnienie płynu wysokie. Skład prawidłowy.",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    },
    "ryz": {
     "id": "lp_bez_tk",
     "zanim": [
      "tk",
      "mrv"
     ],
     "naj": "Zrób TK głowy.",
     "fx": "zrenica",
     "t": "Chora po napadzie, z zaburzeniem mowy, a obrazu głowy nie ma. Po kilku kroplach płynu skarży się na ból karku i przestaje mówić. Igła wyjęta."
    }
   },
   "kroplowka": {
    "n": "Kroplówka, lek przeciwbólowy i obserwacja do rana",
    "h": 4,
    "t": "Nawodnienie jest potrzebne, ale samo nie rozpuści zakrzepu. Rano boli tak samo.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "hep",
    "t": "Leczenie przeciwkrzepliwe od razu, po ocenie obrazu przez neurologa",
    "ok": 1,
    "wyj": "To podstawa leczenia. Trwa co najmniej trzy miesiące, chyba że inna choroba na to nie pozwala."
   },
   {
    "id": "napady",
    "t": "Lek przeciwpadaczkowy, bo był napad",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "er_zyl",
     "d": [
      [
       "tekst",
       "Druga noc. Krótki napad, potem cisza."
      ],
      [
       "trener",
       "Znowu ją trzęsło. Czas mierzyłem, bo co innego mogłem zrobić."
      ],
      [
       "nowicka",
       "Jeden napad już miała. A leku przeciwpadaczkowego nikt nie zlecił."
      ],
      [
       "kruk",
       "No to mamy drugi. Podać teraz."
      ]
     ]
    },
    "wyj": "Napady ma dwie do czterech osób na dziesięć z tą chorobą."
   },
   {
    "id": "hormony",
    "t": "Odstawić hormony, nawodnić, zbadać skłonność do zakrzepów",
    "pom": true,
    "brak": {
     "img": "er_zyl",
     "d": [
      [
       "tekst",
       "Trzeci dzień. Na szafce leży otwarty listek tabletek."
      ],
      [
       "matka",
       "Ona je dalej bierze. Nikt nie mówił, żeby przestała."
      ],
      [
       "kruk",
       "Leczymy zakrzep, a obok łóżka leżą tabletki, które do niego dołożyły. Odstawiamy dzisiaj. Płyny i badania krzepnięcia też dziś."
      ],
      [
       "pacjentka",
       "Dziesięć lat je biorę. Proszę je zabrać. Teraz."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Tabletki, odwodnienie i rodzina: trzy przyczyny naraz. Dwie można usunąć dzisiaj."
   },
   {
    "id": "migrena",
    "t": "Lek na migrenę i wypis z zaleceniem picia wody",
    "ok": -1,
    "wyj": "Migrena nie daje tarczy zastoinowej i pierwszego napadu.",
    "smierc": "Natalia wróciła do mieszkania z zaciągniętymi zasłonami. W nocy zakrzep objął żyły głębokie mózgu."
   },
   {
    "id": "zabieg",
    "t": "Od razu zabieg wewnątrznaczyniowy",
    "ok": 0,
    "wyj": "Rezerwuje się go dla chorych, którzy szybko się pogarszają mimo leczenia przeciwkrzepliwego."
   },
   {
    "id": "czekaj",
    "t": "Poczekać z leczeniem na wyniki badań genetycznych",
    "ok": -1,
    "wyj": "Wyniki przyjdą za tygodnie. Zakrzep rośnie dziś."
   }
  ],
  "wymaga": [
   "tarcza",
   "mrv"
  ],
  "bed": {
   "dno": {
    "tarcza": "zastoinowa"
   },
   "mowa": {
    "afazja": "nazywanie"
   },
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
   },
   "lp": {
    "masa": false,
    "cisnienie": "podwyższone",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   }
  },
  "exam": {
   "glos:glowa": "Wie, gdzie jest i jaki jest dzień. Co kilka zdań szuka słowa i denerwuje się, że go nie ma.",
   "reka:dlonP": "Uścisk trochę słabszy niż po lewej, ręka opada o centymetr.",
   "reka:dlonL": "Siła prawidłowa.",
   "mlotek:kolanoP": "Odruch kolanowy żywszy niż po lewej.",
   "mlotek:kolanoL": "Odruch kolanowy prawidłowy.",
   "steto:klatka": "Serce wolne, sportowe, miarowe. Płuca czyste."
  },
  "bedmap": {
   "Dno oka": {
    "zastoinowa": "tarcza"
   },
   "Nazywanie": {
    "zaburzone": "nazywanie"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "migrena",
    "t": "Młoda kobieta, ból głowy, światło przeszkadza. Najczęściej to migrena.",
    "spr": "Zapytaj, czy woli leżeć, i zajrzyj w dno oka.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "krwotok_podpajeczynowkowy",
    "t": "Wysiłek i ból głowy. Tętniak pęka właśnie wtedy.",
    "spr": "TK głowy. I pytanie, czy ból przyszedł nagle.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "hiponatremia",
    "t": "Maratończycy potrafią wypić za dużo. Mało sodu i jest napad.",
    "spr": "Sód. I sprawdź, ile naprawdę wypiła.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "padaczka",
    "t": "Pierwszy napad w życiu. Trzeba o tym pomyśleć.",
    "spr": "Padaczka nie daje czterech dni bólu. Szukaj przyczyny.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "guz_mozgu",
    "t": "Ból nad ranem, napad, obrzęk tarczy. To podręcznikowy guz.",
    "spr": "MR głowy.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "zakrzepica_zatok",
    "t": "Odwodnienie, a do tego może hormony. Krew nie tylko dopływa do mózgu, musi też z niego odpłynąć.",
    "spr": "Wenografia MR. Zapytaj rodzinę o zakrzepy.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "naczyniowe"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Napad i zgubione słowa: kora mózgu. Tarcza w oku mówi, że w całej czaszce jest za ciasno.",
    "co": "Nie przybyło guza ani wody z zewnątrz. Coś nie odpływa.",
    "pilne": "Codziennie jest gorzej, a dziś był pierwszy napad."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "lezenie"
    ],
    "t": "Zlew w dyżurce jest pełny, chociaż kran ledwo kapie. Kruk nie zakręca kranu. Szuka zatyczki.",
    "m": "Wszyscy sprawdzili tętnice, czyli którędy krew do mózgu wpływa. A kto sprawdził, którędy wypływa?"
   },
   {
    "wym": [
     "matka",
     "odwod"
    ],
    "t": "Kruk miesza kisiel dla kolegi z oddziału. Za mało wody i łyżka staje w kubku.",
    "m": "Zakrzepica w rodzinie, odwodnienie po maratonie. Brakuje trzeciego. Pytaliście, czy bierze leki. Zapytajcie, czy bierze tabletki. Dla niej to różnica."
   }
  ],
  "zrodla": [
   {
    "tytul": "Intracranial venous thrombosis (P. Vincent)",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2024-12-23",
    "url": "https://patient.info/doctor/neurology/intracranial-venous-thrombosis",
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
  "niesmiertelny": false,
  "nagly": {
   "n": "narastający obrzęk mózgu",
   "po": 4,
   "fx": "zrenica",
   "mon": {
    "hr": 52,
    "spo2": 93
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
   "t": "Natalia mówi coraz wolniej i zasypia w pół zdania. Prawa ręka zsuwa się z łóżka. Lewa źrenica jest szersza od prawej.",
   "op": [
    {
     "t": "Zabezpieczyć oddech, wezwać neurochirurga i od razu pilne TK",
     "ok": 1,
     "wyj": "Dwadzieścia minut później zespół stoi przy obrazie. Natalia ma rurkę, ma łóżko na OIOM-ie i ma czas."
    },
    {
     "t": "Zrobić punkcję, żeby zmniejszyć ciśnienie",
     "ok": -1,
     "wyj": "Upuszczenie płynu od dołu przy ucisku od góry kończy się wgłobieniem."
    },
    {
     "t": "Pozwolić jej się wyspać po napadzie",
     "ok": -1,
     "wyj": "To nie jest sen."
    },
    {
     "t": "Podać lek przeciwbólowy i zgasić światło",
     "ok": 0,
     "wyj": "Ból ustał, bo ustaje świadomość."
    }
   ],
   "dalej": "Źrenica nie reaguje już na światło.",
   "dobrze": "Teraz trzeba leczyć przyczynę: zakrzep.",
   "zle": "Do tomografu dojechała za późno."
  },
  "zwloka": {
   "od": 2,
   "t": "Natalia nie znajduje już co drugiego słowa.",
   "smierc": "Zakrzep zajął kolejne żyły, a mózg nie miał którędy oddać krwi."
  },
  "epilog": {
   "dobry": "Po trzech dniach leczenia ból słabnie, po tygodniu wracają słowa. Natalia bierze lek przeciwkrzepliwy przez kilka miesięcy, tabletek hormonalnych już nigdy. Pierwszy spacer: jedno okrążenie. Trener niósł wodę.",
   "zly": "Natalia chodzi i pracuje, ale słowa nadal czasem stoją za drzwiami. Na kubku w pracowni ma napis „to do kawy”.",
   "smierc": "Na stadionie ktoś powiesił numer startowy. Nikt nie wie kto. Trener wie."
  },
  "sceny": {
   "dobry": {
    "img": "epi_zyl",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Trzy miesiące później. Stadion, świt."
     ],
     [
      "trener",
      "Jedno okrążenie. Spacerem. Jak się źle poczujesz, siadamy."
     ],
     [
      "pacjentka",
      "Dobrze."
     ],
     [
      "trener",
      "Skasowałem tamtą wiadomość. A potem ją przywróciłem. Powinna tam być."
     ],
     [
      "pacjentka",
      "Radek. Idziemy."
     ],
     [
      "kruk",
      "Jak głowa, kiedy pani leży?"
     ],
     [
      "trener",
      "Śpi do siódmej. Pytam codziennie."
     ],
     [
      "pacjentka",
      "Żarówka. To jest żarówka. Wtedy nie mogłam znaleźć tego słowa."
     ],
     [
      "matka",
      "Powiedziałam całej rodzinie. Siostrze, siostrzenicom. Zadzwoniłam do każdej."
     ],
     [
      "kruk",
      "Którymś z tych telefonów mogła pani komuś uratować życie."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Korytarz poradni."
     ],
     [
      "pacjentka",
      "To jest… to się bierze do ust i… nie. Niech pan nie mówi! Gwizdek."
     ],
     [
      "trener",
      "Gwizdek."
     ],
     [
      "kruk",
      "Od niedzieli do czwartku minęły cztery dni. Tyle nam zajęło, żeby to potraktować poważnie."
     ],
     [
      "pacjentka",
      "Dużo słów mi zostało. Policzyłam."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. W dyżurce leży medal na wstążce."
     ],
     [
      "zielinski",
      "Trener go zostawił. Nie potrafił go zabrać."
     ],
     [
      "kruk",
      "Pytał o coś?"
     ],
     [
      "zielinski",
      "Czy by żyła, gdyby jej w poniedziałek odpisał co innego."
     ],
     [
      "kruk",
      "Niech pan mu dziś nie odpowiada. Jutro z nim usiądę."
     ]
    ]
   }
  }
 },
 "kil": {
  "id": "kil",
  "tytul": "Dyrygent bez orkiestry",
  "sub": "maestro rozdaje majątek i dyryguje oddziałem, a jego źrenice nie słuchają światła",
  "dz": "neurokila",
  "poziom": 4,
  "pacjent": {
   "n": "Konstanty Walewicz",
   "wiek": 57,
   "img": "er_kil"
  },
  "intro": "Wtorek, południe. Konstantego Walewicza (57 lat), dyrygenta, przywiozła żona prosto z próby. Od pół roku zapomina partytur, kupił trzy fortepiany i ogłosił, że napisze operę dla wszystkich miast Europy naraz. Dwóch lekarzy mówiło: wypalenie. Trzeci: otępienie.",
  "kruk": "Maestro dyryguje kroplówką. Kruk zapala mu latarkę przed okiem, potem podsuwa pod nos własny długopis. Kruk: „Na światło źrenice nie reagują wcale. A kiedy patrzy na mój długopis, zwężają się. Trzech lekarzy pytało go o stres. Żaden nie poświecił mu w oczy.”",
  "dowody": {
   "pamiec": {
    "t": "Od pół roku zapomina partytur, które znał na pamięć",
    "src": "objaw",
    "obj": "zaburzenia_pamieci",
    "start": true,
    "za": [
     "neurokila",
     "otepienie_czolowo_skroniowe"
    ]
   },
   "wielkosc": {
    "t": "Trzy fortepiany i opera dla całej Europy: urojenia wielkościowe",
    "src": "objaw",
    "obj": "objawy_psychotyczne",
    "start": true,
    "za": [
     "neurokila",
     "psychoza",
     "otepienie_czolowo_skroniowe"
    ]
   },
   "drzenie": {
    "t": "Drżą mu ręce i usta",
    "src": "objaw",
    "obj": "drzenie",
    "start": true,
    "za": [
     "neurokila"
    ]
   },
   "zrenice": {
    "t": "Źrenice nie zwężają się na światło, zwężają się przy patrzeniu z bliska",
    "src": "badanie przy łóżku",
    "obj": "nierowne_zrenice",
    "za": [
     "neurokila"
    ],
    "pr": [
     "otepienie_czolowo_skroniowe",
     "psychoza",
     "guz_mozgu"
    ]
   },
   "rys": {
    "t": "W zegarze powtarzają się te same cyfry, spirala drży",
    "src": "badanie przy łóżku",
    "obj": "zaburzenia_wykonawcze",
    "za": [
     "neurokila",
     "otepienie_czolowo_skroniowe"
    ],
    "pr": [
     "psychoza"
    ]
   },
   "bole": {
    "t": "Od lat miewa przeszywające bóle nóg, jak rażenie prądem",
    "src": "rozmowa: żona",
    "obj": "bole_strzelajace",
    "za": [
     "neurokila"
    ]
   },
   "trzezwy": {
    "t": "Nie pije od dwudziestu lat i je normalnie",
    "src": "rozmowa: żona",
    "pr": [
     "wernicke"
    ]
   },
   "trasa": {
    "t": "Dwadzieścia pięć lat temu po trasie miał bezbolesne owrzodzenie i wysypkę na dłoniach",
    "src": "rozmowa: inspicjent",
    "za": [
     "neurokila"
    ]
   },
   "przerwane": {
    "t": "Dostał wtedy jeden zastrzyk, na kontrolę już nie poszedł",
    "src": "rozmowa: inspicjent",
    "za": [
     "neurokila"
    ]
   },
   "list": {
    "t": "Stary list: „idź wreszcie do lekarza, to samo mam i ja”",
    "src": "wizyta: garderoba",
    "za": [
     "neurokila"
    ]
   },
   "bazgroly": {
    "t": "W partyturze ostatnie notatki to drżące kreski, dawne są kaligraficzne",
    "src": "wizyta: garderoba",
    "obj": "zaburzenia_wykonawcze",
    "za": [
     "neurokila"
    ]
   },
   "mr": {
    "t": "MR: zanik kory czołowej i skroniowej, bez guza i bez zawałów",
    "src": "obrazowanie",
    "za": [
     "neurokila",
     "otepienie_czolowo_skroniowe"
    ],
    "pr": [
     "guz_mozgu",
     "otepienie_naczyniowe"
    ]
   },
   "sero": {
    "t": "Testy kiłowe z krwi dodatnie, dwoma metodami",
    "src": "badanie krwi",
    "za": [
     "neurokila"
    ],
    "pr": [
     "otepienie_naczyniowe"
    ]
   },
   "plyn": {
    "t": "Płyn: limfocyty, wysokie białko, dodatni odczyn VDRL",
    "src": "badanie płynu",
    "za": [
     "neurokila"
    ],
    "pr": [
     "otepienie_czolowo_skroniowe",
     "psychoza",
     "wernicke"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Konstanty Walewicz",
    "rola": "pacjent, 57 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Ciszej, drugie skrzypce! Pan się spóźnił. Wszyscy się spóźniają, a ja mam tak mało czasu.",
      "op": [
       {
        "t": "Nad czym pan pracuje, maestro?",
        "do": "opera"
       },
       {
        "t": "Chorował pan kiedyś poważnie?",
        "do": "choroba"
       },
       {
        "t": "Sypia pan?",
        "do": "sen"
       }
      ]
     },
     "opera": {
      "t": "Opera dla całej Europy, wszystkie miasta naraz. Kupiłem trzy fortepiany. Nie wiem tylko, gdzie je postawili.",
      "op": [
       {
        "t": "Wróćmy do pierwszego taktu.",
        "do": "s"
       }
      ]
     },
     "choroba": {
      "t": "Ja? Nigdy. Raz. W Lizbonie. Leon wie. Leon obiecał nie mówić.",
      "op": [
       {
        "t": "Wróćmy do pierwszego taktu.",
        "do": "s"
       }
      ]
     },
     "sen": {
      "t": "Nie ma kiedy. Jak zamykam oczy, muzyka się kończy. Boję się, że nie wróci.",
      "op": [
       {
        "t": "Wróćmy do pierwszego taktu.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "zrenice": {
      "t": "Proszę zabrać to światło. Światło jest na scenę."
     },
     "trasa": {
      "t": "Lizbona. Marzec, miałem nowy frak. Była taka dziewczyna… Nie pamiętam, jak miała na imię. Jak to możliwe, że nie pamiętam?"
     },
     "bazgroly": {
      "t": "To nie moje. To pisał jakiś stary człowiek, któremu trzęsą się ręce. Proszę to schować."
     }
    },
    "domysl": "Na to pytanie odpowie dyrekcja. Czy ja mam dziś koncert?"
   },
   "zona": {
    "n": "Helena Walewicz",
    "rola": "żona, 54 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Dwóch lekarzy powiedziało: wypalenie. Trzeci dał mi ulotkę o otępieniu. A on wczoraj oddał portierowi nasz samochód i pocałował go w czoło.",
      "op": [
       {
        "t": "Czy mąż pije?",
        "do": "alkohol"
       },
       {
        "t": "Skarżył się na jakieś bóle?",
        "do": "nogi"
       },
       {
        "t": "Czy jest coś, o czym w domu się nie mówiło?",
        "do": "tajemnica"
       }
      ]
     },
     "alkohol": {
      "t": "Nie. Od dwudziestu lat ani kropli. Je normalnie, pilnuję tego. Tylko tego jeszcze umiem dopilnować.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "trzezwy"
     },
     "nogi": {
      "t": "Nogi, od lat. Siedzi i nagle krzyczy, jakby go prąd przeszył. Mówił, że to od stania przy pulpicie. Wierzyłam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "bole"
     },
     "tajemnica": {
      "t": "O co pan pyta? (obraca obrączkę) Pobraliśmy się dwadzieścia lat temu. Umówiliśmy się, że o wcześniejsze sprawy nie pytamy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "trasa": {
      "t": "Przed naszym ślubem. Czyli mnie nie zdradził. Boże, on jest ciężko chory, a mnie ulżyło."
     },
     "sero": {
      "t": "Czyli ja też. Dobrze. Proszę pobrać krew teraz, póki mam odwagę."
     },
     "rys": {
      "t": "Rysował mi zegary na serwetkach. Zawsze dziesiąta dwadzieścia, o tej się poznaliśmy. A tu nie ma nawet dziesiątki."
     }
    },
    "domysl": "Nie wiem. Codziennie rano sprawdzam, ile go jeszcze zostało."
   },
   "inspicjent": {
    "n": "Leon Sroka",
    "rola": "inspicjent, 63 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Trzydzieści lat stoję za kulisami i daję mu znak do wejścia. Od wiosny patrzy na mój znak i nie wie, co to znaczy.",
      "op": [
       {
        "t": "Był pan z nim w Lizbonie?",
        "do": "lizbona"
       },
       {
        "t": "Co się zmieniło na próbach?",
        "do": "proby"
       }
      ]
     },
     "lizbona": {
      "t": "Byłem. (poprawia słuchawki na szyi) Dałem mu słowo, że nie będę o tym mówił.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "proby": {
      "t": "Batuta mu drżała, więc ją złamał. Powiedział orkiestrze, że to budynek się trzęsie. Osiemdziesiąt osób i nikt się nie odezwał.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "list": {
      "t": "Znalazł pan. Miał rankę. Nie bolała, więc się śmiał. Potem wysypkę na dłoniach. To było dwadzieścia pięć lat temu. Myślałem, że się wyleczył.",
      "daje": "trasa"
     },
     "trasa": {
      "t": "Dostał jeden zastrzyk. Na drugą wizytę nie poszedł, bo była premiera. Potem trasa, potem następna premiera. Przypominałem mu. Za rzadko.",
      "daje": "przerwane"
     },
     "zrenice": {
      "t": "Był u nas kiedyś stary aktor, miał takie same oczy. Dobrze, powiem. Konstanty zachorował w Lizbonie. Najpierw ranka, potem wysypka na dłoniach. Dwadzieścia pięć lat temu.",
      "daje": "trasa"
     }
    },
    "domysl": "Nie wiem. A gdybym wiedział, nie jestem pewien, czy bym powiedział. Jeszcze nie."
   }
  },
  "wizyta": {
   "n": "Garderoba maestra",
   "img": "scene_kil",
   "hit": "scene_kil",
   "h": 2,
   "t": "Leon otwiera ci garderobę własnym kluczem i zostaje na korytarzu. Światła wokół lustra jeszcze się palą. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "walizka": {
     "n": "walizka z listami",
     "t": "Listy przewiązane wstążką, stempel z Lizbony sprzed ćwierćwiecza. W jednym: „Kostku, idź wreszcie do lekarza, to samo mam i ja”.",
     "daje": "list"
    },
    "pulpit": {
     "n": "partytura",
     "t": "Stare uwagi pisane jak na zaproszeniu ślubnym. Ostatnie to drżące kreski, jedna wychodzi poza kartkę.",
     "daje": "bazgroly"
    },
    "batuta": {
     "n": "złamana batuta",
     "t": "Batuta pęknięta w połowie. Uchwyt starty od mocnego ściskania."
    },
    "koperty": {
     "n": "koperty",
     "t": "Nieotwarte: rachunki, dwa wezwania, trzy faktury za fortepiany."
    },
    "frak": {
     "n": "frak",
     "t": "Guziki zapięte krzywo, o jeden w dół. Za czasów Leona to się nie zdarzało."
    },
    "lustro": {
     "n": "lustro",
     "t": "Na ramie karteczka jego ręką: „Nazywasz się Konstanty”."
    },
    "fotel": {
     "n": "fotel",
     "t": "Na oparciu szal żony. Czekała tu wiele wieczorów."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Środa. Maestro ustawił chorych z sali numer cztery w półkole i uczy ich wchodzić na raz. Dwóch już umie."
   },
   "3": {
    "t": "Czwartek. Dziś nie dyryguje. Siedzi i pyta żonę, kto kupił te kwiaty."
   }
  },
  "zlecenia": {
   "mr": {
    "n": "MR głowy z kontrastem",
    "h": 2,
    "t": "Zanik kory czołowej i skroniowej, większy, niż wypada w tym wieku. Guza i zawałów nie ma. Sam zanik nie mówi, co go zrobiło.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_zanik"
    }
   },
   "sero": {
    "n": "Testy w kierunku kiły z krwi",
    "h": 2,
    "t": "Dodatnie dwiema metodami: niekrętkową i krętkową. Test krętkowy zostaje dodatni po dawnym zakażeniu, więc o mózgu rozstrzygnie płyn.",
    "daje": "sero"
   },
   "lp": {
    "n": "Punkcja lędźwiowa z badaniem płynu",
    "h": 2,
    "t": "Limfocyty, wysokie białko i dodatni odczyn VDRL: zakażenie dotyczy układu nerwowego.",
    "daje": "plyn",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    },
    "ryz": {
     "id": "lp_bez_tk",
     "zanim": [
      "mr"
     ],
     "naj": "Zrób MR głowy.",
     "fx": "zrenica",
     "t": "Splątany chory bez obrazu głowy. Maestro zrywa się z igłą w plecach, potem milknie i nie odpowiada na pytania. Igła wyjęta."
    }
   },
   "b12": {
    "n": "Witamina B12, tarczyca, elektrolity",
    "h": 1,
    "t": "W normie. Dobrze, że sprawdzone: te przyczyny otępienia też się leczy."
   },
   "hiv": {
    "n": "Test w kierunku HIV",
    "h": 1,
    "t": "Ujemny. Przy kile robi się go zawsze."
   },
   "psych": {
    "n": "Obserwacja na oddziale psychiatrycznym",
    "h": 4,
    "t": "Rozpoznanie: zespół maniakalny do wyjaśnienia. Wyjaśnienie wróciło do ciebie razem z pacjentem.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "penicylina",
    "t": "Penicylina G dożylnie, pełny kurs szpitalny",
    "ok": 1,
    "wyj": "To leczenie z wyboru w kile układu nerwowego."
   },
   {
    "id": "nadzor",
    "t": "Nadzór w pierwszej dobie: możliwa reakcja Jarischa-Herxheimera",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "er_kil",
     "d": [
      [
       "tekst",
       "Kilka godzin po pierwszej dawce."
      ],
      [
       "pacjent",
       "Zimno. Kto kulisy otworzył?"
      ],
      [
       "zielinski",
       "Dreszcze i gorączka. Uczulenie? Odstawiamy?"
      ],
      [
       "kruk",
       "Nie. Tak reaguje ciało, gdy bakterie giną wszystkie naraz. Leczymy dalej. Tylko ktoś miał przy nim siedzieć od początku."
      ]
     ]
    },
    "wyj": "Gorączka i dreszcze po pierwszej dawce to nie uczulenie. Przy porażeniu postępującym zdarzają się wtedy napady i udary."
   },
   {
    "id": "kontrola",
    "t": "Kontrolne badania i badanie żony",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Dzień wypisu."
      ],
      [
       "zona",
       "A ja? Mnie nikt o nic nie zapytał."
      ],
      [
       "kruk",
       "Przeoczyliśmy to. Pani też musi się zbadać. A mąż dostaje terminy kontroli, na piśmie."
      ],
      [
       "zona",
       "Proszę mówić wprost. Dwadzieścia lat o to nie pytaliśmy. Wystarczy."
      ]
     ]
    },
    "wyj": "Skuteczność leczenia sprawdza się w kolejnych miesiącach. Partnerka powinna wiedzieć i się zbadać."
   },
   {
    "id": "neurolep",
    "t": "Lek przeciwpsychotyczny i wypis pod opiekę żony",
    "ok": -1,
    "wyj": "Urojenia przycichną. Krętki nie.",
    "smierc": "Maestro był spokojny przez dwa miesiące. Potem przyszły napady, a po nich już się nie obudził."
   },
   {
    "id": "otep",
    "t": "Lek na otępienie i kontrola za pół roku",
    "ok": -1,
    "wyj": "To jest jedno z nielicznych otępień z leczoną przyczyną. Pół roku to dużo kory."
   },
   {
    "id": "jedna",
    "t": "Jeden zastrzyk penicyliny domięśniowo, jak we wczesnej kile",
    "ok": -1,
    "wyj": "Wystarcza we wczesnej kile. W płynie mózgowo-rdzeniowym stężenie byłoby za małe."
   }
  ],
  "wymaga": [
   "zrenice",
   "plyn"
  ],
  "bed": {
   "oczy": {
    "argyll": true
   },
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
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty; próbki do badań",
    "upust": false
   }
  },
  "exam": {
   "glos:glowa": "Mówi pięknie, głośno i nie na temat. Trudne słowa rozmazują mu się na końcach. Datę podaje sprzed dwóch lat.",
   "reka:dlonP": {
    "t": "Siła prawidłowa. Wyciągnięte dłonie drżą.",
    "daje": "drzenie"
   },
   "reka:dlonL": {
    "t": "Siła prawidłowa. Wyciągnięte dłonie drżą.",
    "daje": "drzenie"
   },
   "mlotek:kolanoP": "Odruchy kolanowe żywe.",
   "mlotek:kolanoL": "Odruchy kolanowe żywe.",
   "steto:klatka": "Serce miarowe, bez szmerów. Płuca czyste."
  },
  "bedmap": {
   "Źrenice": {
    "Argyll": "zrenice"
   },
   "Spirala i zegar": "rys",
   "Punkcja lędźwiowa": "plyn"
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "otepienie_czolowo_skroniowe",
    "t": "Zmiana osobowości, brak hamulców, pięćdziesiąt siedem lat. Otępienie czołowo-skroniowe zaczyna się właśnie tak.",
    "spr": "MR i źrenice. Otępienie nie psuje reakcji na światło.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "guz_mozgu",
    "t": "Płat czołowy lubi takie numery. Guz potrafi kupić trzy fortepiany.",
    "spr": "MR głowy.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "psychoza",
    "t": "Opera dla całej Europy. Może to po prostu mania.",
    "spr": "Zbadaj neurologicznie. Mania nie rusza źrenic.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "otepienie_naczyniowe",
    "t": "Drobne zawały dają podobny obraz, krok po kroku.",
    "spr": "MR pokaże zawały, jeśli są.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "wernicke",
    "t": "Splątanie i oczy. Zapytałbym o alkohol i jedzenie.",
    "spr": "Żona wie, czy pije.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "neurokila",
    "t": "Źrenica, która widzi bliskie, a nie widzi światła. Podręcznik daje na to jedno słowo i nikt go nie chce powiedzieć na głos.",
    "spr": "Testy z krwi, płyn. I przyjaciel, który milczy.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "zapalenie"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Pamięć, hamulce, plany na całą Europę: to kora. Źrenice są tylko podpisem.",
    "co": "To nie kora umiera sama. Coś ją od lat drażni, a w płynie są limfocyty.",
    "pilne": "Czekało ćwierć wieku, więc nie są to minuty. Ale każdy tydzień kosztuje pamięć."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "zrenice"
    ],
    "t": "Czujnik światła na korytarzu się zepsuł. Lampa nie reaguje na dzień ani na noc, ale gdy Kruk podchodzi blisko, zapala się.",
    "m": "Źrenica nie zwęża się od światła, ale zwęża się, gdy patrzy z bliska. To jest podpis jednej choroby. Starej, wstydliwej i do wyleczenia."
   },
   {
    "wym": [
     "bole",
     "pamiec"
    ],
    "t": "Stroiciel ogląda fortepian w holu. „Mól”, mówi. „Wszedł dwadzieścia lat temu, a pan go słyszy dopiero dziś.”",
    "m": "Pół roku temu to on zaczął kupować fortepiany. Zakaził się dużo wcześniej. Zapytajcie Leona o Lizbonę. I nie czerwieńcie się przy tym."
   }
  ],
  "zrodla": [
   {
    "tytul": "Syphilis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-08",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis",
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
  "niesmiertelny": false,
  "nagly": {
   "n": "napad drgawkowy",
   "po": 5,
   "fx": "drgawki",
   "mon": {
    "hr": 132,
    "spo2": 90
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
   "t": "Maestro unosi ręce do wielkiego finału. Lewa zaczyna drgać, potem prawa, potem całe ciało. Chorzy z półkola cofają się pod ścianę.",
   "op": [
    {
     "t": "Na bok, coś miękkiego pod głowę, liczyć czas, przygotować lek",
     "ok": 1,
     "wyj": "Napad kończy się po minucie. Maestro oddycha. Ktoś z półkola liczył na głos, równo jak metronom."
    },
    {
     "t": "Przytrzymać mu ręce, żeby nie połamał",
     "ok": 0,
     "wyj": "Ręce i tak wygrywają. Barku szkoda."
    },
    {
     "t": "Wcisnąć między zęby złożony szal",
     "ok": -1,
     "wyj": "Szal zatyka usta, a ślina nie ma którędy wypłynąć."
    },
    {
     "t": "Podać wodę, żeby się ocknął",
     "ok": -1,
     "wyj": "Woda idzie do płuc."
    }
   ],
   "dalej": "Leży na wznak, oddech świszczy.",
   "dobrze": "Napady należą do tej choroby. Leczenie przyczyny nie może już czekać.",
   "zle": "Zachłysnął się w trakcie napadu."
  },
  "zwloka": {
   "od": 4,
   "t": "Maestro nie poznaje dziś żony przez całe przedpołudnie.",
   "smierc": "Kolejne napady przeszły w stan, z którego się nie obudził."
  },
  "epilog": {
   "dobry": "Po leczeniu urojenia znikają, ręce się uspokajają. Nie wszystko wraca: wielkich symfonii maestro już nie poprowadzi z pamięci. Prowadzi z nut, krótszy program, z Leonem w kulisie. Dwa fortepiany przyjęto do zwrotu.",
   "zly": "Choroba stanęła, ale to, co zabrała, zostało zabrane. Maestro słucha nagrań i pyta, kto tak pięknie dyryguje.",
   "smierc": "Orkiestra zagrała bez dyrygenta. Leon dał znak do pierwszego taktu, a potem opuścił rękę."
  },
  "sceny": {
   "dobry": {
    "img": "epi_kil",
    "fx": "lampa",
    "d": [
     [
      "tekst",
      "Pół roku później. Opera, próba generalna z publicznością."
     ],
     [
      "pacjent",
      "Leonie. Trochę się boję."
     ],
     [
      "inspicjent",
      "Dam znak. Jak zawsze."
     ],
     [
      "zona",
      "Zaznaczyłam ci oddechy, na czerwono. Gdybyś się zgubił, patrz na mnie. Siedzę w pierwszym rzędzie."
     ],
     [
      "kruk",
      "Był pan na kontroli?"
     ],
     [
      "pacjent",
      "Dwadzieścia pięć lat temu nie poszedłem na kontrolę, bo była premiera."
     ],
     [
      "kruk",
      "A dziś?"
     ],
     [
      "pacjent",
      "Dziś też jest. O ósmej rano byłem w poradni."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Rok później. Korytarz poradni. Z radia w dyżurce leci symfonia."
     ],
     [
      "pacjent",
      "Kto to prowadzi? Dobry. Trochę za szybki w drugiej części."
     ],
     [
      "zona",
      "To ty, Kostku. Wiedeń, osiemnaście lat temu."
     ],
     [
      "pacjent",
      "Tak? No, to nie był taki dobry."
     ],
     [
      "kruk",
      "Trzech lekarzy czytało jego papiery. Latarka kosztuje mniej niż teczka na te papiery."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na biurku leży złamana batuta."
     ],
     [
      "inspicjent",
      "Dwadzieścia pięć lat milczałem, bo mnie prosił. Myślałem, że to lojalność."
     ],
     [
      "kruk",
      "Była. Tylko że to my powinniśmy byli zapytać wcześniej."
     ],
     [
      "inspicjent",
      "Pan by to z niego wyciągnął?"
     ],
     [
      "kruk",
      "Nie wiem, panie Leonie. Niech pan usiądzie."
     ]
    ]
   }
  }
 },
 "ins": {
  "id": "ins",
  "tytul": "Pierwszy kurs",
  "sub": "motornicza z „padaczką”, której napady nigdy nie przychodzą po śniadaniu",
  "dz": "insulinoma",
  "poziom": 4,
  "pacjent": {
   "n": "Weronika Maj",
   "wiek": 36,
   "img": "er_ins"
  },
  "intro": "Piątek, siódma rano. Weronikę Maj (36 lat), motorniczą, przywiozło pogotowie z zajezdni. O czwartej trzydzieści mówiła od rzeczy, potem miała drgawki. Od roku leczona na padaczkę, trzecim już lekiem. Bez skutku.",
  "kruk": "Kruk czyta kartę i je drożdżówkę. Pacjentka patrzy na drożdżówkę, nie na Kruka. Kruk: „Cztery napady i wszystkie przed szóstą rano. Padaczka nie nosi zegarka. Głód nosi. Kiedy pani ostatnio jadła?”",
  "dowody": {
   "napady": {
    "t": "Od roku napady drgawkowe i chwile dziwnego zachowania",
    "src": "objaw",
    "obj": "napady",
    "start": true,
    "za": [
     "insulinoma",
     "padaczka"
    ],
    "pr": [
     "migrena"
    ]
   },
   "leki": {
    "t": "Trzeci lek przeciwpadaczkowy i żadnej poprawy",
    "src": "objaw",
    "start": true,
    "za": [
     "insulinoma",
     "zaburzenia_czynnosciowe"
    ]
   },
   "poty": {
    "t": "Przed napadem zlewa ją pot i drżą ręce",
    "src": "objaw",
    "obj": "poty_drzenie",
    "start": true,
    "za": [
     "insulinoma"
    ]
   },
   "pora": {
    "t": "Napady zawsze na czczo: przed śniadaniem albo gdy ominie posiłek",
    "src": "rozmowa: mąż",
    "za": [
     "insulinoma"
    ],
    "pr": [
     "tia",
     "guz_mozgu"
    ]
   },
   "sok": {
    "t": "Po soku wraca do siebie w kilka minut",
    "src": "rozmowa: mąż",
    "za": [
     "insulinoma"
    ],
    "pr": [
     "padaczka",
     "upojenie_alkoholowe"
    ]
   },
   "noc": {
    "t": "Co noc wstaje, żeby zjeść coś słodkiego, i wstydzi się o tym mówić",
    "src": "rozmowa: pacjentka",
    "za": [
     "insulinoma"
    ]
   },
   "tyje": {
    "t": "W rok przytyła czternaście kilo",
    "src": "rozmowa: pacjentka",
    "za": [
     "insulinoma"
    ]
   },
   "alkomat": {
    "t": "Alkomat w zajezdni: zero, dwa razy",
    "src": "rozmowa: dyspozytor",
    "pr": [
     "upojenie_alkoholowe"
    ]
   },
   "petla": {
    "t": "Raz stanęła na pętli i nie wiedziała, gdzie jest. Batonik pomógł",
    "src": "rozmowa: dyspozytor",
    "obj": "splatanie",
    "za": [
     "insulinoma"
    ]
   },
   "lodowka": {
    "t": "Lodówka pełna soków, papierki po cukierkach na stole",
    "src": "wizyta: mieszkanie",
    "za": [
     "insulinoma"
    ]
   },
   "budzik": {
    "t": "Budzik nastawiony na drugą w nocy, podpis: „zjedz”",
    "src": "wizyta: mieszkanie",
    "za": [
     "insulinoma"
    ]
   },
   "mr": {
    "t": "MR głowy prawidłowy",
    "src": "obrazowanie",
    "pr": [
     "guz_mozgu"
    ]
   },
   "eeg": {
    "t": "EEG po śniadaniu prawidłowe",
    "src": "badanie"
   },
   "glodowka": {
    "t": "Próba głodowa: w objawach glukoza bardzo niska, po cukrze objawy mijają",
    "src": "badanie pod nadzorem",
    "za": [
     "insulinoma"
    ],
    "pr": [
     "padaczka",
     "zaburzenia_czynnosciowe",
     "tia"
    ]
   },
   "peptyd": {
    "t": "Przy niskiej glukozie insulina i peptyd C wysokie, leków przeciwcukrzycowych we krwi brak",
    "src": "badanie krwi",
    "za": [
     "insulinoma"
    ],
    "pr": [
     "zaburzenia_czynnosciowe"
    ]
   },
   "eus": {
    "t": "Ultrasonografia endoskopowa: mały guzek w trzonie trzustki",
    "src": "obrazowanie",
    "za": [
     "insulinoma"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Weronika Maj",
    "rola": "pacjentka, 36 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Kto wziął mój kurs? Proszę mi powiedzieć, że nikomu nic się nie stało. Nie pamiętam, czy ruszyłam.",
      "op": [
       {
        "t": "Co pani czuje tuż przed napadem?",
        "do": "przed"
       },
       {
        "t": "Zmieniła się pani waga w ostatnim roku?",
        "do": "waga"
       },
       {
        "t": "Śpi pani całą noc?",
        "do": "sen"
       }
      ]
     },
     "przed": {
      "t": "Zimny pot. Ręce mi się trzęsą i robię się zła na wszystkich. Raz nawrzeszczałam na męża o kubek. A potem już tylko sufit karetki.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "waga": {
      "t": "Czternaście kilo. Każdy lekarz mi mówi: mniej jeść. Próbowałam. Wtedy jest najgorzej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "tyje"
     },
     "sen": {
      "t": "Tak. Śpię. Normalnie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "lodowka": {
      "t": "Był pan u nas w kuchni. Wstaję w nocy i jem. Na stojąco, po ciemku, cukier łyżką. Mówię, że śpię, bo mi wstyd.",
      "daje": "noc"
     },
     "budzik": {
      "t": "Jak o drugiej nie zjem, to o piątej mam napad. Sama do tego doszłam. Nikomu nie mówiłam. Kto by uwierzył, że grubej babie szkodzi, jak nie je?",
      "daje": "noc"
     },
     "sok": {
      "t": "Mówiłam lekarce, że po soku mi przechodzi. Powiedziała, że to sugestia."
     },
     "peptyd": {
      "t": "Czyli to nie głowa. I nie dlatego, że nie mam silnej woli."
     }
    },
    "domysl": "Nie wiem. Rok temu bym jeszcze zgadywała. Teraz już nie mam siły."
   },
   "maz": {
    "n": "Łukasz Maj",
    "rola": "mąż, 38 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Na bok, coś miękkiego pod głowę, patrzę na zegarek. Czwarty raz w tym roku. Syn też już umie. Ma dziewięć lat.",
      "op": [
       {
        "t": "O jakiej porze to się dzieje?",
        "do": "pora"
       },
       {
        "t": "Coś jej wtedy pomaga?",
        "do": "co"
       }
      ]
     },
     "pora": {
      "t": "Rano. Zanim coś zje. I raz w Wigilię, jak czekaliśmy z kolacją na moich rodziców. Spóźnili się dwie godziny.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "pora"
     },
     "co": {
      "t": "Sok. Jak jeszcze przełyka, daję jej sok i po paru minutach wraca. Mówiłem to lekarzowi. Nawet nie podniósł głowy znad klawiatury.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "sok"
     }
    },
    "przedstaw": {
     "noc": {
      "t": "Wiem. Słyszę, jak otwiera lodówkę. Udaję, że śpię. Nie chciałem, żeby jej było wstyd."
     },
     "lodowka": {
      "t": "Ja to kupuję. Piętnaście kartonów w tygodniu. Nie wiem, co jej jest, ale wiem, że bez tego ją stracę."
     },
     "eus": {
      "t": "Tyle? To jest wielkości groszku. Rok."
     }
    },
    "domysl": "Nie wiem. Wiem tylko, o której się zaczyna. Już śpię z budzikiem."
   },
   "dyspozytor": {
    "n": "Henryk Baran",
    "rola": "dyspozytor, 59 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "To ja dzwoniłem po karetkę. Siedziała w kabinie i mówiła do mnie, ale to nie były słowa.",
      "op": [
       {
        "t": "Zdarzyło się to już wcześniej?",
        "do": "dziwne"
       },
       {
        "t": "Sprawdzał pan, czy nie piła?",
        "do": "alkomat"
       }
      ]
     },
     "alkomat": {
      "t": "Musiałem. Dwa razy w tym roku, przy ludziach. Dwa razy zero. Dmuchała w ten alkomat i płakała.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "alkomat"
     },
     "dziwne": {
      "t": "Nie. Nic takiego, co bym zapisał.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "pora": {
      "t": "W marcu stanęła na pętli i zapytała mnie, jaki to numer. Nie wiedziała, gdzie jest. Dałem jej batonik, przeszło, pojechała. Nie wpisałem tego. Ona ma dziecko i kredyt. A mogła wjechać w ludzi.",
      "daje": "petla"
     },
     "alkomat": {
      "t": "Jest coś jeszcze. W marcu nie wiedziała, gdzie jest. Stała na pętli i patrzyła na mnie jak na obcego. Batonik i przeszło. Nie zgłosiłem tego.",
      "daje": "petla"
     }
    },
    "domysl": "Nie wiem. Powinienem był wcześniej o to zapytać. Nie pan mnie, ja ją."
   }
  },
  "wizyta": {
   "n": "Kuchnia państwa Majów",
   "img": "scene_ins",
   "hit": "scene_ins",
   "h": 2,
   "t": "Pan Łukasz otwiera drzwi o świcie. W kuchni nikt nie zgasił lodówki. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "lodowka": {
     "n": "lodówka",
     "t": "Soki, soki, dżem, soki. Dwa kartony otwarte jednocześnie.",
     "daje": "lodowka"
    },
    "budzik": {
     "n": "budzik",
     "t": "Nastawiony na drugą w nocy. Na karteczce: „zjedz”. Podkreślone dwa razy.",
     "daje": "budzik"
    },
    "slodycze": {
     "n": "papierki",
     "t": "Czekoladki, batony, landrynki. Papierki złożone równo i schowane pod pudełko.",
     "daje": "lodowka"
    },
    "leki": {
     "n": "pudełko na leki",
     "t": "Przegródki na cały tydzień. Leki przeciwpadaczkowe brane co do dnia. Leków na cukrzycę w domu nie ma."
    },
    "butelki": {
     "n": "butelki na podłodze",
     "t": "Rozlany sok. Tu ją dziś znalazł."
    },
    "kurtka": {
     "n": "kurtka motorniczej",
     "t": "W kieszeni sześć saszetek cukru z baru na pętli."
    },
    "okno": {
     "n": "okno",
     "t": "Czwarta rano, miasto śpi. Zajezdnia już nie."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Sobota. Śniadanie spóźniło się o godzinę. Pani Weronika nakrzyczała na salową, a potem płakała i przepraszała, cała mokra od potu.",
    "daje": [
     "poty"
    ]
   }
  },
  "zlecenia": {
   "mr": {
    "n": "MR głowy",
    "h": 2,
    "t": "Prawidłowy.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_brain"
    }
   },
   "eeg": {
    "n": "EEG",
    "h": 1,
    "t": "Zapis prawidłowy. Zrobiony kwadrans po śniadaniu.",
    "daje": "eeg",
    "obraz": {
     "typ": "eeg",
     "k": "norma"
    }
   },
   "glodowka": {
    "n": "Próba głodowa na oddziale, pod nadzorem",
    "h": 3,
    "t": "W czternastej godzinie pot, drżenie, dziwne odpowiedzi. Glukoza bardzo niska. Po podaniu cukru wszystko mija. Trzy warunki naraz: to triada Whipple’a.",
    "daje": "glodowka",
    "ryz": {
     "id": "glod_bez_nadzoru",
     "zanim": [
      "pora",
      "sok"
     ],
     "naj": "Zapytaj męża, kiedy są napady i co pomaga.",
     "fx": "drgawki",
     "t": "Zleciłeś głodówkę, ale nie powiedziałeś personelowi, czego się spodziewać. Nikt nie mierzył cukru. O szóstej salowa znalazła pacjentkę w drgawkach.",
     "nagly": {
      "t": "Pani Weronika drży na podłodze, zlana potem. Kroplówki nie ma. Glukometr pokazuje „LO”.",
      "fx": "drgawki",
      "mon": {
       "hr": 128,
       "spo2": 91
      },
      "op": [
       {
        "t": "Glukoza dożylnie, a gdy nie ma dostępu, glukagon",
        "ok": 1,
        "wyj": "Po kilku minutach otwiera oczy i pyta o godzinę."
       },
       {
        "t": "Wlać jej sok do ust",
        "ok": -1,
        "wyj": "Nieprzytomna nie połyka. Sok jest w oskrzelach."
       },
       {
        "t": "Dołożyć lek przeciwpadaczkowy",
        "ok": 0,
        "wyj": "Nic się nie zmienia. Mózg nie ma czym pracować."
       },
       {
        "t": "Czekać, aż minie, jak zwykle",
        "ok": -1,
        "wyj": "Zwykle ktoś dawał jej sok."
       }
      ],
      "zle": "Mózg był za długo bez cukru."
     }
    }
   },
   "peptyd": {
    "n": "Insulina, peptyd C i leki przeciwcukrzycowe w próbce z napadu",
    "h": 1,
    "t": "Insulina i peptyd C wysokie, choć cukier niski. Leków przeciwcukrzycowych brak. Ktoś produkuje insulinę bez pytania.",
    "daje": "peptyd",
    "wym": [
     "glodowka"
    ]
   },
   "eus": {
    "n": "Ultrasonografia endoskopowa trzustki",
    "h": 2,
    "t": "W trzonie trzustki ciemny, okrągły guzek, trochę większy niż centymetr.",
    "daje": "eus",
    "wym": [
     "peptyd"
    ],
    "obraz": {
     "typ": "skan",
     "img": "scan_eus_trzustka",
     "w": [
      78,
      62,
      11
     ]
    }
   },
   "dieta": {
    "n": "Konsultacja: dieta odchudzająca",
    "h": 2,
    "t": "Trzy małe posiłki i żadnych przekąsek po osiemnastej. O czwartej rano pielęgniarka znajduje pacjentkę zlaną potem.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "chir",
    "t": "Operacja: wyłuszczenie guzka trzustki w ośrodku z doświadczeniem",
    "ok": 1,
    "wyj": "Większość tych guzów jest pojedyncza i łagodna, a operacja zwykle leczy na stałe."
   },
   {
    "id": "jedz",
    "t": "Do operacji: częste posiłki, w nocy też, i lek hamujący wydzielanie insuliny (diazoksyd)",
    "pom": true,
    "brak": {
     "img": "er_ins",
     "d": [
      [
       "tekst",
       "Kilka nocy przed operacją. Czwarta rano."
      ],
      [
       "nowicka",
       "Jest mokra od potu i nie wie, gdzie jest. Cukier bardzo niski."
      ],
      [
       "kruk",
       "Glukoza, teraz. Zaplanowaliśmy operację, a o jedzeniu w nocy nikt nie pomyślał. Kanapka przy łóżku i lek, który przyhamuje insulinę."
      ],
      [
       "tekst",
       "Po glukozie pani Weronika odpowiada całym zdaniem. Od tej nocy przy łóżku stoi kanapka."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Do czasu zabiegu nie wolno jej głodować. Nocne jedzenie nie było słabością, tylko leczeniem."
   },
   {
    "id": "tramwaj",
    "t": "Odstawić leki przeciwpadaczkowe pod kontrolą i nie prowadzić tramwaju do wyleczenia",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_ins",
     "d": [
      [
       "tekst",
       "Kilka dni przed operacją. Pętla, świt."
      ],
      [
       "dyspozytor",
       "Grafik jest, tramwaj jest. Lekarz niczego nie zabronił."
      ],
      [
       "kruk",
       "Zabrania teraz. Do operacji żadnego tramwaju. Powinienem był to napisać."
      ],
      [
       "pacjentka",
       "Panie Henryku, niech mnie pan zdejmie z grafiku."
      ]
     ]
    },
    "wyj": "Padaczki nie ma. Ale do operacji jedno spóźnione śniadanie to tramwaj bez motorniczej."
   },
   {
    "id": "czwarty",
    "t": "Czwarty lek przeciwpadaczkowy",
    "ok": -1,
    "wyj": "Trzy nie pomogły, bo przyczyna nie siedzi w głowie.",
    "smierc": "Czwarty lek brała sumiennie, a śniadanie zjadła za późno. Tego ranka nikogo nie było w domu."
   },
   {
    "id": "dieta",
    "t": "Dieta niskokaloryczna z przerwą nocną",
    "ok": -1,
    "wyj": "To przepis na napad o czwartej rano."
   },
   {
    "id": "psych",
    "t": "Psychoterapia napadów czynnościowych",
    "maly": true,
    "skutek": {
     "img": "er_ins",
     "d": [
      [
       "tekst",
       "Po pierwszej sesji."
      ],
      [
       "maz",
       "Terapeuta ją o dzieciństwo pytał, a jej ręce latały. Cukierka zjadła i przeszło."
      ],
      [
       "kruk",
       "Czyli cukierek był lepszym lekarzem od nas. Sesje odwołujemy."
      ]
     ]
    },
    "ok": -1,
    "wyj": "Glukoza spada naprawdę. Rozmowa jej nie podniesie."
   }
  ],
  "wymaga": [
   "glodowka",
   "peptyd"
  ],
  "bed": {
   "rys": {
    "sp": {
     "seed": 29
    },
    "zg": {
     "kolo": 0.15
    },
    "op": "Spirala płynna, zegar kompletny. Rysuje po śniadaniu, przytomna i zniecierpliwiona."
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   }
  },
  "exam": {
   "glos:glowa": "Teraz, z kroplówką z glukozą, rozmawia rzeczowo. Napadu nie pamięta.",
   "reka:dlonP": "Siła prawidłowa.",
   "reka:dlonL": "Siła prawidłowa.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": "Serce szybkie, miarowe. Płuca czyste.",
   "glos:twarz": "Język cały, bez śladu przygryzienia."
  },
  "bedmap": {},
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "padaczka",
    "t": "Drgawki, splątanie po napadzie, rok historii. To padaczka, tylko źle leczona.",
    "spr": "Sprawdź, o której są napady i co je przerywa.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "zaburzenia_czynnosciowe",
    "t": "EEG dobre, leki nie działają. Napady mogą nie być padaczkowe.",
    "spr": "Trzeba złapać napad i zmierzyć, co się da.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "guz_mozgu",
    "t": "Napady i zmiana zachowania. Guz trzeba wykluczyć.",
    "spr": "MR głowy.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "upojenie_alkoholowe",
    "t": "Bełkot o piątej rano. Nieładnie pytać, ale trzeba.",
    "spr": "Dyspozytor ma alkomat.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "tia",
    "t": "Przemijające zaburzenia mowy. Przemijające, czyli niedokrwienie.",
    "spr": "TIA nie znika po soku.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "insulinoma",
    "t": "Zawsze na czczo, zawsze pomaga sok, a waga rośnie. Zmierzyłabym cukier w napadzie, zanim poda się sok.",
    "spr": "Próba głodowa pod nadzorem, insulina i peptyd C.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "uklad"
   ],
   "co": [
    "guz",
    "toksyna"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Mózg jest zdrowy. Ktoś co rano odcina mu dostawy.",
    "co": "Czegoś jest za dużo i samo się produkuje.",
    "pilne": "Do operacji można się przygotować, ale głodu nie wolno zostawić bez nadzoru ani na jedną noc."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "pora",
     "sok"
    ],
    "t": "Automat z kawą na korytarzu staje codziennie o piątej. Technik nie wymienia części, tylko dosypuje kawy.",
    "m": "Napad po głodzie, a po soku przechodzi. To nie jest padaczka. Mózgowi brakuje cukru. Zmierzcie go, zanim ktoś ją nakarmi."
   },
   {
    "wym": [
     "noc",
     "tyje"
    ],
    "t": "Kruk patrzy, jak salowa podlewa fikus, w którym ktoś wywiercił dziurę w doniczce. „Pije jak smok, a ciągle sucho.”",
    "m": "Je w nocy i tyje, więc ktoś zaleci dietę. Kobiecie, której spada cukier. Znakomicie. Zapytajcie lepiej, dlaczego ma za dużo insuliny."
   }
  ],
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
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ],
  "niesmiertelny": false,
  "nagly": {
   "n": "ciężka hipoglikemia",
   "po": 4,
   "fx": "drgawki",
   "mon": {
    "hr": 126,
    "spo2": 92
   },
   "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia",
   "t": "Kolacja była pięć godzin temu. Pani Weronika mówi do lampy, potem sztywnieje. Pościel mokra od potu. Pielęgniarka podaje ci glukometr: na ekranie „LO”.",
   "op": [
    {
     "t": "Glukoza dożylnie; gdy nie da się założyć wkłucia, glukagon",
     "ok": 1,
     "wyj": "Drgawki ustają, zanim opróżnisz strzykawkę do końca. „Spóźniłam się?”, pyta."
    },
    {
     "t": "Sok do ust, bo zawsze pomagał",
     "ok": -1,
     "wyj": "Pomagał przytomnej. Teraz spływa do płuc."
    },
    {
     "t": "Lek przeciwpadaczkowy, bo to przecież padaczka",
     "ok": 0,
     "wyj": "Drgawki słabną, ale nikt się nie budzi."
    },
    {
     "t": "Ułożyć na boku i czekać, aż samo minie",
     "ok": -1,
     "wyj": "Padaczkowe zwykle mijają. To nie minie bez cukru."
    }
   ],
   "dalej": "Glukometr wciąż pokazuje „LO”.",
   "dobrze": "Zapamiętaj wynik z tej próbki. To on jest rozpoznaniem.",
   "zle": "Mózg był za długo bez cukru."
  },
  "epilog": {
   "dobry": "Guzek był wielkości orzecha laskowego. Po operacji pani Weronika przesypia całą noc, pierwszą od roku. Trzy miesiące później komisja oddaje jej uprawnienia. Pierwszy kurs prowadzi po śniadaniu.",
   "zly": "Operacja się udała, ale po długiej nocy bez cukru pani Weronika gubi się na trasach, które znała na pamięć. Pracuje w dyspozytorni, obok pana Henryka.",
   "smierc": "O czwartej trzydzieści tramwaj numer jeden wyjechał z zajezdni z czarną wstążką przy lusterku."
  },
  "sceny": {
   "dobry": {
    "img": "epi_ins",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Trzy miesiące później. Pętla, świt."
     ],
     [
      "dyspozytor",
      "Czwarta trzydzieści, pani Weronika. Wszystko w porządku?"
     ],
     [
      "pacjentka",
      "W porządku. Spałam całą noc."
     ],
     [
      "dyspozytor",
      "Zapisuję. Teraz wszystko zapisuję."
     ],
     [
      "maz",
      "Wczoraj obudziłem się o drugiej i ona spała. Leżałem i słuchałem. Nic. Zwyczajna noc."
     ],
     [
      "kruk",
      "Rok temu powiedziała pani lekarzowi, że sok pomaga."
     ],
     [
      "pacjentka",
      "A lekarz odpowiedział, że to sugestia."
     ],
     [
      "kruk",
      "Panie Zieliński, proszę wsiąść z panią Weroniką. Niech panu opowie, ile razy to mówiła. I niech pan jej nie przerywa."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Korytarz poradni."
     ],
     [
      "pacjentka",
      "Rozkład znam na pamięć. Tylko nie wiem, w którą stronę jest rondo."
     ],
     [
      "maz",
      "W lewo. Zawsze ci powiem, że w lewo."
     ],
     [
      "kruk",
      "Zmierzenie cukru trwa pięć sekund. Nam zajęło rok."
     ],
     [
      "pacjentka",
      "Opóźnienia się zdarzają. Tylko trzeba je ogłosić."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na stole w dyżurce stoi nieotwarty karton soku."
     ],
     [
      "maz",
      "Kupiłem z przyzwyczajenia. Nie wiem, co z nim zrobić."
     ],
     [
      "kruk",
      "Niech pan zostawi."
     ],
     [
      "tekst",
      "Od tej nocy w dyżurce Kruka glukometr leży na wierzchu, obok telefonu."
     ]
    ]
   }
  }
 },
 "cys": {
  "id": "cys",
  "tytul": "Oczy w tapecie",
  "sub": "nauczyciel po wolontariacie widzi oczy, których nie ma, a mięsa nie je od dziecka",
  "dz": "neurocysticerkoza_solium",
  "poziom": 4,
  "pacjent": {
   "n": "Bartosz Wilk",
   "wiek": 31,
   "img": "er_cys"
  },
  "intro": "Poniedziałek, noc. Bartosza Wilka (31 lat), nauczyciela, przywiozła współlokatorka. Od miesiąca po kilka razy dziennie widzi w lewym rogu pokoju oczy. Zasłonił lustra. Dziś jedno „mrugnęło”, a potem zesztywniał i dostał drgawek. Trzy lata temu uczył przez rok w wiejskiej szkole w Ameryce Środkowej.",
  "kruk": "Bartosz pokazuje palcem: tam, zawsze tam. Kruk przesuwa parawan w inny róg sali. Oczy przesuwają się razem ze wzrokiem pacjenta, w lewo. Kruk: „Przesunąłem parawan, a oczy poszły za panem. W lewo. Nie są w tym pokoju, panie Bartoszu. Są w pańskim mózgu. I to nie znaczy, że pan zwariował.”",
  "dowody": {
   "oczy": {
    "t": "Kilka razy dziennie widzi oczy, zawsze po lewej, przez minutę lub dwie",
    "src": "objaw",
    "obj": "omamy_wzrokowe",
    "start": true,
    "za": [
     "neurocysticerkoza_solium",
     "glejak"
    ]
   },
   "napad": {
    "t": "Dziś pierwszy napad drgawkowy",
    "src": "objaw",
    "obj": "napady",
    "start": true,
    "za": [
     "neurocysticerkoza_solium",
     "glejak",
     "ropien_mozgu",
     "toksoplazmoza_mozgu"
    ],
    "pr": [
     "migrena"
    ]
   },
   "podroz": {
    "t": "Trzy lata temu rok w wiosce w Ameryce Środkowej",
    "src": "objaw",
    "start": true,
    "za": [
     "neurocysticerkoza_solium"
    ]
   },
   "wie": {
    "t": "Wie, że oczu nie ma. Boi się, że oszalał",
    "src": "rozmowa: pacjent",
    "za": [
     "neurocysticerkoza_solium"
    ],
    "pr": [
     "psychoza"
    ]
   },
   "wege": {
    "t": "Nie je mięsa od dziecka",
    "src": "rozmowa: współlokatorka"
   },
   "te_same": {
    "t": "Napady są identyczne: te same oczy, ta sama minuta, potem ból głowy",
    "src": "rozmowa: współlokatorka",
    "za": [
     "neurocysticerkoza_solium",
     "glejak"
    ],
    "pr": [
     "psychoza"
    ]
   },
   "kucharz": {
    "t": "Kucharz w szkole miał tasiemca. Gotował wszystkim, także wegetarianom",
    "src": "rozmowa: koordynator",
    "za": [
     "neurocysticerkoza_solium"
    ]
   },
   "inni": {
    "t": "Dwoje innych wolontariuszy z tej szkoły też miało napady",
    "src": "rozmowa: koordynator",
    "za": [
     "neurocysticerkoza_solium"
    ]
   },
   "zdjecie": {
    "t": "Na zdjęciu szkolna kuchnia: jedna miska wody do mycia rąk i warzyw",
    "src": "wizyta w mieszkaniu",
    "za": [
     "neurocysticerkoza_solium"
    ]
   },
   "rysunki": {
    "t": "Dziesiątki rysunków tych samych oczu, każdy z datą i godziną",
    "src": "wizyta w mieszkaniu",
    "obj": "omamy_wzrokowe",
    "za": [
     "neurocysticerkoza_solium"
    ]
   },
   "eeg": {
    "t": "EEG: wyładowania padaczkokształtne z prawej okolicy potylicznej",
    "src": "badanie",
    "za": [
     "neurocysticerkoza_solium",
     "glejak"
    ],
    "pr": [
     "psychoza"
    ]
   },
   "tk": {
    "t": "TK: kilka drobnych zwapnień i małych torbieli w obu półkulach",
    "src": "obrazowanie",
    "za": [
     "neurocysticerkoza_solium"
    ],
    "pr": [
     "glejak"
    ]
   },
   "mr": {
    "t": "MR: torbiele, w jednej widać główkę larwy; ta po prawej z tyłu ma obrzęk",
    "src": "obrazowanie",
    "za": [
     "neurocysticerkoza_solium"
    ],
    "pr": [
     "glejak",
     "ropien_mozgu",
     "migrena"
    ]
   },
   "hiv": {
    "t": "Test HIV ujemny, odporność prawidłowa",
    "src": "badanie krwi",
    "pr": [
     "toksoplazmoza_mozgu"
    ]
   },
   "sero": {
    "t": "Przeciwciała przeciw Taenia solium obecne (immunoblot)",
    "src": "badanie krwi",
    "za": [
     "neurocysticerkoza_solium"
    ]
   },
   "okul": {
    "t": "Okulista: w oczach larw nie ma",
    "src": "konsultacja"
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Bartosz Wilk",
    "rola": "pacjent, 31 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Może pan spojrzeć w tamten róg? Nic tam nie ma? Ja wiem, że nie ma. Chciałem tylko, żeby ktoś to powiedział.",
      "op": [
       {
        "t": "Proszę opisać, co pan widzi.",
        "do": "co"
       },
       {
        "t": "Myśli pan, że one naprawdę tam są?",
        "do": "wierzy"
       },
       {
        "t": "Proszę opowiedzieć o tamtej szkole.",
        "do": "szkola"
       }
      ]
     },
     "co": {
      "t": "Najpierw iskry, z lewej. Potem robią się z nich oczy. Zielone. Patrzą. Minuta i gasną. A potem tak boli głowa, że wymiotuję.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "wierzy": {
      "t": "Nie. I tego się boję najbardziej. Wiem, że ich nie ma, a one i tak przychodzą. Uczę trzecią klasę. Nikomu nie powiedziałem, bo kto by mnie wpuścił do dzieci?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wie"
     },
     "szkola": {
      "t": "Trzydzieścioro dzieci w jednej izbie. Jedna mapa, jeden garnek, jedliśmy wszyscy razem. Najlepszy rok w moim życiu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "rysunki": {
      "t": "Uczę przyrody. Jak czegoś nie rozumiem, to zapisuję. Liczyłem, że jak zbiorę dość, to coś z tego wyjdzie. Wychodziły ciągle te same oczy."
     },
     "eeg": {
      "t": "Czyli to napad. Zwykły napad. Nie zwariowałem. Niech pan to powie jeszcze raz."
     },
     "mr": {
      "t": "To jest żywe? Ale ja nie jem mięsa. Od dziecka. Od kiedy to we mnie jest?"
     }
    },
    "domysl": "Nie wiem. Jeżeli to choroba psychiczna, to proszę mi powiedzieć wprost."
   },
   "wspollokatorka": {
    "n": "Nina Rudzka",
    "rola": "współlokatorka, 29 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Zasłonił lustra prześcieradłem i śpi przy świetle. Mówi, że od kurzu. A dzisiaj zesztywniał i upadł, a ja nie wiedziałam, co robić.",
      "op": [
       {
        "t": "Te chwile za każdym razem wyglądają tak samo?",
        "do": "podobne"
       },
       {
        "t": "Co on zwykle je?",
        "do": "je"
       }
      ]
     },
     "podobne": {
      "t": "Tak samo. Milknie w pół zdania, patrzy w lewo, trzyma się stołu. Minuta, dwie. Potem mówi, że nic się nie stało, i idzie leżeć po ciemku.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "te_same"
     },
     "je": {
      "t": "Kasze, warzywa. Mięsa nie je od dziecka. To coś zmienia?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wege"
     }
    },
    "przedstaw": {
     "wege": {
      "t": "Tak, na pewno. Nawet żelki sprawdza, czy nie są z żelatyną."
     },
     "rysunki": {
      "t": "Znalazłam je tydzień temu. Przestraszyłam się go. Dwa dni się nie odzywałam, a on pewnie myślał, że już wiem."
     },
     "kucharz": {
      "t": "Czyli ktoś nie umył rąk. Trzy lata temu. I on to nosi do dziś."
     }
    },
    "domysl": "Nie wiem. Wrócił stamtąd smutniejszy. Myślałam, że po prostu tęskni."
   },
   "koordynator": {
    "n": "Julian Wrona",
    "rola": "koordynator programu, telefon, 52 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Wrona, koordynuję program. Bartosz jest w szpitalu? Proszę powiedzieć, czego państwo potrzebują.",
      "op": [
       {
        "t": "Ktoś jeszcze wrócił stamtąd chory?",
        "do": "chory"
       },
       {
        "t": "Kto tam dla nich gotował?",
        "do": "gotowal"
       }
      ]
     },
     "chory": {
      "t": "Biegunki, jak to na wyjazdach. Nic, co by się z tym łączyło.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "gotowal": {
      "t": "Miejscowy kucharz. Dobry, pracowity człowiek. Czemu pan pyta o kucharza?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "mr": {
      "t": "Larwy. Jest jeszcze dwoje. Z tej samej szkoły, oboje mają napady. Wiem od roku. Napisałem notatkę i położyłem ją na stosie innych.",
      "daje": "inni"
     },
     "zdjecie": {
      "t": "Ta miska. Bieżącej wody tam nie było. Kucharz miał tasiemca, leczyliśmy go po wyjeździe Bartosza. Powinienem był do niego napisać.",
      "daje": "kucharz"
     },
     "sero": {
      "t": "To już trzecia osoba. Kucharz miał tasiemca. Gotował dla wszystkich, a my wiedzieliśmy o tym od roku.",
      "daje": "kucharz"
     }
    },
    "domysl": "Nie potrafię powiedzieć. Musiałbym zajrzeć do dokumentów."
   }
  },
  "wizyta": {
   "n": "Mieszkanie Bartosza",
   "img": "scene_cys",
   "hit": "scene_cys",
   "h": 2,
   "t": "Nina zapala wszystkie światła, zanim cię wpuści. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "tablica": {
     "n": "zdjęcia",
     "t": "Szkoła, dzieci, kuchnia. Na jednym zdjęciu kucharz kroi sałatę obok jedynej miski z wodą. W tej samej wodzie dzieci myją ręce.",
     "daje": "zdjecie"
    },
    "rysunki": {
     "n": "rysunki",
     "t": "Oczy. Na każdej kartce te same, z datą, godziną i czasem trwania. Porządny materiał badawczy.",
     "daje": "rysunki"
    },
    "lustro": {
     "n": "lustro",
     "t": "Zasłonięte płachtą. Pod spodem zwykłe lustro."
    },
    "swinia": {
     "n": "figurka świni",
     "t": "Pamiątka od uczniów. Kusi, żeby zrzucić winę na nią. Tyle że Bartosz nie je mięsa."
    },
    "plecak": {
     "n": "plecak",
     "t": "W kieszeni leki na malarię, zużyte co do jednego. Dbał o siebie."
    },
    "mapa": {
     "n": "mapa",
     "t": "Czerwona szpilka w górach. Do najbliższego szpitala sześć godzin."
    },
    "kanapa": {
     "n": "kanapa",
     "t": "Koc i poduszka. Od miesiąca śpi w salonie, przy lampie."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Wtorek. Bartosz narysował oczy na obchodzie, z zegarkiem w ręku. „Minuta czterdzieści. Punktualne są.”",
    "daje": [
     "te_same"
    ]
   }
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Kilka drobnych zwapnień i małych torbieli w obu półkulach. Jeden guz tak nie wygląda.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_tk_cys",
     "w": [
      80,
      92,
      9
     ],
     "tk": 1
    }
   },
   "mr": {
    "n": "MR głowy z kontrastem",
    "h": 2,
    "t": "Torbiele wielkości grochu. W jednej ciemna kropka: główka larwy. Torbiel w prawym płacie potylicznym jest otoczona obrzękiem. To ona „patrzy”.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_cys",
     "w": [
      48,
      92,
      12
     ]
    }
   },
   "eeg": {
    "n": "EEG",
    "h": 1,
    "t": "Wyładowania z prawej okolicy potylicznej. Oczy po lewej stronie pokoju to napad ogniskowy kory wzrokowej.",
    "daje": "eeg",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   "hiv": {
    "n": "Test HIV",
    "h": 1,
    "t": "Ujemny.",
    "daje": "hiv"
   },
   "sero": {
    "n": "Przeciwciała przeciw Taenia solium (immunoblot)",
    "h": 2,
    "t": "Obecne.",
    "daje": "sero"
   },
   "okul": {
    "n": "Badanie okulistyczne dna oka",
    "h": 1,
    "t": "W oczach larw nie ma. To ważne przed lekiem: ginąca larwa w oku mogłaby zabrać wzrok.",
    "daje": "okul"
   },
   "albend": {
    "n": "Lek przeciwpasożytniczy na próbę, od razu",
    "h": 1,
    "t": "Oczy są czyste, ale bez osłony steroidem i leku przeciwpadaczkowego lekarz prowadzący wstrzymał podanie. Decyzja należy do końcowego planu leczenia.",
    "ryz": {
     "id": "przeciwpasozytniczy",
     "zanim": [
      "okul"
     ],
     "naj": "Zleć badanie okulistyczne.",
     "fx": "drgawki",
     "t": "Podałeś lek bez osłony i bez obejrzenia oczu. Ginące larwy wywołują obrzęk: ból głowy narasta, wracają drgawki."
    }
   },
   "psych": {
    "n": "Konsultacja i lek przeciwpsychotyczny",
    "h": 2,
    "t": "Oczy nie znikają. Znika tylko chęć mówienia o nich.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "oslona",
    "t": "Najpierw lek przeciwpadaczkowy i steroid",
    "pom": true,
    "brak": {
     "img": "er_cys",
     "d": [
      [
       "tekst",
       "Pierwszy wieczór leczenia."
      ],
      [
       "wspollokatorka",
       "Znowu miał napad. Krótki, ale miał."
      ],
      [
       "nowicka",
       "W zleceniach nie ma leku przeciwpadaczkowego. Steroidu też nie."
      ],
      [
       "kruk",
       "Rzuciliśmy się na pasożyta, a mózg zostawiliśmy bez osłony. Najpierw te dwa leki. Pasożyt poczeka parę dni."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Leczy się napady i obrzęk. Pasożyt może poczekać kilka dni, mózg nie."
   },
   {
    "id": "pasozyt",
    "t": "Potem, po badaniu oczu, lek przeciwpasożytniczy pod osłoną steroidu",
    "ok": 1,
    "wyj": "Decyzja jest indywidualna i zapada z zakaźnikiem. Steroid włącza się kilka dni wcześniej."
   },
   {
    "id": "zrodlo",
    "t": "Zawiadomić program: zbadać pozostałych wolontariuszy i kucharza",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_noc",
     "d": [
      [
       "tekst",
       "Tydzień później. Telefon do koordynatora programu."
      ],
      [
       "koordynator",
       "Kucharz? A gotuje, jak zawsze. Czemu pan pyta?"
      ],
      [
       "kruk",
       "Bo mam trzech chorych z jednej kuchni. Powinienem był zadzwonić od razu. Proszę zbadać wszystkich. Od kucharza zacząć."
      ]
     ]
    },
    "wyj": "Jaja pochodzą od człowieka z tasiemcem, nie z talerza z mięsem. Tu są już trzy osoby."
   },
   {
    "id": "sam",
    "t": "Sam lek przeciwpasożytniczy, natychmiast",
    "ok": -1,
    "wyj": "Wszystkie larwy giną naraz, a mózg puchnie.",
    "smierc": "Pierwszej nocy po leku obrzęk zamknął komory. Bartosz zdążył jeszcze narysować zegar bez wskazówek."
   },
   {
    "id": "neurolep",
    "t": "Leczenie psychozy na oddziale psychiatrycznym",
    "ok": -1,
    "wyj": "Bartosz od początku wiedział, że oczu nie ma. To nie jest psychoza."
   },
   {
    "id": "resekcja",
    "t": "Operacyjnie usunąć wszystkie torbiele",
    "ok": 0,
    "wyj": "Jest ich kilka, w obu półkulach. Operuje się wybrane, na przykład te, które zamykają odpływ płynu."
   }
  ],
  "wymaga": [
   "mr",
   "sero"
  ],
  "bed": {
   "rys": {
    "sp": {
     "seed": 47
    },
    "zg": {
     "kolo": 0.2
    },
    "op": "Spirala płynna, zegar kompletny. Obok zegara dorysował małe oko i je przekreślił."
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Mówi logicznie, trochę za cicho. „Teraz ich nie ma. Jak będą, powiem.”",
    "daje": "wie"
   },
   "reka:dlonP": "Siła prawidłowa.",
   "reka:dlonL": "Siła prawidłowa.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": "Serce i płuca bez zmian."
  },
  "bedmap": {},
  "odprawa": [
   {
    "kto": "zielinski",
    "h": "psychoza",
    "t": "Widzi oczy w tapecie i zasłania lustra. Nazwałbym to po imieniu.",
    "spr": "Zapytaj, czy wierzy w to, co widzi.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "migrena",
    "t": "Iskry w połowie pola widzenia, potem ból głowy. Aura migrenowa.",
    "spr": "Aura trwa dłużej niż minutę i nie kończy się drgawkami.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "glejak",
    "t": "Pierwszy napad po trzydziestce. Guz płata potylicznego dałby właśnie to.",
    "spr": "Obraz głowy.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "ropien_mozgu",
    "t": "Podróż, napad. Ropień albo inne zakażenie.",
    "spr": "MR z kontrastem.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "toksoplazmoza_mozgu",
    "t": "Kilka ognisk w mózgu to toksoplazmoza, jeśli odporność siada.",
    "spr": "Test HIV.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "neurocysticerkoza_solium",
    "t": "Pasożyt z tamtej wioski. Wszyscy powiedzą: „ale on nie je mięsa”. A ja zapytam, kto mu mył sałatę.",
    "spr": "MR, przeciwciała i telefon do programu.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "zapalenie"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Oko jest zdrowe, a obraz powstaje. Zawsze po lewej, więc szukaj po prawej, z tyłu.",
    "co": "Nie jeden guz, tylko kilku lokatorów. Hałasują dopiero, gdy umierają, bo wtedy odporność ich zauważa.",
    "pilne": "Napad już był. Osłona dzisiaj, reszta spokojnie i w dobrej kolejności."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "te_same"
    ],
    "t": "Zepsuty automat z napojami co kwadrans wyświetla to samo zdjęcie pomarańczy. Zielińskiemu chce się już pić.",
    "m": "Zawsze te same oczy, zawsze z lewej, zawsze minuta. Wyobraźnia tak się nie powtarza. Napad padaczkowy tak. Która część mózgu widzi lewą stronę?"
   },
   {
    "wym": [
     "wege",
     "podroz"
    ],
    "t": "W kantynie kucharka odkłada widelec, którym mieszała mięso, i bierze czysty do sałatki. Potem poprawia czepek tą samą ręką.",
    "m": "Nie je wieprzowiny, więc skreśliliście tasiemca. Brawo. Tym się nie zaraża od świni. Tym się zaraża od człowieka, który nie umył rąk. Kto mu gotował?"
   }
  ],
  "zrodla": [
   {
    "tytul": "Taenia solium (Pork Tapeworm) Infection and Cysticercosis",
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
   }
  ],
  "niesmiertelny": false,
  "nagly": {
   "n": "ostre wodogłowie",
   "po": 4,
   "fx": "zrenica",
   "mon": {
    "hr": 50,
    "spo2": 94
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/helminthic-brain-infections",
   "t": "Bartosz wymiotuje, trzyma się za głowę i zasypia przy tobie na siedząco. Tętno zwalnia, źrenice słabo reagują. Oczu w rogu już nie szuka.",
   "op": [
    {
     "t": "Wezwać neurochirurga, zabezpieczyć oddech, pilne TK i drenaż komorowy",
     "ok": 1,
     "wyj": "Larwa zamknęła odpływ płynu. Po założeniu drenu Bartosz otwiera oczy i pyta, czy ktoś ma kredki."
    },
    {
     "t": "Punkcja lędźwiowa, żeby spuścić płyn",
     "ok": -1,
     "wyj": "Płyn stoi nad zatorem. Upuszczenie go z dołu wciąga mózg w dół."
    },
    {
     "t": "Od razu podać lek przeciwpasożytniczy",
     "ok": -1,
     "wyj": "Ginąca larwa puchnie i zamyka resztę światła."
    },
    {
     "t": "Lek przeciwbólowy i sen, jutro będzie lepiej",
     "ok": 0,
     "wyj": "Śpi coraz głębiej, a to nie jest sen."
    }
   ],
   "dalej": "Na głos już nie odpowiada.",
   "dobrze": "Torbiel zamykająca drogę płynu może wymagać osobnej operacji.",
   "zle": "Ciśnienie w głowie wyprzedziło drenaż."
  },
  "epilog": {
   "dobry": "Po leku przeciwpadaczkowym oczy znikają w ciągu tygodnia. Larwy, pod osłoną steroidu, w kilka miesięcy. Kontrolny rezonans co pół roku. Program założył w szkole studnię i zbadał osiemnaścioro wolontariuszy.",
   "zly": "Lewa połowa pola widzenia już nie wróciła. Bartosz mówi, że oczy nareszcie zniknęły, tylko zabrały ze sobą kawałek pokoju.",
   "smierc": "Nina odsłoniła lustro. Na ramie znalazła karteczkę: „Pamiętaj, że ich nie ma”."
  },
  "sceny": {
   "dobry": {
    "img": "epi_cys",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Wrzesień. Szkoła na wsi, tym razem polskiej."
     ],
     [
      "pacjent",
      "Dziś będzie o tym, dlaczego myjemy ręce. Pokażę wam zdjęcie. To jest głowa waszego nauczyciela."
     ],
     [
      "wspollokatorka",
      "Bał się tej lekcji. Ćwiczył ją na mnie trzy razy."
     ],
     [
      "koordynator",
      "Studnia działa od maja. Do tamtych dwojga zadzwoniłem sam."
     ],
     [
      "kruk",
      "A oczy?"
     ],
     [
      "pacjent",
      "Trzydzieści par. I wszystkie mrugają."
     ],
     [
      "kruk",
      "Tych niech pan pilnuje."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Korytarz poradni."
     ],
     [
      "pacjent",
      "Dzieciaki wiedzą, że trzeba podchodzić z prawej. Najmłodsza zrobiła mi znak: „Pan Bartosz, wejście tędy”."
     ],
     [
      "wspollokatorka",
      "Zawsze siadam po jego lewej. Żeby tam ktoś był."
     ],
     [
      "kruk",
      "Miesiąc pan to widział i bał się powiedzieć. A my nie zapytaliśmy."
     ],
     [
      "pacjent",
      "Trzeba było przynieść te rysunki wcześniej."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na biurku leży plik rysunków, każdy z datą i godziną."
     ],
     [
      "lis",
      "Wszystko zapisał. Godzinę, stronę, kolor. Lepiej niż my."
     ],
     [
      "kruk",
      "I bał się to komukolwiek pokazać."
     ],
     [
      "lis",
      "Bo pomyślą, że zwariował."
     ],
     [
      "kruk",
      "Niech pani to powiesi w dyżurce. Żeby każdy pytał o takie rzeczy, zanim chory się odważy."
     ]
    ]
   }
  }
 },
 "oph": {
  "id": "oph",
  "tytul": "Lokator",
  "sub": "przyjechała z drugiego końca świata, a ktoś przyjechał w niej",
  "dz": "ophidascaris",
  "poziom": 4,
  "pacjent": {
   "n": "Helena Morawska",
   "wiek": 62,
   "img": "er_oph"
  },
  "intro": "Czwartek, przedpołudnie. Helenę Morawską (62 lata), emerytowaną kucharkę, przyprowadził wnuk. Dziewięć lat mieszkała nad jeziorem w południowo-wschodniej Australii, wróciła dwa miesiące temu. Od kwartału zapomina przepisów i straciła humor. Od roku bierze leki tłumiące odporność z powodu nadmiaru eozynofilów.",
  "kruk": "Pani Helena opowiada Krukowi przepis na pierogi i trzeci raz soli ciasto. Kruk wylicza coś na palcach. Kruk: „Rok temu płuca. Potem brzuch. Teraz głowa. Trzy oddziały, trzy rozpoznania i każdy zamknął swoją teczkę. A jeśli to jest jedno i to samo? I jeśli to się rusza?”",
  "dowody": {
   "pamiec": {
    "t": "Od trzech miesięcy zapomina, straciła humor",
    "src": "objaw",
    "obj": "zaburzenia_pamieci",
    "start": true,
    "za": [
     "ophidascaris",
     "otepienie",
     "przerzuty_mozgu"
    ]
   },
   "eozyn": {
    "t": "Rok temu bardzo dużo eozynofilów we krwi, przyczyny nie znaleziono",
    "src": "objaw",
    "start": true,
    "za": [
     "ophidascaris"
    ]
   },
   "odpornosc": {
    "t": "Od roku bierze leki tłumiące odporność",
    "src": "objaw",
    "start": true,
    "za": [
     "ophidascaris",
     "toksoplazmoza_mozgu",
     "ropien_mozgu"
    ]
   },
   "wedrowka": {
    "t": "Zmiany w płucach i wątrobie, które zmieniały miejsce i znikały",
    "src": "rozmowa: pacjentka",
    "za": [
     "ophidascaris"
    ],
    "pr": [
     "przerzuty_mozgu"
    ]
   },
   "szpinak": {
    "t": "Zbierała nad jeziorem dziki szpinak, na surowo i do pierogów",
    "src": "rozmowa: wnuk",
    "za": [
     "ophidascaris"
    ]
   },
   "nagle": {
    "t": "Trzy miesiące temu była jeszcze zupełnie sprawna",
    "src": "rozmowa: wnuk",
    "pr": [
     "otepienie"
    ]
   },
   "waz": {
    "t": "Na zdjęciu pyton na belce werandy i wylinka przy stole",
    "src": "zdjęcia domu",
    "za": [
     "ophidascaris"
    ]
   },
   "liscie": {
    "t": "Na zdjęciu durszlak liści znad wody, obok kran z jednym wiadrem",
    "src": "zdjęcia domu",
    "za": [
     "ophidascaris"
    ]
   },
   "pytony": {
    "t": "Pytony dywanowe z tego regionu roznoszą jaja nicienia Ophidascaris robertsi",
    "src": "rozmowa: herpetolożka",
    "za": [
     "ophidascaris"
    ]
   },
   "mr": {
    "t": "MR: jedna zmiana w prawym płacie czołowym, wzmacnia się na brzegu",
    "src": "obrazowanie",
    "za": [
     "ophidascaris",
     "przerzuty_mozgu",
     "ropien_mozgu",
     "toksoplazmoza_mozgu"
    ],
    "pr": [
     "otepienie"
    ]
   },
   "crp": {
    "t": "Bez gorączki, CRP prawie prawidłowe",
    "src": "badanie krwi",
    "pr": [
     "ropien_mozgu"
    ]
   },
   "tkk": {
    "t": "TK klatki i brzucha: bez guza, dawne zmiany ustępują",
    "src": "obrazowanie",
    "pr": [
     "przerzuty_mozgu"
    ]
   },
   "sero": {
    "t": "Przeciwciała przeciw toksoplazmie i tasiemcowi: brak",
    "src": "badanie krwi",
    "pr": [
     "toksoplazmoza_mozgu",
     "neurocysticerkoza_solium"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Helena Morawska",
    "rola": "pacjentka, 62 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Kuba mówi, że się powtarzam. Czy ja się powtarzam? Proszę mi mówić, jak będę.",
      "op": [
       {
        "t": "Co się działo z panią rok temu?",
        "do": "rok"
       },
       {
        "t": "Co pani tam gotowała, nad jeziorem?",
        "do": "kuchnia"
       },
       {
        "t": "Pamięta pani o lekach?",
        "do": "leki"
       }
      ]
     },
     "rok": {
      "t": "Kaszlałam. Pociłam się w nocy. Robili zdjęcia i ta plama była za każdym razem gdzie indziej. Lekarz powiedział, że jest wędrująca, i dał mi tabletki.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wedrowka"
     },
     "kuchnia": {
      "t": "Pierogi, na niedzielę. Zieleninę rwałam sama. Myje się ją, a potem trzeba ją… trzeba… Kuba, co się potem robi?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "leki": {
      "t": "Staram się. Wieczorem otwieram pudełko i poranne jeszcze leżą.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "szpinak": {
      "t": "Rósł przy samej wodzie. Codziennie szłam po niego rano, jeszcze mgła była. Trochę do pierogów, a trochę zjadałam od razu, z garści."
     },
     "waz": {
      "t": "Stefan. Mieszkał na belce, kiedy się wprowadziłam. Mąż już nie żył. Przyjemnie było do kogoś mówić. Nigdy go nie dotknęłam."
     },
     "mr": {
      "t": "Coś tam jest. Mówiłam Kubie, że ktoś mi w głowie przestawia. Myślał, że żartuję."
     }
    },
    "domysl": "Nie wiem. Starość przychodzi powoli, prawda? To nie przyszło powoli."
   },
   "wnuk": {
    "n": "Kuba Morawski",
    "rola": "wnuk, 22 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Babcia prowadziła kuchnię na osiemdziesiąt osób, wszystko z głowy. Dziś rano znalazłem u niej na ręce napis: wyłącz gaz.",
      "op": [
       {
        "t": "Kiedy zobaczył pan, że coś jest nie tak?",
        "do": "kiedy"
       },
       {
        "t": "Co babcia jadła nad tym jeziorem?",
        "do": "jadla"
       }
      ]
     },
     "kiedy": {
      "t": "Trzy miesiące temu. W czerwcu ograła mnie w szachy, cztery razy. We wrześniu nie wiedziała, jak chodzi goniec. Udawałem, że sam zapomniałem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "nagle"
     },
     "jadla": {
      "t": "Co urosło. Taki dziki szpinak, znad wody, prosto z ręki. Mam pełno zdjęć z jej domu. Chce pan zobaczyć?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "szpinak"
     }
    },
    "przedstaw": {
     "waz": {
      "t": "Mieszkał u niej na werandzie. Ona mówiła do niego po imieniu. Myślałem, że to fajne. Ma to jakiś związek?"
     },
     "pytony": {
      "t": "Czyli wąż to zostawia na liściach. A ona te liście… Ja jej robiłem zdjęcie, jak je. Uśmiechała się."
     },
     "mr": {
      "t": "To rak? Proszę mi powiedzieć teraz, zanim wrócimy na salę. Muszę wiedzieć, jaką mam mieć minę."
     }
    },
    "domysl": "Nie wiem. Czytałem o tym całą noc i im więcej czytam, tym mniej wiem."
   },
   "herpetolog": {
    "n": "dr Ruth Baird",
    "rola": "herpetolożka, połączenie wideo, 58 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Dobry wieczór, u nas już noc. Mama była Polką, więc rozumiem, tylko mówię wolno. Dzwoni szpital, czyli ktoś został ugryziony?",
      "op": [
       {
        "t": "Nie, nikt. Jakie węże żyją nad tym jeziorem?",
        "do": "jakie"
       },
       {
        "t": "Można się od nich czymś zarazić bez ugryzienia?",
        "do": "zarazic"
       }
      ]
     },
     "jakie": {
      "t": "Pytony dywanowe, przede wszystkim. Spokojne. Mieszkają ludziom na werandach, latami.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "zarazic": {
      "t": "Od samego węża raczej nie. Ale one zostawiają odchody. A potem pada deszcz i wszystko spływa do wody.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "waz": {
      "t": "O, piękny! Dywanowy. One mają w sobie nicienia, Ophidascaris robertsi. Jaja lądują w trawie, zjada je mysz albo opos i larwa po nich wędruje. O człowieku z tym w mózgu znam jeden opis.",
      "daje": "pytony"
     },
     "szpinak": {
      "t": "Surowy? Znad wody, gdzie są pytony? Tam na liściach są jaja nicienia, Ophidascaris. Gołym okiem nie widać. Zjada je mysz albo opos i larwa im potem wędruje po narządach.",
      "daje": "pytony"
     },
     "liscie": {
      "t": "Te liście rosną tam, gdzie poluje pyton. A w jego kale są jaja nicienia, Ophidascaris robertsi. Larwa potem wędruje po narządach.",
      "daje": "pytony"
     },
     "wedrowka": {
      "t": "Zmiany, które wędrują. Widzę to u małych torbaczy. U człowieka… proszę mi powiedzieć, gdzie ona mieszkała i co jadła."
     }
    },
    "domysl": "Tego nie wiem, ja się znam na wężach. Ale proszę dzwonić, o każdej porze."
   }
  },
  "wizyta": {
   "n": "Dom nad jeziorem (zdjęcia)",
   "img": "scene_oph",
   "hit": "scene_oph",
   "h": 1,
   "t": "Kuba otwiera na laptopie zdjęcie werandy, zrobione w czerwcu. Można je powiększać. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "pyton": {
     "n": "pyton",
     "t": "Gruby, wzorzysty, zwinięty na belce nad stołem. Podpis Kuby: „Stefan, lokator”.",
     "daje": "waz"
    },
    "wylinka": {
     "n": "wylinka",
     "t": "Zrzucona skóra na deskach, metr od stołu, na którym leży jedzenie.",
     "daje": "waz"
    },
    "liscie": {
     "n": "durszlak",
     "t": "Dzikie liście, jeszcze mokre od jeziora. Kilka spadło na stół.",
     "daje": "liscie"
    },
    "kran": {
     "n": "kran i wiadro",
     "t": "Jeden kran, jedno wiadro. To samo do podłogi i do warzyw.",
     "daje": "liscie"
    },
    "jezioro": {
     "n": "jezioro",
     "t": "Trzcina, eukaliptusy. Szpinak rośnie na samym brzegu."
    },
    "kosz": {
     "n": "kosz z nożyczkami",
     "t": "Sekator i kosz. Codzienny spacer pani Heleny."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Piątek. Pani Helena wstała w nocy ugotować zupę dla całego oddziału. Włączyła wszystkie palniki i zapomniała po co."
   }
  },
  "zlecenia": {
   "mr": {
    "n": "MR głowy z kontrastem",
    "h": 2,
    "t": "W prawym płacie czołowym jedna zmiana, trochę ponad centymetr, wzmacnia się na brzegu. Może to być przerzut, ropień albo coś, czego nikt nie wpisał na listę.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_czolo",
     "w": [
      48,
      34,
      9
     ]
    }
   },
   "crp": {
    "n": "Morfologia i CRP",
    "h": 1,
    "t": "CRP prawie prawidłowe. Eozynofile w normie, ale to zasługa leków.",
    "daje": "crp"
   },
   "tkk": {
    "n": "TK klatki piersiowej i brzucha",
    "h": 2,
    "t": "Guza nie ma. Dawne zmiany w płucach i wątrobie ustępują.",
    "daje": "tkk"
   },
   "sero": {
    "n": "Przeciwciała: toksoplazma, Taenia solium",
    "h": 1,
    "t": "Brak.",
    "daje": "sero"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Płyn bez zmian rozstrzygających.",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    },
    "ryz": {
     "id": "lp_bez_tk",
     "zanim": [
      "mr"
     ],
     "naj": "Zrób MR głowy.",
     "fx": "zrenica",
     "t": "Nikt nie wiedział, co jest w płacie czołowym, bo nikt nie zajrzał. Po kilku kroplach płynu pani Helena przestaje odpowiadać. Igła wyjęta."
    }
   },
   "witaminy": {
    "n": "Testy pamięci i witaminy",
    "h": 2,
    "t": "Wynik testu słaby, witaminy w normie. Test mówi, że pamięć szwankuje. To już wiedzieliśmy.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "operacja",
    "t": "Operacja: otwarta biopsja zmiany w prawym płacie czołowym",
    "ok": 1,
    "wyj": "Rozpoznania nie da się postawić inaczej, a zmiana leży dostępnie.",
    "op": 1
   },
   {
    "id": "leki",
    "t": "Po operacji leki przeciwpasożytnicze i steroid w malejących dawkach",
    "ok": 1,
    "wyj": "Larwa mogła nie być jedna: wcześniej zmiany były w płucach i wątrobie. Steroid ogranicza zapalenie."
   },
   {
    "id": "hemat",
    "t": "Z hematologiem ograniczyć leki tłumiące odporność",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "er_oph",
     "d": [
      [
       "tekst",
       "Tydzień po operacji."
      ],
      [
       "nowicka",
       "Leki tłumiące odporność idą bez zmian. Nikt nie rozmawiał z hematologiem."
      ],
      [
       "kruk",
       "A to one pozwoliły larwie dojść aż do mózgu. Dzwonić."
      ],
      [
       "nowicka",
       "Dzwonię. Steroidu nie odstawiamy nagle, resztę ustalimy razem."
      ]
     ]
    },
    "wyj": "Osłabiona odporność mogła otworzyć larwie drogę do mózgu. Steroidu nie wolno jednak odstawić nagle."
   },
   {
    "id": "wiecej",
    "t": "Zwiększyć leki tłumiące odporność, bo choroba wraca",
    "ok": -1,
    "wyj": "To choroba, która na tych lekach rosła.",
    "smierc": "Dawki poszły w górę, a coś w płacie czołowym dostało jeszcze więcej spokoju."
   },
   {
    "id": "naswietl",
    "t": "Radioterapia bez biopsji, jak w przerzucie",
    "ok": -1,
    "wyj": "Guza pierwotnego nie ma, a nikt nie obejrzał, co się naświetla."
   },
   {
    "id": "czekaj",
    "t": "Kontrolny rezonans za trzy miesiące",
    "ok": -1,
    "wyj": "W trzy miesiące straciła przepisy z całego życia."
   }
  ],
  "operacja": {
   "n": "Biopsja otwarta płata czołowego",
   "sala": "oph_op",
   "kroki": [
    "Pani Helena podpisuje zgodę i prosi, żeby nie ruszać pierogów. Kuba pyta, czy to da się w ogóle ominąć.",
    "Kraniotomia nad prawym płatem czołowym. Nawigacja prowadzi do zmiany. Opona otwarta, kora spokojna, pod mikroskopem jaśniejszy fragment.",
    "W ognisku widać coś jak nitkę. Asystent mówi: „naczynie?”. Kruk, zza szyby: „To nie jest naczynie. Naczynia się nie ruszają.”",
    "Szczypczyki, powoli. Nitka wychodzi cała, długa jak palec. I się rusza. Na sali robi się bardzo cicho.",
    "„Do pojemnika. Żywe”, mówi neurochirurg. Kontrola ogniska wokoło: drugiego nie ma. Hemostaza, zamknięcie opony.",
    "Zdjęcie idzie do doktor Baird. Odpowiedź po czterech minutach: „Ophidascaris. Gratuluję i współczuję”. Badanie DNA ma to potwierdzić."
   ]
  },
  "wymaga": [
   "mr",
   "pytony"
  ],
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
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Miła, zagubiona. Z trzech słów po pięciu minutach pamięta jedno: „pieróg”.",
    "daje": "pamiec"
   },
   "reka:dlonP": "Siła prawidłowa.",
   "reka:dlonL": "Lewa ręka odrobinę wolniejsza, siła prawidłowa.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe.",
   "steto:klatka": "Płuca czyste. Serce miarowe."
  },
  "bedmap": {},
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "otepienie",
    "t": "Sześćdziesiąt dwa lata, zapomina, apatyczna. Zaczęłabym od otępienia.",
    "spr": "Zapytaj wnuka, jak szybko to przyszło, i zrób MR.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "przerzuty_mozgu",
    "t": "Rok temu płuca i wątroba, teraz głowa. Przykro mi, ale to szlak przerzutów.",
    "spr": "MR głowy, TK klatki i brzucha.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "toksoplazmoza_mozgu",
    "t": "Tłumimy jej odporność od roku. Ktoś mógł z tego skorzystać.",
    "spr": "MR i serologia.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "ropien_mozgu",
    "t": "Zmiana z brzegiem, chora na lekach. Ropień bywa cichy.",
    "spr": "CRP i obraz.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "neurocysticerkoza_solium",
    "t": "Skoro pasożyt, to tasiemiec. Statystyka jest po mojej stronie.",
    "spr": "Przeciwciała.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "ophidascaris",
    "t": "Eozynofile, wędrujące plamy, weranda z wężem. Wiem, jak to brzmi. Zadzwoniłabym do kogoś, kto zna węże.",
    "spr": "Zdjęcia domu i rozmowa z herpetolożką.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "zapalenie"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Zgubione przepisy i humor to płat czołowy.",
    "co": "Eozynofile pojawiają się tam, gdzie jest uczulenie albo robak. Uczulenie nie wędruje z płuc do głowy.",
    "pilne": "Nie sekundy, ale to coś nie siedzi w miejscu."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "wedrowka"
    ],
    "t": "Dozorca kładzie łapkę w piwnicy. Tydzień temu słychać było na parterze, wczoraj na drugim piętrze.",
    "m": "Ta sama zmiana trzy razy w innym miejscu. I za każdym razem opisano ją jak nową. Guz tak nie wędruje. Co wędruje?"
   },
   {
    "wym": [
     "szpinak",
     "eozyn"
    ],
    "t": "Zieliński je jabłko prosto z torby. Kruk zabiera mu je, myje i oddaje bez słowa.",
    "m": "Zapisaliście, że gotowała pierogi. Pięknie. A te liście jadła też na surowo. Co po nich pełzało, zanim je zerwała?"
   }
  ],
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
   }
  ],
  "niesmiertelny": false,
  "nagly": {
   "n": "przełom nadnerczowy",
   "po": 4,
   "fx": "zapasc",
   "mon": {
    "hr": 124,
    "spo2": 93
   },
   "zrodlo": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-adrenal-insufficiency-addison-disease",
   "t": "Pani Helena blednie, wymiotuje i osuwa się na poduszkę. Ciśnienie ledwo oznaczalne. Kuba podnosi z szafki pudełko: poranne tabletki steroidu z całego tygodnia są w środku.",
   "op": [
    {
     "t": "Hydrokortyzon dożylnie od razu i szybko płyny",
     "ok": 1,
     "wyj": "Po godzinie ciśnienie wraca. Pani Helena pyta, kto pilnuje zupy."
    },
    {
     "t": "Czekać na wynik kortyzolu, potem leczyć",
     "ok": -1,
     "wyj": "Wynik będzie za dwie godziny. Ciśnienie nie poczeka."
    },
    {
     "t": "Podać lek uspokajający, bo jest pobudzona",
     "ok": -1,
     "wyj": "Reszta ciśnienia znika razem z pobudzeniem."
    },
    {
     "t": "Same płyny, bo pewnie się odwodniła",
     "ok": 0,
     "wyj": "Ciśnienie drga i spada z powrotem. Brakuje hormonu."
    }
   ],
   "dalej": "Tętno szybkie i nitkowate.",
   "dobrze": "Po miesiącach steroidów nadnercza śpią. Pominięte tabletki to dla nich nagły alarm.",
   "zle": "Zabrakło hormonu, bez którego ciśnienie się nie utrzyma."
  },
  "epilog": {
   "dobry": "Larwa miała osiem centymetrów i była żywa. Po pół roku pani Helena znów pamięta przepisy, choć nie wszystkie. Liście myje trzy razy. Stefan nadal wisi na werandzie, zdjęcie przysłali nowi właściciele.",
   "zly": "Lokator został wyprowadzony, ale zdążył pozmieniać meble. Pani Helena gotuje teraz z kartki, a Kuba czyta na głos.",
   "smierc": "W zeszycie z przepisami ostatnia strona urywa się w połowie zdania: „posolić dopiero…”."
  },
  "sceny": {
   "dobry": {
    "img": "epi_oph",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Pół roku później. Szklarnia pod miastem."
     ],
     [
      "pacjentka",
      "Raz. Dwa. Trzy. Trzy wody, a potem na patelnię. Pamiętam, co się potem robi, Kuba."
     ],
     [
      "wnuk",
      "Słyszę, babciu."
     ],
     [
      "pacjentka",
      "I ograłam cię wczoraj."
     ],
     [
      "herpetolog",
      "Pani Heleno, opisaliśmy panią w artykule. Bez nazwiska. Następny lekarz będzie wiedział, o co zapytać."
     ],
     [
      "kruk",
      "Pan był blisko, panie Zieliński. Miał pan na liście tasiemca."
     ],
     [
      "zielinski",
      "Nie zapytałem, gdzie zbierała liście."
     ],
     [
      "kruk",
      "Teraz pan zapyta."
     ],
     [
      "pacjentka",
      "Siadajcie. Ulepiłam dwieście. Z głowy."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Rok później. Korytarz poradni."
     ],
     [
      "wnuk",
      "Czytam jej własny przepis, a ona mówi: kto to wymyślił, dobre."
     ],
     [
      "pacjentka",
      "No bo dobre."
     ],
     [
      "kruk",
      "Pytaliśmy o objawy. O to, jak pani tam mieszkała, zapytaliśmy za późno."
     ],
     [
      "pacjentka",
      "Panie doktorze, a mówiłam ja panu o Stefanie?"
     ],
     [
      "kruk",
      "Nie. Proszę opowiedzieć."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na laptopie Kuby wciąż otwarte jest zdjęcie werandy."
     ],
     [
      "wnuk",
      "Wszystko tu było. Od pierwszego dnia miałem to na laptopie."
     ],
     [
      "kruk",
      "Pokazywał pan nam te zdjęcia."
     ],
     [
      "wnuk",
      "To czemu nikt nic nie powiedział?"
     ],
     [
      "kruk",
      "Bo zobaczyliśmy ładne wakacje. A trzeba było zobaczyć węża."
     ]
    ]
   }
  }
 },
 "met": {
  "id": "met",
  "tytul": "Poprawiny",
  "sub": "po weselu wytrzeźwiał, a dzień później zaczęło mu śnieżyć w oczach",
  "dz": "metanol",
  "pilne": 1,
  "poziom": 2,
  "pacjent": {
   "n": "Grzegorz Wrona",
   "wiek": 47,
   "img": "er_met"
  },
  "intro": "Niedziela, wieczór. Grzegorz Wrona (47 lat), stolarz, wraca z sobotniego wesela siostrzenicy. Rano czuł się dobrze, zjadł nawet jajecznicę. Po południu wróciły ból głowy i mdłości, a teraz widzi jak przez zamieć. W skierowaniu jedno słowo: „kac”.",
  "kruk": "Kruk wręcza choremu zaproszenie ślubne i prosi o przeczytanie daty. Pan Grzegorz długo mruży oczy i mówi, że ładna czcionka. Kruk: „Trzyma je pan do góry nogami, panie Grzegorzu. Kto mu wpisał kaca? Po kacu boli głowa. Po kacu się nie ślepnie.”",
  "dowody": {
   "mgla": {
    "t": "Od popołudnia widzi jak w śnieżycy",
    "src": "objaw",
    "obj": "zamglone_widzenie",
    "start": true,
    "za": [
     "metanol",
     "botulizm",
     "udar_pnia"
    ],
    "pr": [
     "upojenie_alkoholowe"
    ]
   },
   "glowa": {
    "t": "Ból głowy, mdłości, osłabienie",
    "src": "objaw",
    "obj": "bol_glowy",
    "start": true,
    "za": [
     "metanol",
     "migrena",
     "upojenie_alkoholowe"
    ]
   },
   "pil": {
    "t": "W sobotę pił na weselu, jak wszyscy",
    "src": "rozmowa: żona",
    "start": true,
    "za": [
     "upojenie_alkoholowe"
    ]
   },
   "przerwa": {
    "t": "Rano był zdrowy: objawy wróciły kilkanaście godzin po ostatnim kieliszku",
    "src": "rozmowa: żona",
    "za": [
     "metanol"
    ],
    "pr": [
     "upojenie_alkoholowe",
     "hipoglikemia"
    ]
   },
   "kanister": {
    "t": "Na stół poszła „swojska” z niebieskiego kanistra",
    "src": "rozmowa: szwagier",
    "za": [
     "metanol"
    ]
   },
   "zrodlo": {
    "t": "Szwagier kupił spirytus od nieznajomego na parkingu, do mycia szyb też się nadawał",
    "src": "rozmowa: szwagier",
    "za": [
     "metanol"
    ]
   },
   "wujek": {
    "t": "Wujek Heniek od tego samego stołu nie wstał dziś z łóżka",
    "src": "rozmowa: szwagier",
    "za": [
     "metanol"
    ],
    "pr": [
     "migrena",
     "udar_pnia"
    ]
   },
   "butelki": {
    "t": "Kanister z lejkiem: przelewano z niego do butelek na stole",
    "src": "wizyta: remiza",
    "za": [
     "metanol"
    ]
   },
   "stol": {
    "t": "„Swojską” piło tylko sześć osób przy stole numer cztery",
    "src": "wizyta: remiza",
    "za": [
     "metanol"
    ],
    "pr": [
     "botulizm"
    ]
   },
   "oddech": {
    "t": "Oddycha szybko i głęboko, choć leży",
    "src": "badanie przy łóżku",
    "za": [
     "metanol"
    ],
    "pr": [
     "migrena"
    ]
   },
   "dno": {
    "t": "Dno oka: tarcza obrzęknięta i przekrwiona",
    "src": "badanie przy łóżku",
    "za": [
     "metanol"
    ],
    "pr": [
     "migrena",
     "hipoglikemia"
    ]
   },
   "rys": {
    "t": "Spirala faluje, cyfr na zegarze szuka palcem",
    "src": "badanie przy łóżku"
   },
   "cukier": {
    "t": "Cukier prawidłowy",
    "src": "badanie krwi",
    "pr": [
     "hipoglikemia"
    ]
   },
   "kwas": {
    "t": "Gazometria: ciężka kwasica metaboliczna",
    "src": "badanie krwi",
    "za": [
     "metanol"
    ],
    "pr": [
     "upojenie_alkoholowe",
     "migrena",
     "botulizm",
     "udar_pnia"
    ]
   },
   "etanol": {
    "t": "Zwykłego alkoholu we krwi już nie ma",
    "src": "badanie krwi",
    "za": [
     "metanol"
    ],
    "pr": [
     "upojenie_alkoholowe"
    ]
   },
   "tk": {
    "t": "TK głowy: bez krwawienia i zmian ogniskowych",
    "src": "obrazowanie",
    "pr": [
     "udar_pnia"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Grzegorz Wrona",
    "rola": "pacjent, 47 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Mógłby ktoś zgasić to światło? Przepraszam. Głowa mi pęka. I śnieży mi wszędzie, gdzie nie spojrzę.",
      "op": [
       {
        "t": "Co pan teraz widzi? Po kolei.",
        "do": "widzi"
       },
       {
        "t": "Kiedy się zaczęło?",
        "do": "kiedy"
       },
       {
        "t": "Co pan pił na weselu?",
        "do": "pil"
       }
      ]
     },
     "widzi": {
      "t": "Białe. Taka mgła. Jak się pan ruszy, to widzę, że się coś ruszyło. Ale twarzy panu nie widzę.",
      "op": [
       {
        "t": "Czego się pan boi?",
        "do": "boi"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "kiedy": {
      "t": "Po południu dopiero. Rano nic mi nie było, naprawdę. Zjadłem, pomogłem chłopakom krzesła znosić. Potem usiadłem na chwilę w kuchni. No i już tak zostało.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "pil": {
      "t": "Wódkę. Jak to na weselu. Najpierw tę ze stołu. A później szwagier przyniósł swoją.",
      "op": [
       {
        "t": "Swoją, to znaczy jaką?",
        "do": "swoja"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "swoja": {
      "t": "Nie wiem. Nie pytałem. Córkę wydawał, chodził od jednego do drugiego i polewał. To się wtedy nie pyta. Normalnie smakowała.",
      "op": [
       {
        "t": "Ile pan tego wypił?",
        "do": "ilep"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "boi": {
      "t": "Stolarz jestem. Trzydzieści lat przy pile, wszystkie palce mam. Sęka bym teraz nie znalazł. Żonie proszę nie mówić, że pytałem, ale… to wróci?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "ilep": {
      "t": "Nie liczyłem. Sześć kieliszków, może siedem. Głupio mi, wie pan. Ja tyle normalnie nie piję.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kwas": {
      "t": "Od wódki? Panie doktorze, ja nie jestem pijak. W przychodni też tak na mnie patrzyli."
     },
     "kanister": {
      "t": "Z kanistra? On mi sam nalewał. Do kieliszka. Jeszcze mówił: Grzesiek, za młodych."
     },
     "dno": {
      "t": "Czyli nie przejdzie, jak się wyśpię. Niech pan mówi wprost. Ja wolę wiedzieć."
     }
    },
    "domysl": "Wszyscy mówią, że kac. Ja kaca w życiu miałem. To nie jest kac."
   },
   "zona": {
    "n": "Bożena Wrona",
    "rola": "żona, 45 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "W przychodni kazali mu się wyspać. On mnie na korytarzu nie poznał. Stałam przed nim, tak jak teraz przed panem. I spytał, kto to.",
      "op": [
       {
        "t": "A rano? Jaki był?",
        "do": "rano"
       },
       {
        "t": "Wypił więcej niż zwykle?",
        "do": "ile"
       },
       {
        "t": "Kto jeszcze źle się czuje?",
        "do": "inni"
       }
      ]
     },
     "rano": {
      "t": "Normalny. Jajecznicę zjadł, śmiał się, że chłopaków przetrzymał. A po czwartej siedzi w kuchni i pyta, co ja przypaliłam. Że dym. Nie było żadnego dymu.",
      "op": [
       {
        "t": "Co pani wtedy zrobiła?",
        "do": "zrob"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "przerwa"
     },
     "ile": {
      "t": "Wypił, nie będę kłamać. Ale on po wódce śpiewa, a potem śpi. Nigdy nie było czegoś takiego.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "inni": {
      "t": "Nie wiem. Wszyscy odsypiają. Niech pan Zdzicha zapyta. On ich przy stole sadzał i on im polewał. Mnie dzisiaj unika.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "zrob": {
      "t": "Nic. Powiedziałam, żeby nie wymyślał. Dwie godziny tak siedział, a ja garnki myłam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kanister": {
      "t": "Siedział naprzeciwko. Patrzył na niego i mu dolewał. Proszę mnie teraz do Zdzicha nie wpuszczać."
     },
     "wujek": {
      "t": "Heniek? On sam mieszka. Ma siedemdziesiąt lat, nikt tam do jutra nie zajrzy. Gdzie ja mam telefon?"
     },
     "etanol": {
      "t": "Trzeźwy? To czemu go odesłali? Nawet go nie zbadali. Powiedzieli, że od niego czuć."
     }
    },
    "domysl": "Myślałam, że przesadza. Do czwartej wszystko było dobrze, a potem myślałam, że przesadza."
   },
   "szwagier": {
    "n": "Zdzisław Pyrka",
    "rola": "szwagier, 52 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Pyrka, szwagier. To moja córka wczoraj za mąż wychodziła. Co z nim? Mówiłem mu, żeby podjadał.",
      "op": [
       {
        "t": "Skąd była ta druga wódka?",
        "do": "swoja"
       },
       {
        "t": "Kto ją z panem pił?",
        "do": "kto"
       },
       {
        "t": "Jak się czuje reszta?",
        "do": "zdrowi"
       }
      ]
     },
     "swoja": {
      "t": "(poprawia krawat) Od znajomego. Wszyscy tak na wesela biorą. Wie pan, ile kosztuje wesele na sto dwadzieścia osób?",
      "op": [
       {
        "t": "Od jakiego znajomego?",
        "do": "znaj"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "kto": {
      "t": "Tylko rodzina. Grzesiek, ja, Heniek, dwóch kuzynów. I kierowca od orkiestry, bo się dosiadł. Ja prawie nie piłem. Wrzody mam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "zdrowi": {
      "t": "Heniek dzwonił, że z łóżka nie wstanie. Ale to Heniek. On po weselu nigdy nie wstaje.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wujek"
     },
     "znaj": {
      "t": "No znajomego. Nazwisko mam podać? To jest szpital czy komenda?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "butelki": {
      "t": "Byliście w remizie. Dobra. Był kanister. Pięć litrów. Sam to rozrabiałem, z wodą i z cytryną, i lałem do butelek. Nic nie było czuć.",
      "daje": "kanister"
     },
     "mgla": {
      "t": "Jak to nie widzi? W ogóle? (siada) To było z kanistra. Ja im chciałem zaoszczędzić. Osiem stów. O osiem stów mi chodziło.",
      "daje": "kanister"
     },
     "kanister": {
      "t": "Od faceta z parkingu. Miał tego pełną pakę. Czysty spirytus, mówi. I że szyby też tym umyję. Zaśmiał się. To ja też się zaśmiałem.",
      "daje": "zrodlo"
     },
     "kwas": {
      "t": "Ja nie wiem, co to znaczy. On z tego wyjdzie? Niech mi pan powie, że wyjdzie."
     }
    },
    "domysl": "Sałatka. W cieple stała, od razu mówiłem. To na pewno ta sałatka."
   }
  },
  "wizyta": {
   "n": "Zaplecze remizy",
   "img": "scene_met",
   "hit": "scene_met",
   "h": 2,
   "t": "Remiza po weselu. Girlandy zwiędły, orkiestra odjechała, w kuchni pachnie rozpuszczalnikiem i bigosem. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "kanister": {
     "n": "niebieski kanister",
     "t": "Pięć litrów, prawie pusty. W środku lejek. Naklejka z trupią czaszką zdarta paznokciem, został jeden róg.",
     "daje": "butelki"
    },
    "butelki": {
     "n": "stół i butelki",
     "t": "Butelki po winie. W środku resztka czegoś przezroczystego, co winem nie jest i nigdy nie było.",
     "daje": "butelki"
    },
    "tablica": {
     "n": "tablica korkowa",
     "t": "Plan stołów z winietkami. Przy stole numer cztery dopisek: „swojska, tylko rodzina”. Sześć nazwisk.",
     "daje": "stol"
    },
    "zlew": {
     "n": "zlew z garnkami",
     "t": "Bigos, rosół, sałatka. Jadło sto dwadzieścia osób i sto czternaście jest zdrowych."
    },
    "tort": {
     "n": "tort",
     "t": "Połowa tortu i figurka pana młodego. Panna młoda już zabrała swoją."
    },
    "skrzynka": {
     "n": "skrzynka z butelkami",
     "t": "Butelki z banderolami. Te są w porządku. Kłopot nie stał w skrzynce."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Poniedziałek. Pan Grzegorz pyta, czemu nikt nie zapala światła. Jest dziesiąta rano, słońce świeci mu w twarz."
   }
  },
  "zlecenia": {
   "gaz": {
    "n": "Gazometria",
    "h": 1,
    "t": "Ciężka kwasica metaboliczna, dwuwęglany bardzo niskie. Oddycha szybko, bo płuca próbują to naprawić.",
    "daje": "kwas"
   },
   "cukier": {
    "n": "Cukier z palca",
    "h": 1,
    "t": "Prawidłowy.",
    "daje": "cukier"
   },
   "etanol": {
    "n": "Alkohol etylowy we krwi",
    "h": 1,
    "t": "Niewykrywalny. On jest trzeźwy, a stan się pogarsza. Pijani robią odwrotnie.",
    "daje": "etanol"
   },
   "stez": {
    "n": "Stężenie metanolu we krwi",
    "h": 6,
    "t": "Potwierdza metanol. Wynik ładny, kompletny i spóźniony o kilka godzin: leczenie miało ruszyć wcześniej."
   },
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Bez krwawienia i zmian ogniskowych.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "obs": {
    "n": "Kroplówka i obserwacja do wytrzeźwienia",
    "h": 6,
    "t": "Mija noc.",
    "ryz": {
     "id": "wytrzezwienie",
     "fx": "oddech",
     "t": "Kroplówka kapie, wszyscy czekają, aż chory wytrzeźwieje. On jest trzeźwy od rana. Oddycha coraz szybciej, a na pytanie o liczbę palców odpowiada: jakich palców?"
    },
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "odtr",
    "t": "Natychmiast odtrutka: fomepizol, a gdy go nie ma, etanol pod kontrolą",
    "ok": 1,
    "wyj": "Odtrutka blokuje enzym, który z metanolu robi truciznę dla nerwu wzrokowego. Nie czeka się na wynik stężenia."
   },
   {
    "id": "dial",
    "t": "Hemodializa i wyrównanie kwasicy na intensywnej terapii",
    "ok": 1,
    "wyj": "Dializa usuwa to, co już krąży. Zaburzenia widzenia i ciężka kwasica oznaczają bardzo wysokie ryzyko."
   },
   {
    "id": "alarm",
    "t": "Zawiadomić sanepid i policję, odszukać wszystkich ze stołu numer cztery",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_noc",
     "d": [
      [
       "tekst",
       "Ta sama noc. Telefon w dyżurce."
      ],
      [
       "zona",
       "Panie docencie, Heniek nie odbiera. Od południa dzwonię. Od południa!"
      ],
      [
       "kruk",
       "Przy stole piło sześciu. Wyleczyliśmy jednego. Kto zadzwonił do pozostałych? Nikt."
      ],
      [
       "nowicka",
       "Karetki już jadą. Do wszystkich."
      ],
      [
       "tekst",
       "Wujek Heniek trafił na dializę w ostatniej chwili. Pozostali czuli się świetnie. Leczenia potrzebowało jeszcze dwóch."
      ]
     ]
    },
    "wyj": "Zatrucie metanolem rzadko dotyczy jednej osoby. Kto pił to samo, może jeszcze czuć się dobrze."
   },
   {
    "id": "dom",
    "t": "Kroplówka, elektrolity i do domu, niech się wyśpi",
    "ok": -1,
    "wyj": "Kac nie zaczyna się dzień później i nie zabiera wzroku.",
    "smierc": "Pan Grzegorz wyspał się w domu. Żona nie mogła go potem obudzić."
   },
   {
    "id": "czekaj",
    "t": "Czekać z odtrutką na wynik stężenia metanolu",
    "ok": -1,
    "wyj": "Wynik przychodzi po godzinach. Trucizna powstaje w tym czasie bez przerwy.",
    "smierc": "Wynik potwierdził metanol o trzeciej w nocy. Chory już tego nie dożył."
   },
   {
    "id": "wegiel",
    "t": "Węgiel aktywowany",
    "maly": true,
    "skutek": {
     "img": "er_met",
     "d": [
      [
       "tekst",
       "Oddział intensywnej terapii."
      ],
      [
       "nowicka",
       "Podaliśmy węgiel. Nic nie dał."
      ],
      [
       "kruk",
       "Bo węgiel nie wiąże alkoholi. Straciliśmy czas i czystą pościel. Teraz odtrutka i dializa."
      ]
     ]
    },
    "ok": -1,
    "wyj": "Węgiel nie wiąże alkoholi."
   }
  ],
  "wymaga": [
   "kwas"
  ],
  "bed": {
   "dno": {
    "tarcza": "przekrwiona"
   },
   "mozdzek": {
    "chod": "ataktyczny"
   },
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
  },
  "exam": {
   "glos:glowa": "Przytomny, odpowiada logicznie, ale patrzy obok ciebie. Zegar na ścianie opisuje jako „jasną plamę”.",
   "steto:klatka": {
    "t": "Płuca czyste. Oddech szybki i głęboki, choć chory leży. Tak oddycha ktoś, kto próbuje wydmuchać z siebie kwas.",
    "daje": "oddech"
   },
   "reka:glowa": "Czoło chłodne i spocone. Bez gorączki.",
   "reka:brzuch": "Brzuch tkliwy w nadbrzuszu, miękki.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "reka:dlonP": "Siła prawidłowa. Dłonie stolarza, dziesięć palców. To też jakaś informacja o jego wzroku.",
   "reka:dlonL": "Siła prawidłowa."
  },
  "bedmap": {
   "Dno oka": {
    "przekrwiona": "dno"
   },
   "Spirala i zegar": "rys"
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "hipoglikemia",
    "t": "Po alkoholu cukier potrafi spaść. Sprawdza się w pięć sekund.",
    "spr": "Cukier z palca.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "upojenie_alkoholowe",
    "t": "Był na weselu. Boli go głowa. Muszę to rozwijać?",
    "spr": "Alkohol we krwi. Jeśli wyjdzie zero, wycofuję się z klasą.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "migrena",
    "t": "Ból głowy, mdłości, śnieżenie przed oczami. Tak bywa w migrenie.",
    "spr": "Migrena nie zmienia gazometrii i nie przychodzi parami.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "botulizm",
    "t": "Wesele, wspólne jedzenie, zaburzenia widzenia. Pamiętam pewien słoik.",
    "spr": "Jad kiełbasiany nie daje kwasicy. I jedli wszyscy.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "udar_pnia",
    "t": "Wzrok, zawroty, chwiejny chód. Pień mózgu?",
    "spr": "TK głowy. I policzyć, ilu znajomych miało udar tego samego dnia.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "metanol",
    "t": "Kilkanaście godzin przerwy, a potem wzrok. Zapytałabym, z czego nalewali.",
    "spr": "Gazometria i rozmowa z tym, kto kupował alkohol.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "nerwy",
    "uklad"
   ],
   "co": [
    "toksyna"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Widzi źle oboma oczami, a krew jest kwaśna. To nie jedno miejsce, tylko cały organizm, a najbardziej cierpi nerw wzrokowy.",
    "co": "Dwóch ludzi od jednego stołu. Guz tak nie robi. Udar też nie.",
    "pilne": "Oddycha jak po biegu, a leży. Policz mu godziny, nie dni."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "przerwa"
    ],
    "t": "Automat w korytarzu połyka monetę, milczy, a po minucie wydaje kawę, której nikt już nie chce. Kruk przygląda się temu z uznaniem.",
    "m": "Kac przychodzi rano. A ten człowiek rano jadł jajecznicę i nosił krzesła. Czyli wypił coś, co organizm musiał najpierw przerobić na truciznę. Co?"
   },
   {
    "wym": [
     "wujek"
    ],
    "t": "Zieliński rozdaje rezydentom cukierki. Kruk bierze jednego, wącha i odkłada. „Pan pierwszy”, mówi uprzejmie.",
    "m": "Dwóch chorych przy jednym stole to nie przypadek. Nie pytajcie, co im jest. Zapytajcie, co pili."
   }
  ],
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
  "niesmiertelny": false,
  "nagly": {
   "n": "załamanie oddechu",
   "po": 3,
   "fx": "oddech",
   "mon": {
    "hr": 128,
    "spo2": 85
   },
   "zrodlo": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons",
   "t": "Pan Grzegorz przestaje mówić w połowie słowa. Oddech, dotąd szybki, robi się płytki i rzadki. Żona potrząsa go za ramię.",
   "op": [
    {
     "t": "Udrożnić drogi oddechowe, wentylować workiem, wezwać intensywną terapię",
     "ok": 1,
     "wyj": "Anestezjolog przejmuje oddech. Pod respiratorem można wreszcie leczyć przyczynę."
    },
    {
     "t": "Zostawić, niech odeśpi",
     "ok": -1,
     "wyj": "To nie jest sen."
    },
    {
     "t": "Wlać mu kawę do ust",
     "ok": -1,
     "wyj": "Kawa trafia do płuc, a nie do żołądka."
    },
    {
     "t": "Przyspieszyć kroplówkę",
     "ok": 0,
     "wyj": "Kroplówka leci szybciej. Klatka piersiowa rusza się wolniej."
    }
   ],
   "dalej": "Usta sinieją.",
   "dobrze": "Oddech zabezpieczony. Teraz kwasica i odtrutka, bez czekania.",
   "zle": "Kwasica i słabnący oddech zrobiły swoje."
  },
  "zwloka": {
   "od": 2,
   "t": "Pan Grzegorz nie widzi już światła latarki i coraz trudniej go dobudzić.",
   "smierc": "Kwasica narastała całą noc. Odtrutka stała w szafie dwa piętra niżej."
  },
  "epilog": {
   "dobry": "Dializa trwała noc. Wzrok wracał przez tydzień: najpierw światło, potem kontury, na końcu słoje drewna. Wujek Heniek leżał na sąsiednim stanowisku i narzekał na jedzenie. Szwagier Zdzisław poznał prokuratora.",
   "zly": "Pan Grzegorz przeżył. Widzi światło i cienie. Schody, które miał oddać we wtorek, skończył ktoś inny.",
   "smierc": "W warsztacie stoi niedokończona kołyska. Zamówiła ją panna młoda."
  },
  "sceny": {
   "dobry": {
    "img": "epi_met",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Dwa miesiące później. Warsztat stolarski."
     ],
     [
      "kruk",
      "Przyszedłem sprawdzić, czy widzi pan sęki."
     ],
     [
      "pacjent",
      "Trzy na tej desce. I kawę na pana krawacie."
     ],
     [
      "kruk",
      "To Zieliński. Wylał na mnie cały kubek, kiedy przeczytał, że zlecam panu etanol."
     ],
     [
      "zona",
      "Zdzichu siedzi w samochodzie. Boi się wejść. Przywiózł ci wódkę. Sklepową, z paragonem."
     ],
     [
      "pacjent",
      "Niech wejdzie. A wódka?"
     ],
     [
      "zona",
      "Okna umyłam."
     ],
     [
      "kruk",
      "Pierwsza rozsądna decyzja w tej rodzinie."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Miesiąc później. Korytarz poradni okulistycznej."
     ],
     [
      "pacjent",
      "Buka od jesionu palcami odróżnię. Ale czy jest dzień, czy noc… to mi żona mówi."
     ],
     [
      "zona",
      "A w papierach napisali: kac."
     ],
     [
      "kruk",
      "Tak. Jeden lekarz to napisał, a reszta przepisała. Bez badania."
     ],
     [
      "pacjent",
      "A pan?"
     ],
     [
      "kruk",
      "A ja za cicho protestowałem."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na biurku Kruka leży zaproszenie ślubne."
     ],
     [
      "zielinski",
      "„Był na weselu, nie muszę rozwijać”. To ja tak powiedziałem."
     ],
     [
      "kruk",
      "Pamiętam. I nikt z nas nie zapytał, co on tam pił."
     ],
     [
      "zielinski",
      "Co mam teraz zrobić?"
     ],
     [
      "kruk",
      "Znaleźć pozostałych. Przy tamtym stole piło sześciu. Pięciu jeszcze żyje i nie wie, co wypiło."
     ]
    ]
   }
  }
 },
 "gca": {
  "id": "gca",
  "tytul": "Zupa bez chleba",
  "sub": "krawcowa przestała się czesać, przestała jeść skórki od chleba, a potem zgasło jej oko",
  "dz": "olbrzymiokomorkowe_tetnic",
  "pilne": 1,
  "poziom": 1,
  "pacjent": {
   "n": "Irena Sadowska",
   "wiek": 73,
   "img": "er_gca"
  },
  "intro": "Wtorek, południe. Irena Sadowska (73 lata), emerytowana krawcowa. Od miesiąca boli ją głowa, a wczoraj na kilka minut „ktoś zasłonił jej prawe oko”. Przeszło. Lekarz rodzinny pisze: napięciowy ból głowy, proszę o uspokojenie pacjentki.",
  "kruk": "Kruk podaje pani Irenie grzebień i lusterko. Lusterko bierze. Grzebień kładzie na kocu, jak najdalej od siebie. Kruk: „Czterdzieści lat pilnowała pani, żeby ludziom nic nie odstawało. A dziś przyszła pani nieuczesana. Pani się nie zaniedbała. Panią boli, kiedy grzebień dotyka skóry.”",
  "dowody": {
   "bol": {
    "t": "Nowy ból głowy od miesiąca, po prawej stronie",
    "src": "objaw",
    "obj": "bol_glowy",
    "start": true,
    "za": [
     "olbrzymiokomorkowe_tetnic",
     "napieciowy_bol_glowy",
     "migrena"
    ]
   },
   "zasl": {
    "t": "Wczoraj prawe oko zgasło na kilka minut",
    "src": "objaw",
    "obj": "przemijajace_zaniewidzenie",
    "start": true,
    "za": [
     "olbrzymiokomorkowe_tetnic",
     "tia"
    ],
    "pr": [
     "napieciowy_bol_glowy",
     "choroba_zeba"
    ]
   },
   "czes": {
    "t": "Nie czesze się: skóra głowy boli przy dotyku",
    "src": "rozmowa: pacjentka",
    "obj": "tkliwosc_skroni",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "tia"
    ]
   },
   "zucie": {
    "t": "Żuchwa boli po kilku kęsach i przestaje, gdy odpocznie",
    "src": "rozmowa: pacjentka",
    "obj": "chromanie_zuchwy",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "choroba_zeba",
     "napieciowy_bol_glowy"
    ]
   },
   "chleb": {
    "t": "Od trzech tygodni kupuje tylko bułki bez skórki",
    "src": "rozmowa: piekarz",
    "za": [
     "olbrzymiokomorkowe_tetnic",
     "choroba_zeba"
    ]
   },
   "barki": {
    "t": "Rano nie może unieść rąk do kołnierza, w południe już tak",
    "src": "rozmowa: córka",
    "obj": "bole_miesni",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "migrena"
    ]
   },
   "chudnie": {
    "t": "Schudła i co wieczór ma stan podgorączkowy",
    "src": "rozmowa: córka",
    "obj": "goraczka_podgoraczkowa",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "migrena"
    ]
   },
   "szew": {
    "t": "Ostatnia sukienka ma krzywy szew. Pierwszy raz od czterdziestu lat",
    "src": "wizyta: mieszkanie",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ]
   },
   "skron": {
    "t": "Prawa tętnica skroniowa twarda, tkliwa, tętno ledwie wyczuwalne",
    "src": "badanie przy łóżku",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "neuralgia_trojdzielna",
     "migrena"
    ]
   },
   "dotyk": {
    "t": "Lekki dotyk policzka nie wywołuje bólu",
    "src": "badanie przy łóżku",
    "pr": [
     "neuralgia_trojdzielna"
    ]
   },
   "dno": {
    "t": "Dno prawego oka: tarcza blada i obrzęknięta, drobne wylewy",
    "src": "badanie przy łóżku",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "migrena",
     "choroba_zeba"
    ]
   },
   "ob": {
    "t": "OB i CRP wysokie, lekka niedokrwistość",
    "src": "badanie krwi",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "tia",
     "napieciowy_bol_glowy",
     "neuralgia_trojdzielna"
    ]
   },
   "usg": {
    "t": "USG tętnicy skroniowej: ciemna obwódka obrzękniętej ściany",
    "src": "obrazowanie",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ],
    "pr": [
     "tia"
    ]
   },
   "oslona": {
    "t": "Pierwsza dawka steroidu podana przed badaniami",
    "src": "leczenie osłonowe"
   },
   "biopsja": {
    "t": "Biopsja: zapalenie ściany tętnicy z komórkami olbrzymimi",
    "src": "badanie tkanki",
    "za": [
     "olbrzymiokomorkowe_tetnic"
    ]
   },
   "tk": {
    "t": "TK głowy prawidłowe",
    "src": "obrazowanie"
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Irena Sadowska",
    "rola": "pacjentka, 73 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Przepraszam za włosy. Zawsze byłam zadbana. Doktor na nie spojrzał i zapisał mi coś na uspokojenie.",
      "op": [
       {
        "t": "Boli panią, kiedy się pani czesze?",
        "do": "wlosy"
       },
       {
        "t": "Co pani je na co dzień?",
        "do": "je"
       },
       {
        "t": "Co się stało wczoraj z okiem?",
        "do": "oko"
       }
      ]
     },
     "wlosy": {
      "t": "Tak. Skóra boli, jakby mnie ktoś szpilkami nakłuwał. W nocy przekładam głowę, bo poduszka uwiera.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "czes"
     },
     "je": {
      "t": "Zupę. Chleba ugryzę ze cztery razy i szczęka mi słabnie, boli. Odłożę, odpocznę i mogę znowu. Przy ludziach już nie jem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zucie"
     },
     "oko": {
      "t": "Szyłam. I po prawej zrobiło się ciemno, z góry na dół, jak roleta. Siedziałam z igłą w ręku i bałam się ruszyć. Po kilku minutach wróciło.",
      "op": [
       {
        "t": "Mówiła pani o tym lekarzowi?",
        "do": "komu"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "komu": {
      "t": "Mówiłam. Powiedział, żebym odpoczęła. Nie dokończyłam zdania, a on już pisał.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "skron": {
      "t": "Tu. Tak, tutaj. Proszę nie naciskać."
     },
     "szew": {
      "t": "Trzy razy prułam. Za każdym razem myślałam, że jest prosto. Klientka nic nie powiedziała, tylko zapłaciła i więcej nie przyszła."
     },
     "ob": {
      "t": "Czyli naprawdę coś mi jest. Miesiąc mi mówią, że sobie wmawiam."
     }
    },
    "domysl": "Nie wiem. Wszyscy mówią, że starość. Już prawie uwierzyłam."
   },
   "corka": {
    "n": "Ewa Kania",
    "rola": "córka, 46 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Dzień dobry, mam pół godziny, zaparkowałam na zakazie. Mama ma napięciowe bóle głowy, tak stoi w papierach. Coś się zmieniło?",
      "op": [
       {
        "t": "Jaka jest mama rano, po wstaniu?",
        "do": "rano"
       },
       {
        "t": "Mama schudła?",
        "do": "waga"
       },
       {
        "t": "Kiedy ostatnio posiedziała z nią pani dłużej?",
        "do": "czemu"
       }
      ]
     },
     "rano": {
      "t": "Rano jej zapinam bluzkę, bo rąk nie podniesie. A w południe wiesza firanki. Myślałam, że to dlatego, żebym częściej przyjeżdżała.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "barki"
     },
     "waga": {
      "t": "Zwęża sobie spódnice. I co wieczór ma stan podgorączkowy. Mówi, że to od żelazka, że się nagrzała. A ja kiwam głową.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "chudnie"
     },
     "czemu": {
      "t": "(patrzy na telefon, potem go odkłada) W święta. Wielkanocne.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "zasl": {
      "t": "Nie widziała na oko. Rozmawiałam z nią wczoraj wieczorem. Zapytałam, co słychać, i powiedziała, że nic."
     },
     "zucie": {
      "t": "Umówiłam jej dentystę. Na przyszły miesiąc. Byłam z siebie zadowolona, że coś załatwiłam."
     },
     "dno": {
      "t": "Drugie oko też? Proszę zaczekać, zadzwonię do pracy. Dziś nie wracam."
     }
    },
    "domysl": "Nie wiem. Powinnam wiedzieć takie rzeczy o własnej matce."
   },
   "piekarz": {
    "n": "Czesław Miodek",
    "rola": "piekarz z parteru, 70 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Miodek, z piekarni na dole. Przyniosłem jej bułki. Trzydzieści lat ją znam. Coś jest niedobrze z panią Irenką.",
      "op": [
       {
        "t": "Od kiedy kupuje bułki zamiast chleba?",
        "do": "kiedy"
       },
       {
        "t": "Zauważył pan coś jeszcze?",
        "do": "widzi"
       }
      ]
     },
     "kiedy": {
      "t": "Trzy tygodnie. Zawsze brała ze skórką, najmocniej wypieczony. A teraz miękkie, i jeszcze prosi, żeby skórkę odkroić.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "chleb"
     },
     "widzi": {
      "t": "Wczoraj podała mi guzik zamiast monety. Przeprosiła i podała drugi guzik. Powiedziałem, że się zgadza.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "zucie": {
      "t": "Cztery kęsy i odpoczynek? Mój ojciec tak miał z łydką. Szedł i stawał, szedł i stawał. To była tętnica."
     },
     "szew": {
      "t": "Irenka krzywo uszyła? To niech się pan spieszy, panie doktorze."
     }
    },
    "domysl": "Nie wiem. Ale posiedzę tu, jak córka będzie musiała iść."
   }
  },
  "wizyta": {
   "n": "Mieszkanie pani Ireny",
   "img": "scene_gca",
   "hit": "scene_gca",
   "h": 2,
   "t": "Dwa pokoje nad piekarnią. Pachnie chlebem, którego nikt tu nie je. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "manekin": {
     "n": "manekin z sukienką",
     "t": "Sukienka prawie gotowa. Szew na prawym boku ucieka o palec w bok. Lewy jest idealny.",
     "daje": "szew"
    },
    "maszyna": {
     "n": "maszyna do szycia",
     "t": "Igła bez nitki. Obok sześć krótkich nitek: sześć nieudanych prób nawleczenia."
    },
    "talerz": {
     "n": "zupa i chleb",
     "t": "Zupa zjedzona. Kromka nadgryziona cztery razy i odłożona. Skórka nietknięta.",
     "daje": "zucie"
    },
    "toaletka": {
     "n": "toaletka ze szczotką",
     "t": "Na szczotce kurz. Reszta mieszkania lśni.",
     "daje": "czes"
    },
    "poduszka": {
     "n": "poduszka",
     "t": "Zrzucona na podłogę. Śpi na zwiniętym szlafroku, na lewym boku."
    },
    "leki": {
     "n": "pudełka z lekami",
     "t": "Trzy środki przeciwbólowe, jeden na uspokojenie. Każdy przepisany po rozmowie krótszej niż ulotka."
    },
    "kalendarz": {
     "n": "kalendarz",
     "t": "Dentysta za miesiąc. Okulista za pół roku. Pogrzeb koleżanki w piątek."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Środa. Pani Irena siada na łóżku i zdejmuje okulary. Zakłada je. Zdejmuje. „Lewe też się chyba namyśla”, mówi."
   }
  },
  "zlecenia": {
   "krew": {
    "n": "OB, CRP i morfologia",
    "h": 1,
    "t": "OB i CRP wysokie, lekka niedokrwistość. Napięcie nerwowe nie podnosi OB.",
    "daje": "ob"
   },
   "ster": {
    "bezl": 1,
    "n": "Pierwsza dawka steroidu od razu, zanim zrobisz resztę",
    "h": 1,
    "t": "Lek podany. Wycinek pobrany w ciągu dwóch tygodni nadal pokaże chorobę. Oko dwóch tygodni nie ma.",
    "daje": "oslona"
   },
   "usg": {
    "n": "USG tętnic skroniowych",
    "h": 1,
    "t": "Wokół światła prawej tętnicy ciemna obwódka: obrzęk ściany.",
    "daje": "usg",
    "obraz": {
     "typ": "skan",
     "img": "scan_usg_skron",
     "w": [
      64,
      62,
      17
     ]
    }
   },
   "biop": {
    "n": "Biopsja tętnicy skroniowej",
    "h": 6,
    "t": "Zapalenie ściany z komórkami olbrzymimi. Potwierdzone.",
    "daje": "biopsja",
    "ryz": {
     "id": "czekanie_biopsja",
     "zanim": [
      "oslona"
     ],
     "naj": "Podaj pierwszą dawkę steroidu. Biopsja może poczekać, oko nie.",
     "fx": "zrenica",
     "t": "Pani Irena czeka w kolejce na salę zabiegową, bez leku. Po godzinie mówi spokojnie: „Prawe już się nie odsłoniło”."
    }
   },
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Prawidłowe. Choroba siedzi na zewnątrz czaszki, a wszyscy zaglądają do środka.",
    "daje": "tk",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "zeby": {
    "n": "Zdjęcie zębów",
    "h": 2,
    "t": "Zęby jak na jej wiek znakomite. Kruk pyta, czy rwiemy je na wszelki wypadek."
   }
  },
  "leczenie": [
   {
    "id": "ster",
    "t": "Duża dawka steroidu od razu, bez czekania na biopsję",
    "ok": 1,
    "wyj": "Steroid chroni drugie oko. Wycinek można pobrać nawet do dwóch tygodni od początku leczenia."
   },
   {
    "id": "dlugo",
    "t": "Zaplanować długie leczenie: powolne zmniejszanie dawek, tocilizumab, ochrona kości i żołądka",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_gca",
     "d": [
      [
       "tekst",
       "Trzy miesiące później. Mieszkanie nad piekarnią."
      ],
      [
       "pacjentka",
       "Głowa nie bolała, to odstawiłam tabletki. Z dnia na dzień. Po co się truć?"
      ],
      [
       "kruk",
       "Nikt pani nie powiedział, że tego leku nie wolno odstawić nagle. To nasza wina, nie pani."
      ],
      [
       "lis",
       "Mam plan leczenia na dwa lata. Rozpisany. Dużymi literami."
      ],
      [
       "tekst",
       "Leczenie wznowiono tego samego dnia. Wzrok nie ucierpiał."
      ]
     ]
    },
    "wyj": "Leczenie trwa zwykle ponad dwa lata, a steroidy mają swoją cenę. Trzeba ją z góry ograniczyć."
   },
   {
    "id": "oko",
    "t": "Pilna konsultacja okulisty jeszcze dziś",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Korytarz. Pani Irena trzyma kartkę z terminem."
      ],
      [
       "pacjentka",
       "Okulista za pół roku. Pani w okienku mówi, że to szybko."
      ],
      [
       "kruk",
       "Za pół roku może nie mieć czego badać. Pani doktor Nowicka, proszę wziąć chorą pod rękę i wejść z nią do okulisty. Bez pukania."
      ],
      [
       "nowicka",
       "A jak zapyta, kto pozwolił?"
      ],
      [
       "kruk",
       "Niech pani poda moje nazwisko. I odsunie się od drzwi."
      ],
      [
       "tekst",
       "Badanie odbyło się po dwudziestu minutach."
      ]
     ]
    },
    "wyj": "Zaburzenia widzenia przy tej chorobie to wizyta tego samego dnia, nie za pół roku."
   },
   {
    "id": "czekaj",
    "t": "Najpierw biopsja, steroid dopiero po wyniku",
    "ok": -1,
    "wyj": "Wynik biopsji nie ucieknie. Wzrok tak, i nie wraca."
   },
   {
    "id": "uspok",
    "t": "Leki przeciwbólowe i uspokajające, kontrola za miesiąc",
    "ok": -1,
    "wyj": "To już przerabiała. Skutek: jedno zasłonięte oko."
   },
   {
    "id": "zab",
    "t": "Usunąć bolące zęby trzonowe",
    "maly": true,
    "skutek": {
     "img": "er_gca",
     "d": [
      [
       "tekst",
       "Tydzień później."
      ],
      [
       "pacjentka",
       "Zęby mi wyrwali, a szczęka bolała dalej. Przeszło dopiero po steroidzie."
      ],
      [
       "kruk",
       "Bo zęby były zdrowe. Chora była tętnica. Straciła pani dwa trzonowce przez nasz pośpiech. Przepraszam."
      ]
     ]
    },
    "ok": -1,
    "wyj": "Zęby są zdrowe. Boli niedokrwiony mięsień żuchwy."
   }
  ],
  "wymaga": [
   "ob"
  ],
  "bed": {
   "dno": {
    "tarcza": "blada_obrzek"
   },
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
  },
  "exam": {
   "glos:glowa": "Przytomna, w pełnym kontakcie, dowcipna. Myślenie bez zarzutu.",
   "reka:glowa": {
    "t": "Stan podgorączkowy. Pod palcami prawa tętnica skroniowa: twarda jak sznurek, tkliwa, nie zapada się pod uciskiem, tętno ledwie wyczuwalne. Lewa miękka.",
    "daje": "skron"
   },
   "reka:twarz": {
    "t": "Lekki dotyk policzków i warg odczuwa prawidłowo, po obu stronach tak samo.",
    "daje": "dotyk"
   },
   "reka:dlonP": "Siła w dłoniach prawidłowa. Uniesienie ramion ponad głowę sprawia kłopot po obu stronach.",
   "reka:dlonL": "Siła w dłoniach prawidłowa. Uniesienie ramion ponad głowę sprawia kłopot po obu stronach.",
   "mlotek:kolanoP": "Odruchy kolanowe prawidłowe, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe prawidłowe, symetryczne.",
   "steto:klatka": "Serce miarowe. Płuca czyste."
  },
  "bedmap": {
   "Dno oka": {
    "blada": "dno"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "tia",
    "t": "Zaniewidzenie na kilka minut to sygnał z tętnicy. Szukałabym zatoru.",
    "spr": "Morfologia, OB, tętnice. Zator nie boli przy czesaniu.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "napieciowy_bol_glowy",
    "t": "Rodzinny napisał, że napięciowy. Kto wie lepiej niż rodzinny?",
    "spr": "OB. Napięcie go nie podnosi.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "choroba_zeba",
    "t": "Boli ją przy gryzieniu. Zaczęłabym od zębów.",
    "spr": "Zapytaj, kiedy dokładnie boli: od pierwszego kęsa czy od czwartego.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "neuralgia_trojdzielna",
    "t": "Ból twarzy przy jedzeniu. Widzieliśmy już taką panią.",
    "spr": "Dotknij policzka. W neuralgii to wystarczy.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "migrena",
    "t": "Jednostronny ból i zaburzenia widzenia. Migrena z aurą.",
    "spr": "Migrena po raz pierwszy w siedemdziesiątym trzecim roku życia? Zbadaj skroń.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "olbrzymiokomorkowe_tetnic",
    "t": "Włosy, szczęka, barki, oko. Cztery skargi, a może jedna tętnica?",
    "spr": "Dotknij skroni i zleć OB.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "nerwy"
   ],
   "co": [
    "naczyniowe",
    "zapalenie"
   ],
   "pilne": [
    "natychmiast"
   ],
   "wsk": {
    "gdzie": "Mózg pracuje świetnie. Zgasło oko, a właściwie nerw tuż za nim.",
    "co": "Mięsień, który męczy się po czterech kęsach, i oko, które gaśnie. Obu brakuje krwi, a OB krzyczy.",
    "pilne": "Jedno oko już ostrzegało. Drugie nie musi."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "zucie"
    ],
    "t": "Kruk wchodzi po schodach za starym portierem. Portier staje co pół piętra, rozciera łydkę i rusza dalej. Kruk wraca biegiem.",
    "m": "Szczęka boli dopiero po czterech kęsach, a po odpoczynku przechodzi. To nie zęby. Tak boli mięsień, do którego nie dopływa krew."
   },
   {
    "wym": [
     "czes",
     "zasl"
    ],
    "t": "Woda w gabinecie leci coraz słabiej. Hydraulik puka w rurę: „Z zewnątrz ładna, a w środku ledwie szpara”.",
    "m": "Skóra głowy, szczęka i oko. Wszystkie zasila ta sama rodzina tętnic. Dotknijcie jej skroni. I pośpieszcie się, bo ona ma jeszcze drugie oko."
   }
  ],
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
  "niesmiertelny": true,
  "nagly": {
   "n": "gaśnie drugie oko",
   "po": 3,
   "fx": "zrenica",
   "mon": {
    "hr": 104,
    "spo2": 97
   },
   "zrodlo": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis",
   "skutek": "trwale",
   "t": "Pani Irena odkłada robótkę. „Przepraszam, czy ktoś zgasił światło po lewej?” Nikt nie gasił.",
   "op": [
    {
     "t": "Natychmiast steroid dożylnie i okulista do łóżka",
     "ok": 1,
     "wyj": "Po godzinie lewa roleta idzie w górę. Pani Irena sprawdza, czy pielęgniarka ma równo zapięty fartuch. Nie ma."
    },
    {
     "t": "Pilnie na biopsję, żeby mieć pewność",
     "ok": -1,
     "wyj": "Pewność będzie. Oka nie."
    },
    {
     "t": "Krople do oczu i ciemny pokój",
     "ok": 0,
     "wyj": "Oko jest zdrowe. Głoduje nerw za nim."
    },
    {
     "t": "Poczekać, wczoraj samo przeszło",
     "ok": -1,
     "wyj": "Wczoraj było ostrzeżenie. Dziś jest wykonanie."
    }
   ],
   "dalej": "Lewe oko widzi już tylko dolną połowę twarzy córki.",
   "dobrze": "Lek działa. Dokończ rozpoznanie, ale bez przerywania leczenia.",
   "zle": "Nerw wzrokowy obumarł."
  },
  "zwloka": {
   "od": 2,
   "t": "Prawe oko pani Ireny nie odsłoniło się dziś w ogóle."
  },
  "epilog": {
   "dobry": "Ból głowy minął po dwóch dniach steroidu. Prawe oko widzi trochę gorzej, lewe znakomicie. W piątek pani Irena zjadła kromkę chleba ze skórką, całą, i zażądała drugiej.",
   "zly": "Pani Irena nie widzi na oba oczy. Szyje jeszcze na pamięć, proste rzeczy: ścierki, poszewki. Córka nawleka jej igły na zapas."
  },
  "sceny": {
   "dobry": {
    "img": "epi_gca",
    "fx": "snieg",
    "d": [
     [
      "tekst",
      "Zima. Mieszkanie nad piekarnią."
     ],
     [
      "piekarz",
      "Ze skórką. Mocno wypieczony. Tak jak dawniej."
     ],
     [
      "pacjentka",
      "Niech pan stanie bliżej okna, docencie. Prawy rękaw ma pan dłuższy o centymetr."
     ],
     [
      "kruk",
      "Dwanaście lat noszę ten płaszcz."
     ],
     [
      "pacjentka",
      "Widzę to stąd. Bez okularów."
     ],
     [
      "kruk",
      "Wiem. Po to przyszedłem."
     ],
     [
      "pacjentka",
      "Proszę zdjąć. Poprawię."
     ],
     [
      "kruk",
      "Dziękuję, pani Ireno."
     ]
    ]
   },
   "zly": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Wiosna. Pani Irena siedzi przy oknie."
     ],
     [
      "corka",
      "Słońce świeci, mamo."
     ],
     [
      "pacjentka",
      "Wiem. Grzeje mnie w prawą rękę."
     ],
     [
      "kruk",
      "Przyszedłem przeprosić."
     ],
     [
      "pacjentka",
      "Za co? Pan był miły."
     ],
     [
      "kruk",
      "Byłem miły. Trzeba było być szybki."
     ]
    ]
   }
  }
 },
 "n2o": {
  "id": "n2o",
  "tytul": "Bita śmietana",
  "sub": "linoskoczek z parku przewraca się, gdy tylko zgaśnie światło",
  "dz": "niedobor_b12",
  "poziom": 3,
  "pacjent": {
   "n": "Oskar Bednarz",
   "wiek": 22,
   "img": "er_n2o"
  },
  "intro": "Czwartek, rano. Oskar Bednarz (22 lata), student, chodzi po taśmie rozpiętej między drzewami. Od trzech tygodni mrowią go stopy, od tygodnia spada z taśmy, a dziś w nocy przewrócił się w drodze do łazienki. Badania krwi z przychodni prawidłowe. Witamina B12 też.",
  "kruk": "Kruk gasi światło. Słychać łomot i słowo, którego nie ma w podręczniku. Kruk zapala. Oskar wisi na poręczy łóżka. Kruk: „Zgasiłem światło i leżysz. Nogi masz silne. Tylko nie czujesz, gdzie one są, więc musisz na nie patrzeć. Kto mi powie, dlaczego?”",
  "dowody": {
   "mrow": {
    "t": "Mrowienie stóp od trzech tygodni, wchodzi coraz wyżej",
    "src": "objaw",
    "obj": "mrowienia",
    "start": true,
    "za": [
     "niedobor_b12",
     "guillain_barre",
     "neuropatia_obwodowa",
     "stwardnienie_rozsiane"
    ]
   },
   "pada": {
    "t": "Spada z taśmy, po ciemku się przewraca",
    "src": "objaw",
    "obj": "ataksja",
    "start": true,
    "za": [
     "niedobor_b12",
     "neurokila"
    ]
   },
   "b12n": {
    "t": "Witamina B12 w normie, morfologia prawidłowa",
    "src": "wynik z przychodni",
    "start": true
   },
   "miesne": {
    "t": "Je mięso, jaja i ser. Żołądek zdrowy, bez operacji",
    "src": "rozmowa: pacjent"
   },
   "imprezy": {
    "t": "Od wakacji co weekend impreza na poddaszu",
    "src": "rozmowa: dziewczyna"
   },
   "balony": {
    "t": "Wdycha gaz z balonów, ostatnio codziennie",
    "src": "rozmowa: pacjent",
    "za": [
     "niedobor_b12"
    ],
    "pr": [
     "stwardnienie_rozsiane",
     "neurokila"
    ]
   },
   "butla": {
    "t": "Małe naboje przestały wystarczać: kupili dużą butlę podtlenku azotu",
    "src": "rozmowa: współlokator",
    "za": [
     "niedobor_b12"
    ]
   },
   "naboje": {
    "t": "Setki srebrnych nabojów do bitej śmietany, a w lodówce jedna cytryna",
    "src": "wizyta: poddasze",
    "za": [
     "niedobor_b12"
    ]
   },
   "prysznic": {
    "t": "Boi się zamknąć oczy pod prysznicem: gumowa mata, mycie na siedząco",
    "src": "wizyta: poddasze",
    "za": [
     "niedobor_b12"
    ]
   },
   "wolno": {
    "t": "Rozwija się od tygodni, nie od dni",
    "src": "rozmowa: dziewczyna",
    "za": [
     "niedobor_b12"
    ],
    "pr": [
     "guillain_barre"
    ]
   },
   "romberg": {
    "t": "Z zamkniętymi oczami pada: próba Romberga dodatnia",
    "src": "badanie przy łóżku",
    "obj": "zaburzenia_czucia_glebokiego",
    "za": [
     "niedobor_b12",
     "neurokila"
    ],
    "pr": [
     "zaburzenia_czynnosciowe"
    ]
   },
   "kamerton": {
    "t": "Kamertonu na kostkach nie czuje, a ukłucie czuje dobrze",
    "src": "badanie przy łóżku",
    "obj": "zaburzenia_czucia_glebokiego",
    "za": [
     "niedobor_b12"
    ],
    "pr": [
     "zaburzenia_czynnosciowe"
    ]
   },
   "babin": {
    "t": "Objaw Babińskiego obustronnie",
    "src": "badanie przy łóżku",
    "obj": "babinski",
    "za": [
     "niedobor_b12",
     "stwardnienie_rozsiane"
    ],
    "pr": [
     "neuropatia_obwodowa",
     "guillain_barre"
    ]
   },
   "zren": {
    "t": "Źrenice równe, na światło reagują prawidłowo",
    "src": "badanie przy łóżku",
    "pr": [
     "neurokila"
    ]
   },
   "homo": {
    "t": "Homocysteina i kwas metylomalonowy wysokie: witamina jest, ale nie działa",
    "src": "badanie krwi",
    "za": [
     "niedobor_b12"
    ],
    "pr": [
     "neuropatia_obwodowa"
    ]
   },
   "mrszyja": {
    "t": "MR szyi: jasne sznury tylne w kształcie odwróconej litery V",
    "src": "obrazowanie",
    "za": [
     "niedobor_b12"
    ],
    "pr": [
     "guillain_barre",
     "stwardnienie_rozsiane",
     "zaburzenia_czynnosciowe"
    ]
   },
   "mrg": {
    "t": "MR głowy prawidłowy",
    "src": "obrazowanie",
    "pr": [
     "stwardnienie_rozsiane"
    ]
   },
   "kilat": {
    "t": "Testy w kierunku kiły i HIV ujemne",
    "src": "badanie krwi",
    "pr": [
     "neurokila"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Oskar Bednarz",
    "rola": "pacjent, 22 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Nic mi nie jest. Stopy mi trochę drętwieją, od trzech tygodni. Hania spanikowała, bo się w nocy przewróciłem.",
      "op": [
       {
        "t": "Jak dokładnie czujesz stopy?",
        "do": "nogi"
       },
       {
        "t": "Co zwykle jesz? Chorowałeś na żołądek?",
        "do": "je"
       },
       {
        "t": "Bierzesz coś?",
        "do": "bierze"
       }
      ]
     },
     "nogi": {
      "t": "Jakbym chodził w grubych skarpetach. Mrowi, coraz wyżej. Staję na taśmie i nie wiem, czy ja na niej stoję. Muszę spojrzeć.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "je": {
      "t": "Wszystko. Mięso, jajka, ser. Żołądek zdrowy, nic mi nie wycinali. Witaminy też sprawdzali, są w normie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "miesne"
     },
     "bierze": {
      "t": "(za szybko) Nie. Magnez.",
      "op": [
       {
        "t": "Od tego zależy leczenie. Zostanie między nami.",
        "do": "serio"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "serio": {
      "t": "Mówię, że nic. (patrzy na drzwi, za którymi stoi Hania)",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "naboje": {
      "t": "Balony. Z tych nabojów do śmietany. Na początku na imprezach, dla śmiechu. Teraz codziennie, sam. Ale to dentyści dają ludziom. Myślałem, że nie szkodzi.",
      "daje": "balony"
     },
     "butla": {
      "t": "Bruno powiedział. Codziennie. Przez minutę jest cicho. Nikt nic ode mnie nie chce, ja od siebie też nie.",
      "daje": "balony"
     },
     "homo": {
      "t": "Czyli mam tę witaminę, tylko ona nie działa. Przez to, co wdychałem."
     },
     "mrszyja": {
      "t": "To jasne to jest mój rdzeń? To się cofnie? Proszę powiedzieć, że się cofnie."
     }
    },
    "domysl": "Nie wiem. Może się przetrenowałem. Wolałbym, żeby to było to."
   },
   "hania": {
    "n": "Hania Czapla",
    "rola": "dziewczyna, 22 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "On panu powie, że jest okej. Zbierałam go w nocy z podłogi, bo spaliła się żarówka. Leżał i mnie przepraszał.",
      "op": [
       {
        "t": "Od kiedy to trwa?",
        "do": "kiedy"
       },
       {
        "t": "Co się u was dzieje w weekendy?",
        "do": "dom"
       },
       {
        "t": "Zmienił się ostatnio?",
        "do": "zmiana"
       }
      ]
     },
     "kiedy": {
      "t": "Od końca listopada. Palce, potem stopy, teraz kolana. Co tydzień trochę wyżej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "wolno"
     },
     "dom": {
      "t": "Imprezy, od wakacji. Bruno przynosi naboje do śmietany, całe kartony. A ja nigdy nie widziałam tam żadnego ciasta.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "imprezy"
     },
     "zmiana": {
      "t": "Zamyka się w łazience i słyszę, jak się śmieje. Sam. A potem wychodzi i ma taką pustą twarz.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "balony": {
      "t": "Codziennie? Pytałam go. Dwa razy go pytałam."
     },
     "naboje": {
      "t": "Te srebrne. Ładne były. Zbierałam je do słoika, chciałam zrobić lampę."
     },
     "babin": {
      "t": "Co to znaczy, że palec idzie do góry? To niech pan mu to powie wprost. Mnie nie słucha."
     }
    },
    "domysl": "Nie wiem. Wiem, że mnie okłamuje. Nie wiem w czym."
   },
   "bruno": {
    "n": "Bruno Tkacz",
    "rola": "współlokator, 24 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Ja tylko z nim mieszkam. On będzie chodził?",
      "op": [
       {
        "t": "Co jest na tych imprezach? Mów śmiało.",
        "do": "impreza"
       },
       {
        "t": "Co zauważyłeś u Oskara?",
        "do": "oskar"
       }
      ]
     },
     "impreza": {
      "t": "Piwo. Muzyka. Jakaś bita śmietana. Normalnie, jak u wszystkich.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "oskar": {
      "t": "Podnosi nogi wysoko i patrzy na nie, jak idzie. Nagrałem to. Śmialiśmy się z tego filmiku wszyscy. On też.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "naboje": {
      "t": "Dobra. Małe się nie opłacały, to kupiliśmy dużą butlę. Na spółkę. Stoi u niego, za zasłoną.",
      "daje": "butla"
     },
     "imprezy": {
      "t": "Hania powiedziała o śmietanie. Nie ma żadnej śmietany. Jest gaz, w dużej butli. Ja ją zamówiłem.",
      "daje": "butla"
     },
     "balony": {
      "t": "Codziennie? Nie wiedziałem. Ja tylko w soboty. Panie doktorze, mnie też czasem mrowią palce."
     }
    },
    "domysl": "Nie wiem. Naprawdę nie chcę nikogo wkopać."
   }
  },
  "wizyta": {
   "n": "Poddasze Oskara",
   "img": "scene_n2o",
   "hit": "scene_n2o",
   "h": 2,
   "t": "Czwarte piętro bez windy. Bruno otwiera, mówi „nie teraz” i jednak wpuszcza. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "naboje": {
     "n": "srebrne naboje",
     "t": "Małe, stalowe, puste. Setki. Na opakowaniu: „do syfonu, do bitej śmietany”. Tyle śmietany nie zjadłby pułk.",
     "daje": "naboje"
    },
    "lodowka": {
     "n": "lodówka",
     "t": "Jedna cytryna. Śmietany brak. Przy takiej liczbie nabojów to dość wymowne.",
     "daje": "naboje"
    },
    "butla": {
     "n": "duża butla za zasłoną",
     "t": "Stalowa, z zaworem, wysokości dziecka. Na niej naklejka z uśmiechniętym ciastkiem.",
     "daje": "naboje"
    },
    "balony": {
     "n": "balony",
     "t": "Sflaczałe, kolorowe. Żaden nie ma sznurka. Nikt ich nigdzie nie wieszał."
    },
    "syfon": {
     "n": "syfon do śmietany",
     "t": "Czysty. Podejrzanie czysty: nikt go nie używał do śmietany."
    },
    "tasma": {
     "n": "taśma i buty",
     "t": "Taśma zwinięta równo, z kurzem na wierzchu. Nie używał jej od dwóch tygodni."
    },
    "prysznic": {
     "n": "prysznic",
     "t": "Gumowa mata, nowa. Dwudziestodwulatek myje się na siedząco, bo gdy zamyka oczy przy szamponie, znika mu podłoga.",
     "daje": "prysznic"
    }
   }
  },
  "dni": {
   "2": {
    "t": "Piątek. Oskar prosi, żeby na noc nie gasić światła. Mówi, że czyta. Książka leży do góry nogami."
   }
  },
  "zlecenia": {
   "homo": {
    "n": "Homocysteina i kwas metylomalonowy",
    "h": 6,
    "t": "Oba wysokie. B12 krąży we krwi i ładnie wychodzi w tabelce, tylko że gaz ją unieczynnił.",
    "daje": "homo"
   },
   "mrs": {
    "n": "MR kręgosłupa szyjnego",
    "h": 3,
    "t": "Na przekroju w sznurach tylnych jasny kształt odwróconej litery V.",
    "daje": "mrszyja",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_szyja",
     "w": [
      64,
      68,
      13
     ]
    }
   },
   "mrg": {
    "n": "MR głowy",
    "h": 3,
    "t": "Bez zmian. Stwardnienie rozsiane zwykle coś tu zostawia.",
    "daje": "mrg",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_brain"
    }
   },
   "kila": {
    "n": "Testy w kierunku kiły i HIV",
    "h": 3,
    "t": "Ujemne. Obie choroby potrafią udawać tę, więc pytanie było słuszne.",
    "daje": "kilat"
   },
   "b12": {
    "n": "Powtórzyć stężenie witaminy B12",
    "h": 3,
    "t": "Znowu w normie. Kruk pyta, czy zmierzymy jeszcze raz, aż wynik się zawstydzi."
   },
   "lp": {
    "n": "Punkcja lędźwiowa w znieczuleniu gazem",
    "h": 2,
    "t": "Płyn prawidłowy.",
    "ryz": {
     "id": "n2o_znieczulenie",
     "zanim": [
      "balony"
     ],
     "naj": "Ustal, co pacjent wdycha. Dopiero potem dobieraj znieczulenie.",
     "fx": "nogi",
     "t": "Oskar boi się igły, więc dostaje gaz rozweselający. Bierze maskę wprawnie, bez instrukcji, i uśmiecha się jak do znajomego. Wieczorem nie czuje nóg do pasa."
    }
   }
  },
  "leczenie": [
   {
    "id": "b12",
    "t": "Witamina B12 domięśniowo od razu, bez czekania na wyniki",
    "ok": 1,
    "wyj": "Pierwsza dawka przy podejrzeniu, nie po potwierdzeniu. Objawy, które trwają miesiącami, mogą zostać na zawsze."
   },
   {
    "id": "stop",
    "t": "Całkowicie odstawić podtlenek azotu, z pomocą poradni uzależnień",
    "ok": 1,
    "wyj": "Dopóki wdycha gaz, każda dawka witaminy idzie w błoto."
   },
   {
    "id": "rehab",
    "t": "Rehabilitacja chodu i zabezpieczenie domu: światło nocne, poręcz",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_klatka",
     "d": [
      [
       "tekst",
       "Druga w nocy. Klatka schodowa na poddaszu."
      ],
      [
       "hania",
       "Żarówka znowu padła. Leży na półpiętrze i mówi, że jest okej!"
      ],
      [
       "kruk",
       "Bez światła on nie wie, gdzie ma nogi. A myśmy go wypisali i nikt nie powiedział o lampce na noc."
      ],
      [
       "lis",
       "Jutro jedzie do niego fizjoterapeuta. Z poręczą."
      ],
      [
       "tekst",
       "Skończyło się na siniakach. Chodu uczył się od nowa przez zimę."
      ]
     ]
    },
    "wyj": "Zanim wróci czucie, oczy muszą zastąpić stopy. Po ciemku nie mają jak."
   },
   {
    "id": "foli",
    "t": "Sam kwas foliowy",
    "ok": -1,
    "wyj": "Kwas foliowy poprawi morfologię, która i tak jest dobra. Nerwy będą się psuć dalej."
   },
   {
    "id": "magnez",
    "t": "Magnez, wypoczynek, kontrola za trzy miesiące: B12 jest w normie",
    "ok": -1,
    "wyj": "W normie jest liczba. Oskar nie jest.",
    "smierc": "Oskar wrócił na poddasze z magnezem. Hania znalazła go w łazience, obok butli. Drzwi były zamknięte od środka."
   },
   {
    "id": "igg",
    "t": "Immunoglobuliny jak w zespole Guillaina-Barrégo",
    "maly": true,
    "skutek": {
     "img": "er_n2o",
     "d": [
      [
       "tekst",
       "Drugi dzień."
      ],
      [
       "lis",
       "Immunoglobuliny przyszły. Na chorobę, której on nie ma."
      ],
      [
       "kruk",
       "Drogi lek na nie to rozpoznanie. Zwrócić, zanim ktoś mu to podłączy."
      ]
     ]
    },
    "ok": -1,
    "wyj": "Tamta choroba biegnie w dni, odbiera odruchy i nie daje objawu Babińskiego."
   }
  ],
  "wymaga": [
   "balony"
  ],
  "bed": {
   "mozdzek": {
    "chod": "ataktyczny",
    "romberg": true
   },
   "rys": {
    "sp": {
     "seed": 67,
     "atak": 0.12
    },
    "zg": {
     "kolo": 0.2
    },
    "op": "Spirala prawie płynna, zegar kompletny. Ręce i głowa pracują dobrze: kłopot jest niżej."
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
   "opony": {
    "kark": 0,
    "kernig": 0,
    "brudz": 0
   }
  },
  "exam": {
   "glos:glowa": "Przytomny, w pełnym kontakcie. Żartuje częściej, niż trzeba.",
   "igla:stopaP": {
    "t": "Ukłucie czuje prawidłowo. Przykładasz do kostki drgający kamerton: „Zimne”. A drga? „To to drga?”",
    "daje": "kamerton"
   },
   "igla:stopaL": {
    "t": "Ukłucie czuje prawidłowo. Przykładasz do kostki drgający kamerton: „Zimne”. A drga? „To to drga?”",
    "daje": "kamerton"
   },
   "mlotek:stopaP": {
    "t": "Objaw Babińskiego dodatni: paluch unosi się w górę.",
    "daje": "babin"
   },
   "mlotek:stopaL": {
    "t": "Objaw Babińskiego dodatni: paluch unosi się w górę.",
    "daje": "babin"
   },
   "mlotek:kolanoP": "Odruch kolanowy żywszy niż zwykle.",
   "mlotek:kolanoL": "Odruch kolanowy żywszy niż zwykle.",
   "reka:dlonP": "Siła rąk prawidłowa.",
   "reka:dlonL": "Siła rąk prawidłowa.",
   "reka:brzuch": "Brzuch miękki, bez blizn po operacji.",
   "steto:klatka": "Serce miarowe. Płuca czyste.",
   "reka:glowa": "Czoło chłodne. Bez gorączki."
  },
  "bedmap": {
   "Romberg": {
    "dodatni": "romberg"
   },
   "Źrenice": {
    "równe": "zren"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "guillain_barre",
    "t": "Mrowienie od stóp w górę. Muszę myśleć o oddechu.",
    "spr": "Odruchy i czas trwania. Tam odruchy znikają, a wszystko dzieje się w dni.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "zaburzenia_czynnosciowe",
    "t": "Student, sesja, wyniki prawidłowe. Ciało strajkuje przed egzaminem.",
    "spr": "Kamerton i stopa. Babińskiego nie da się udać.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "stwardnienie_rozsiane",
    "t": "Młody, drętwienia, chwiejny chód. Sprawdziłabym mózg.",
    "spr": "MR głowy.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "neurokila",
    "t": "Pada po zamknięciu oczu. Kiedyś od tego uczono się neurologii.",
    "spr": "Źrenice i testy.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "neuropatia_obwodowa",
    "t": "Skarpetki mu mrowią. Nerwy obwodowe i tyle.",
    "spr": "Podeszwa. Jeśli paluch idzie w górę, sprawa jest w rdzeniu.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "niedobor_b12",
    "t": "Wynik jest dobry, a chory zły. Może witamina jest, tylko ktoś ją wyłączył?",
    "spr": "Homocysteina, kwas metylomalonowy i szczera rozmowa bez świadków.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "rdzen",
    "obwod"
   ],
   "co": [
    "toksyna"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Nie czuje drgań, a paluch idzie w górę. Jednym adresem jest rdzeń, drugim nerwy w stopach.",
    "co": "Je wszystko, wchłania wszystko, a witamina nie działa. Coś ją unieszkodliwia.",
    "pilne": "Oddycha, mówi, żartuje. Ale każdy dzień z tym gazem zabiera kawałek rdzenia."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "b12n"
    ],
    "t": "Kruk wkłada do latarki nowe baterie. Nie świeci. Wyjmuje je, ogląda pod lampą: obie zalane kawą Zielińskiego.",
    "m": "Witamina B12 w normie, więc wszyscy poszli do domu. Ona jest, tylko nie działa. Coś ją wyłączyło. Zbadajcie, czy pracuje, a nie, ile jej jest."
   },
   {
    "wym": [
     "naboje"
    ],
    "t": "W stołówce podają truskawki bez śmietany. „Śmietana wyszła”, mówi kucharka. Kruk odkłada łyżkę bardzo powoli.",
    "m": "Setki nabojów do śmietany i ani jednego ciasta. Ten gaz niszczy witaminę B12. Pokażcie mu te naboje. Kiedy będzie sam, nie przy dziewczynie."
   }
  ],
  "zrodla": [
   {
    "tytul": "Clinical Practice Guide: Nitrous Oxide-Induced Subacute Combined Degeneration of the Cord",
    "wydawca": "Association of British Neurologists",
    "aktualizacja": "2023-02",
    "url": "https://cdn.ymaws.com/www.theabn.org/resource/collection/6750BAE6-4CBC-4DDB-A684-116E03BFE634/23-02-22_ABN_N2O_SACD.pdf",
    "dostep": "2026-12-25"
   },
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
    "tytul": "FDA Advises Consumers Not to Inhale Nitrous Oxide Products",
    "wydawca": "FDA",
    "aktualizacja": "2025-06-04",
    "url": "https://www.fda.gov/food/alerts-advisories-safety-information/fda-advises-consumers-not-inhale-nitrous-oxide-products",
    "dostep": "2026-12-25"
   }
  ],
  "niesmiertelny": false,
  "nagly": {
   "n": "utrata przytomności w łazience",
   "po": 4,
   "fx": "oddech",
   "mon": {
    "hr": 122,
    "spo2": 78
   },
   "zrodlo": "https://www.fda.gov/food/alerts-advisories-safety-information/fda-advises-consumers-not-inhale-nitrous-oxide-products",
   "t": "Drzwi łazienki na oddziale są zamknięte. W środku syk, śmiech, a potem cisza. Pielęgniarka otwiera kluczem: Oskar leży na kafelkach, na twarzy ma maseczkę z worka.",
   "op": [
    {
     "t": "Zdjąć worek, wynieść na świeże powietrze, udrożnić drogi oddechowe, podać tlen",
     "ok": 1,
     "wyj": "Po trzech oddechach otwiera oczy. Pierwsze słowo: „Hania nie może wiedzieć”. Hania stoi w drzwiach."
    },
    {
     "t": "Ochlapać mu twarz wodą",
     "ok": 0,
     "wyj": "Mokry i nadal siny."
    },
    {
     "t": "Zrobić miejsce i poczekać, aż gaz się ulotni",
     "ok": -1,
     "wyj": "Gaz się ulatnia. Tlenu od tego w płucach nie przybywa."
    },
    {
     "t": "Szukać, skąd wziął nabój",
     "ok": 0,
     "wyj": "Z kieszeni bluzy. Teraz wiesz, a on wciąż nie oddycha."
    }
   ],
   "dalej": "Paznokcie robią się sine.",
   "dobrze": "Oddycha. Tajemnica właśnie przestała być tajemnicą.",
   "zle": "Zabrakło mu tlenu, nie witaminy.",
   "daje": "balony"
  },
  "zwloka": {
   "od": 4,
   "t": "Oskar wstaje dziś tylko z balkonikiem.",
   "smierc": "W nocy zamknął się w łazience z ostatnim nabojem. Zabrakło mu tlenu."
  },
  "epilog": {
   "dobry": "Zastrzyki co drugi dzień, potem rzadziej. Butlę Bruno oddał sam, bez uśmiechu. Mrówki odeszły z kolan po dwóch tygodniach, ze stóp po trzech miesiącach. Pierwszą noc bez lampki Oskar zapisał w kalendarzu.",
   "zly": "Oskar chodzi o kuli. W dzień radzi sobie dobrze, wieczorem prosi, żeby ktoś z nim poszedł. Taśma wisi na ścianie i jest teraz ozdobą.",
   "smierc": "W parku, między dwoma dębami, ktoś zawiązał kawałek kolorowej taśmy."
  },
  "sceny": {
   "dobry": {
    "img": "epi_n2o",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Następna jesień. Park."
     ],
     [
      "pacjent",
      "Cztery kroki. Z zamkniętymi oczami."
     ],
     [
      "kruk",
      "Widziałem. Rok temu nie zrobiłbyś jednego."
     ],
     [
      "hania",
      "On już nie mówi, że jest okej. Mówi, jak jest."
     ],
     [
      "pacjent",
      "Czasem jest źle. Wtedy dzwonię do Bruna i idziemy pochodzić."
     ],
     [
      "hania",
      "Słoik wyrzuciłam. Lampę kupiliśmy w sklepie."
     ],
     [
      "kruk",
      "Dobrze. Jeszcze raz, Oskar. Pięć."
     ]
    ]
   },
   "zly": {
    "img": "epi_klatka",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Rok później. Klatka schodowa."
     ],
     [
      "pacjent",
      "W dzień prawie nie widać. W nocy liczę stopnie."
     ],
     [
      "kruk",
      "Napisali panu, że wynik w normie."
     ],
     [
      "pacjent",
      "Dwa razy."
     ],
     [
      "kruk",
      "A trzeba było porozmawiać z panem w cztery oczy. Bez dziewczyny za drzwiami."
     ]
    ]
   },
   "smierc": {
    "img": "epi_noc",
    "fx": "noc",
    "d": [
     [
      "tekst",
      "Noc. Na parapecie dyżurki stoi słoik srebrnych nabojów."
     ],
     [
      "hania",
      "Lampę chciałam z nich zrobić."
     ],
     [
      "kruk",
      "Proszę usiąść."
     ],
     [
      "hania",
      "Czy on coś mówił? Komukolwiek?"
     ],
     [
      "kruk",
      "Powiedział, że bierze magnez. Wiedzieliśmy, że kłamie, i nikt nie wrócił zapytać drugi raz. Ja też nie."
     ]
    ]
   }
  }
 },
 "cjd": {
  "id": "cjd",
  "tytul": "Pani profesor gubi rzeczowniki",
  "sub": "we wrześniu wykładała, w listopadzie podpisywała karteczkami lampę",
  "dz": "cjd",
  "poziom": 4,
  "pacjent": {
   "n": "Barbara Lindner",
   "wiek": 67,
   "img": "er_cjd"
  },
  "intro": "Poniedziałek, rano. Prof. Barbara Lindner (67 lat), językoznawczyni. Mąż przyniósł nagrania jej wykładów. Wrzesień: bez zarzutu. Październik: szuka słów. Listopad: mówi „to, czym się świeci”. Dwa oddziały napisały już „otępienie, choroba Alzheimera” i życzyły powodzenia.",
  "kruk": "Kruk upuszcza metalową tacę. Pani profesor podskakuje całym ciałem, jak szarpnięta za sznurek. Kruk podnosi tacę i upuszcza drugi raz. Znowu. Kruk: „Przepraszam. Tę tacę upuściłem specjalnie, dwa razy. I dwa razy szarpnęło panią całą. Alzheimer tak nie robi. I nie idzie tak szybko.”",
  "dowody": {
   "slowa": {
    "t": "Gubi słowa i drogę do własnej kuchni",
    "src": "objaw",
    "obj": "otepienie",
    "start": true,
    "za": [
     "cjd",
     "otepienie",
     "limbiczne_zapalenie_mozgu",
     "otepienie_lewy"
    ]
   },
   "tempo": {
    "t": "Od pierwszych pomyłek minęły trzy miesiące",
    "src": "rozmowa: mąż",
    "obj": "stopniowe_pogarszanie",
    "start": true,
    "za": [
     "cjd",
     "limbiczne_zapalenie_mozgu"
    ],
    "pr": [
     "otepienie",
     "otepienie_lewy"
    ]
   },
   "tasmy": {
    "t": "Wykłady z trzech kolejnych miesięcy: każdy wyraźnie gorszy od poprzedniego",
    "src": "rozmowa: doktorantka",
    "za": [
     "cjd"
    ],
    "pr": [
     "otepienie",
     "otepienie_naczyniowe"
    ]
   },
   "chwieje": {
    "t": "Zatacza się i strąca filiżanki",
    "src": "rozmowa: mąż",
    "obj": "ataksja",
    "za": [
     "cjd"
    ],
    "pr": [
     "otepienie"
    ]
   },
   "bezlek": {
    "t": "Nie bierze litu ani bizmutu, nie pije, nie miała operacji mózgu",
    "src": "rozmowa: mąż",
    "pr": [
     "encefalopatia_watrobowa"
    ]
   },
   "fiszki": {
    "t": "Fiszki: pismo z tygodnia na tydzień coraz mniej czytelne",
    "src": "wizyta: gabinet",
    "za": [
     "cjd"
    ]
   },
   "kartki": {
    "t": "Karteczki na przedmiotach: „lampa”, „zegar”, „Jerzy”",
    "src": "wizyta: gabinet",
    "za": [
     "cjd",
     "otepienie"
    ]
   },
   "zryw": {
    "t": "Na hałas całe ciało szarpie się jak rażone",
    "src": "badanie przy łóżku",
    "obj": "mioklonie",
    "za": [
     "cjd"
    ],
    "pr": [
     "otepienie_naczyniowe",
     "otepienie"
    ]
   },
   "rys": {
    "t": "Cyfry zegara wypadły poza tarczę",
    "src": "badanie przy łóżku",
    "za": [
     "cjd",
     "otepienie_lewy"
    ]
   },
   "nazyw": {
    "t": "Z sześciu przedmiotów nie nazywa czterech",
    "src": "badanie przy łóżku",
    "obj": "afazja",
    "za": [
     "cjd",
     "otepienie"
    ]
   },
   "chod": {
    "t": "Chód na szerokiej podstawie, chwiejny",
    "src": "badanie przy łóżku",
    "obj": "ataksja",
    "za": [
     "cjd"
    ]
   },
   "dwi": {
    "t": "MR w dyfuzji: jasna wstążka kory",
    "src": "obrazowanie",
    "za": [
     "cjd"
    ],
    "pr": [
     "limbiczne_zapalenie_mozgu",
     "otepienie",
     "encefalopatia_watrobowa",
     "otepienie_naczyniowe"
    ]
   },
   "eeg": {
    "t": "EEG: okresowe ostre fale",
    "src": "badanie EEG",
    "za": [
     "cjd"
    ]
   },
   "rtq": {
    "t": "Płyn: test RT-QuIC dodatni",
    "src": "badanie płynu",
    "za": [
     "cjd"
    ],
    "pr": [
     "limbiczne_zapalenie_mozgu",
     "otepienie",
     "otepienie_lewy"
    ]
   },
   "plyn": {
    "t": "Płyn przejrzysty, bez cech zapalenia",
    "src": "badanie płynu",
    "za": [
     "cjd"
    ],
    "pr": [
     "limbiczne_zapalenie_mozgu"
    ]
   },
   "autoim": {
    "t": "Przeciwciała przeciw neuronom i tarczycy ujemne",
    "src": "badanie krwi",
    "pr": [
     "limbiczne_zapalenie_mozgu"
    ]
   },
   "metab": {
    "t": "Amoniak, sód, B12 i hormony tarczycy prawidłowe",
    "src": "badanie krwi",
    "pr": [
     "encefalopatia_watrobowa"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Barbara Lindner",
    "rola": "pacjentka, 67 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Dzień dobry. Pan jest… od głowy. Miałam na to słowo. Jeszcze wczoraj je miałam.",
      "op": [
       {
        "t": "Jak się pani dziś czuje?",
        "do": "jak"
       },
       {
        "t": "Czego się pani boi?",
        "do": "boi"
       },
       {
        "t": "Jeżeli to będzie zła wiadomość, chce ją pani znać?",
        "do": "chce"
       }
      ]
     },
     "jak": {
      "t": "Jak w bibliotece, z której ktoś w nocy wynosi książki. Rano idę do półki i widzę puste miejsce.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "boi": {
      "t": "Że Jurek zacznie za mnie kończyć zdania. Czterdzieści lat mnie słuchał. A teraz widzę, że czeka i cierpi.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "chce": {
      "t": "(bardzo wyraźnie) Tak. Proszę mi to powiedzieć zwykłymi słowami. I niedługo. Póki rozumiem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "dwi": {
      "t": "To białe. To jest… tam, gdzie były słowa?"
     },
     "fiszki": {
      "t": "Moje. Czterdzieści lat… pisałam. Każde słowo ma tu swoją kartkę. A ja nie wiem, której szukam."
     },
     "rtq": {
      "t": "Ma nazwę. Dziękuję. Teraz proszę powiedzieć Jurkowi. Powoli."
     }
    },
    "domysl": "Nie… nie mam na to słowa. Przepraszam."
   },
   "maz": {
    "n": "Jerzy Lindner",
    "rola": "mąż, 70 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Dwa oddziały powiedziały mi: Alzheimer, proszę się przyzwyczaić. Moja teściowa miała Alzheimera przez osiem lat. A Basia we wrześniu wygłosiła wykład bez kartki.",
      "op": [
       {
        "t": "Zauważył pan coś oprócz pamięci?",
        "do": "chod"
       },
       {
        "t": "Jakie leki żona bierze? Miała operację mózgu?",
        "do": "leki"
       },
       {
        "t": "Chorował ktoś w jej rodzinie podobnie?",
        "do": "rodzina"
       }
      ]
     },
     "chod": {
      "t": "Zatacza się. Strąca filiżanki. I ten zegar. Bije od pięćdziesięciu lat, a ona się teraz na każde uderzenie cała szarpie. Zatrzymałem go.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "chwieje"
     },
     "leki": {
      "t": "Tabletkę na ciśnienie. Litu nie, nigdy. Nie pije. Operacji też nie miała. Zdrowa była. Zawsze to ona mnie wysyłała do lekarza.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "bezlek"
     },
     "rodzina": {
      "t": "Nie. Jej ojciec miał dziewięćdziesiąt dwa lata i poprawiał ołówkiem błędy w gazecie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "dwi": {
      "t": "Pan milczy. Czyli to jest to."
     },
     "tempo": {
      "t": "Dziewięćdziesiąt cztery dni. Liczę, bo nie wiem, co innego mogę robić."
     },
     "rtq": {
      "t": "Ile czasu? (chwila) Nie. Niech pan powie jej. Ona pierwsza chciała wiedzieć."
     }
    },
    "domysl": "Nie wiem. Gdybym przyszedł z nią wcześniej, to by coś zmieniło? Proszę szczerze."
   },
   "ola": {
    "n": "Ola Wierzba",
    "rola": "doktorantka, 29 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Jestem jej doktorantką. Nagrywałam wykłady, dla studentów. Dopiero jak puściłam je po kolei, zrozumiałam, co nagrałam.",
      "op": [
       {
        "t": "Co na nich słychać?",
        "do": "nagr"
       },
       {
        "t": "Jak się zachowywała wobec was?",
        "do": "zach"
       }
      ]
     },
     "nagr": {
      "t": "We wrześniu mówi pięknie. W październiku zaczyna szukać słów. W listopadzie… mówi „to”. To, tamto, to do świecenia. Co miesiąc jakby inna osoba.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "tasmy"
     },
     "zach": {
      "t": "Tak samo dobrze. Zapomniała, jak się nazywam, i zaczęła mówić na mnie „ta mądra”. Nie poprawiłam jej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "fiszki": {
      "t": "To jej pismo? Ja je znam. To nie jest… Przepraszam. Chwilę."
     },
     "eeg": {
      "t": "Równo, co sekundę. Jakby ktoś pukał."
     },
     "nazyw": {
      "t": "Klucz. Nie wiedziała, że to klucz. Ona znała jego nazwę w jedenastu językach."
     }
    },
    "domysl": "Nie wiem. Mogę jeszcze do niej przyjść? Nie po to, żeby nagrywać."
   }
  },
  "wizyta": {
   "n": "Gabinet pani profesor",
   "img": "scene_cjd",
   "hit": "scene_cjd",
   "h": 2,
   "t": "Mieszkanie pełne książek. Pan Jerzy zatrzymuje wahadło zegara, zanim wejdziesz. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "szafa": {
     "n": "szafa z fiszkami",
     "t": "Czterdzieści tysięcy kart. Wrzesień: równe, drobne pismo. Listopad: litery jak rozsypane zapałki. Na ostatniej tylko kreska.",
     "daje": "fiszki"
    },
    "biurko": {
     "n": "biurko i luźne karty",
     "t": "Karty z ostatniego tygodnia. Hasło zaczęte dwanaście razy i ani razu nieskończone.",
     "daje": "fiszki"
    },
    "lampa": {
     "n": "lampa z karteczką",
     "t": "Karteczka: „lampa”. Pod spodem mniejsza: „do świecenia”.",
     "daje": "kartki"
    },
    "zegar": {
     "n": "zegar stojący",
     "t": "Karteczka: „zegar”. Na drugiej: „nie bije”. Każde uderzenie podrywało ją z fotela, więc wahadło stoi.",
     "daje": "kartki"
    },
    "magnetofon": {
     "n": "magnetofon",
     "t": "Taśma z październikowym wykładem. Zatrzymana w miejscu, gdzie długo szuka słowa „słowo”."
    },
    "zdjecie": {
     "n": "zdjęcie ślubne",
     "t": "Na odwrocie, świeżym atramentem: „Jerzy. Mąż. Dobry.”"
    },
    "filizanka": {
     "n": "stłuczona filiżanka",
     "t": "Trzecia w tym tygodniu. Pan Jerzy nie zdążył jeszcze pozamiatać."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Wtorek. Pani profesor wita Kruka słowami: „O, ten od tego”. Potem przeprasza, bo wie, że to nie było całe zdanie."
   }
  },
  "zlecenia": {
   "mr": {
    "n": "MR głowy z dyfuzją",
    "h": 2,
    "t": "W dyfuzji jasna wstążka biegnie wzdłuż kory, po lewej wyraźniej. W zwykłych sekwencjach prawie nic. Dlatego poprzednie dwa oddziały niczego nie zauważyły.",
    "daje": "dwi",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_dwi",
     "w": [
      95,
      50,
      14
     ]
    }
   },
   "eeg": {
    "n": "EEG",
    "h": 1,
    "t": "Okresowe ostre fale, mniej więcej co sekundę. Gdyby ich nie było, choroby by to nie wykluczało.",
    "daje": "eeg",
    "obraz": {
     "typ": "eeg",
     "k": "ostre"
    }
   },
   "rtq": {
    "n": "Płyn: test RT-QuIC w kierunku prionów",
    "h": 6,
    "t": "Dodatni. Laboratorium dzwoni osobiście, bo takich wyników nie wysyła się faksem.",
    "daje": "rtq",
    "wym": [
     "plyn"
    ]
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Płyn przejrzysty, bez cech zapalenia. Próbki oznaczono i zabezpieczono.",
    "daje": "plyn",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   },
   "auto": {
    "n": "Przeciwciała przeciw neuronom i tarczycy",
    "h": 6,
    "t": "Ujemne. Szkoda: to dałoby się leczyć.",
    "daje": "autoim"
   },
   "met": {
    "n": "Amoniak, sód, B12, hormony tarczycy",
    "h": 2,
    "t": "Wszystko prawidłowe. Kolejne drzwi zamknięte, ale trzeba było nacisnąć klamkę.",
    "daje": "metab"
   },
   "biop": {
    "n": "Biopsja mózgu",
    "h": 6,
    "t": "Wycinek pobrany.",
    "ryz": {
     "id": "biopsja_priony",
     "fx": "telefon",
     "t": "Dzwoni blok operacyjny. Narzędzi po biopsji użyto już u dwóch następnych chorych, po zwykłej sterylizacji. Zwykła sterylizacja nie niszczy prionów. Teraz trzeba zadzwonić do dwóch rodzin."
    },
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "prawda",
    "t": "Powiedzieć prawdę pani profesor i mężowi teraz, póki ona może decydować",
    "ok": 1,
    "wyj": "Prosiła o to wprost. Za miesiąc nie będzie już z kim o tym rozmawiać."
   },
   {
    "id": "paliat",
    "t": "Opieka paliatywna: leczenie zrywów, spokój, cisza, dom",
    "pom": true,
    "brak": {
     "img": "er_cjd",
     "d": [
      [
       "tekst",
       "Kilka dni później."
      ],
      [
       "maz",
       "W nocy nią całą szarpie. Drzwi trzasną, a ona się boi."
      ],
      [
       "kruk",
       "Powiedzieliśmy jej prawdę i wyszliśmy. Choroby nie wyleczymy. Ale na szarpnięcia i na lęk są leki, tylko nikt ich nie zlecił."
      ],
      [
       "tekst",
       "Po lekach pani profesor przesypia noc. Pan Jerzy też."
      ]
     ]
    },
    "ok": 1,
    "wyj": "Leczenia przyczynowego nie ma. Leczenie objawów jest i zmienia wszystko, co jeszcze zostało."
   },
   {
    "id": "narz",
    "t": "Uprzedzić personel i oznaczyć próbki: szczególne zasady przy tkance nerwowej",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Następny ranek. Telefon z laboratorium."
      ],
      [
       "lis",
       "Laboratorium dzwoni. Pytają, czemu na probówkach z płynem nie było ostrzeżenia."
      ],
      [
       "kruk",
       "Bo wszyscy myśleli, że nakleił ktoś inny. Ktoś się zakłuł?"
      ],
      [
       "nowicka",
       "Nikt. Sprawdziłam wszystkich."
      ],
      [
       "kruk",
       "Dobrze. Następnym razem sprawdzamy przed wysłaniem."
      ],
      [
       "tekst",
       "Próbki zabezpieczono. Nikomu nic się nie stało."
      ]
     ]
    },
    "wyj": "Zwykłe metody sterylizacji nie niszczą prionów. Wystarczy rozsądek i rękawiczki, izolacji nie trzeba."
   },
   {
    "id": "alz",
    "t": "Leki na chorobę Alzheimera i wizyta za pół roku",
    "ok": -1,
    "wyj": "Za pół roku najpewniej nie będzie komu na nią przyjść."
   },
   {
    "id": "cud",
    "t": "Eksperymentalna kuracja z internetu, byle coś robić",
    "ok": -1,
    "wyj": "Nic nie zatrzymuje tej choroby. „Byle coś” zabierze jej ostatnie dobre tygodnie."
   },
   {
    "id": "izol",
    "t": "Pełna izolacja, zakaz odwiedzin i dotykania",
    "ok": -1,
    "wyj": "Dotyk i rozmowa nie przenoszą prionów. Samotność za to działa natychmiast."
   }
  ],
  "wymaga": [
   "dwi",
   "autoim"
  ],
  "bed": {
   "mowa": {
    "afazja": "nazywanie"
   },
   "mozdzek": {
    "chod": "ataktyczny"
   },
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
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
   "opony": {
    "kark": 0,
    "kernig": 0,
    "brudz": 0
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Klaszczesz raz, tuż za jej głową. Całe ciało się szarpie, krótko i gwałtownie. Po chwili drugi raz, tak samo.",
    "daje": "zryw"
   },
   "reka:dlonP": "Siła prawidłowa. Palce co jakiś czas podrywają się same.",
   "reka:dlonL": "Siła prawidłowa. Palce co jakiś czas podrywają się same.",
   "mlotek:kolanoP": "Odruchy kolanowe żywsze, symetryczne.",
   "mlotek:kolanoL": "Odruchy kolanowe żywsze, symetryczne.",
   "reka:glowa": "Czoło chłodne. Bez gorączki.",
   "steto:klatka": "Serce miarowe. Płuca czyste."
  },
  "bedmap": {
   "Spirala i zegar": "rys",
   "Nazywanie": {
    "zaburzone": "nazyw"
   },
   "Chód": {
    "ataktyczny": "chod",
    "szerokiej podstawie": "chod"
   },
   "Punkcja lędźwiowa": "plyn"
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "encefalopatia_watrobowa",
    "t": "Splątanie i zrywy mięśni. Zanim powiem coś strasznego, sprawdzę amoniak.",
    "spr": "Amoniak, sód, tarczyca, B12.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "otepienie",
    "t": "Dwa oddziały napisały Alzheimer. Będziemy się kłócić z dwoma oddziałami?",
    "spr": "Kalendarz. Alzheimer liczy w latach.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "limbiczne_zapalenie_mozgu",
    "t": "Szybko i u kogoś zdrowego. Jeśli to zapalenie, można ją wyleczyć. Szukajmy tego najpierw.",
    "spr": "Płyn i przeciwciała.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "otepienie_naczyniowe",
    "t": "Skokowo gorzej, chwiejny chód. Może seria małych udarów?",
    "spr": "MR głowy.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "otepienie_lewy",
    "t": "Otępienie, potknięcia, wahania. Ciała Lewy’ego pasują jak ulał.",
    "spr": "Tempo. Trzy miesiące to za szybko.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "cjd",
    "t": "Otępienie w trzy miesiące, zrywy na hałas i chwiejny chód. Boję się powiedzieć to głośno.",
    "spr": "Dyfuzja, EEG i RT-QuIC. I uprzedzić blok operacyjny.",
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
    "dzis"
   ],
   "wsk": {
    "gdzie": "Słowa, zegar, chód, zrywy. Kora i to, co pod nią, z obu stron naraz.",
    "co": "Nie bakteria, nie guz, nie zator. Z tej listy najbliżej temu do trucizny: białko o złym kształcie psuje kolejne.",
    "pilne": "Jej to nie uratuje. Ale rozmowę trzeba odbyć, póki jest z kim."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "tempo"
    ],
    "t": "Kruk przewija taśmę z wykładem na podwójnej prędkości. Technik mówi, że tak się nie słucha. „Tak się choruje”, odpowiada Kruk.",
    "m": "Alzheimer zabiera pamięć latami. Jej starczyły trzy miesiące. Nie pytajcie, jakie to otępienie. Zapytajcie, co jest tak szybkie."
   },
   {
    "wym": [
     "dwi"
    ],
    "t": "W stołówce ktoś źle złożył serwetkę. Następne w stosie układają się tak samo krzywo. Kruk patrzy na nie i nie je.",
    "m": "Nie ma bakterii, nie ma wirusa, nie ma zapalenia. Jest jedno źle złożone białko, które psuje następne. Da się je wykryć w płynie."
   }
  ],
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
  "niesmiertelny": true,
  "nagly": {
   "n": "napad drgawkowy",
   "po": 4,
   "fx": "drgawki",
   "mon": {
    "hr": 134,
    "spo2": 90
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
   "skutek": "trwale",
   "t": "Na korytarzu spada wózek z naczyniami. Pani profesor szarpie się raz, drugi, a potem drgawki już nie ustają.",
   "op": [
    {
     "t": "Na bok, coś miękkiego pod głowę, liczyć czas, przygotować lek",
     "ok": 1,
     "wyj": "Napad mija po minucie. Pan Jerzy liczył na głos, żeby mieć coś do roboty."
    },
    {
     "t": "Trzymać ją mocno, żeby się nie obiła",
     "ok": 0,
     "wyj": "Drgawki nie słabną, za to na rękach zostają siniaki."
    },
    {
     "t": "Włożyć jej coś między zęby",
     "ok": -1,
     "wyj": "Ząb pęka, a odłamek jest teraz w gardle."
    },
    {
     "t": "Mówić do niej głośno, żeby wróciła",
     "ok": 0,
     "wyj": "Nie słyszy. A hałas to ostatnie, czego jej trzeba."
    }
   ],
   "dalej": "Ślina zbiera się w ustach.",
   "dobrze": "Od teraz na sali jest cicho. Kruk własnoręcznie wykleił filcem wszystkie wózki.",
   "zle": "Zachłysnęła się. Od dziś już prawie nie mówi."
  },
  "zwloka": {
   "od": 4,
   "t": "Pani profesor mówi dziś tylko „to” i „tam”. Z każdym dniem mniej jest osoby, której trzeba powiedzieć prawdę."
  },
  "epilog": {
   "dobry": "Tej choroby nie da się wygrać i nikt tu nie udawał, że się dało. Pani profesor dowiedziała się prawdy, dopóki mogła o niej rozmawiać. Podyktowała ostatnie hasło, wybrała muzykę i wróciła do domu. Zmarła w lutym, w swoim fotelu, trzymając męża za rękę.",
   "zly": "Prawda przyszła, gdy nie było już komu jej powiedzieć. Pan Jerzy do końca czekał na wizytę wyznaczoną za pół roku."
  },
  "sceny": {
   "dobry": {
    "img": "epi_cjd",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Zimowe słońce. Gabinet pani profesor."
     ],
     [
      "maz",
      "Czytam jej fiszki, po jednej dziennie. Dziś: kruk. „Ptak czarny, mądry, hałaśliwy”."
     ],
     [
      "kruk",
      "Kiedy to napisała?"
     ],
     [
      "pacjentka",
      "Upuścił… tacę."
     ],
     [
      "kruk",
      "Tak. To ja. Przepraszam jeszcze raz."
     ],
     [
      "ola",
      "Pani profesor podyktowała ostatnie hasło. „Prawda: rzecz, którą mówi się komuś, a nie o kimś”."
     ],
     [
      "pacjentka",
      "Ta… mądra."
     ],
     [
      "kruk",
      "Mogę to przepisać? Chciałbym to czytać młodym lekarzom, zanim wejdą na salę."
     ]
    ]
   },
   "zly": {
    "img": "epi_puste",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Marzec. Puste mieszkanie, zegar znowu bije."
     ],
     [
      "maz",
      "Pytała mnie, co się z nią dzieje. A ja mówiłem: nic, kochanie. Bo nikt mi nie powiedział, co mam mówić."
     ],
     [
      "ola",
      "A ona prosiła, żeby jej nie oszukiwać."
     ],
     [
      "kruk",
      "Prosiła nas. Pełnym zdaniem, jednym z ostatnich. A my czekaliśmy na lepszy moment."
     ]
    ]
   }
  }
 },
 "rop": {
  "id": "rop",
  "tytul": "Fałszywa nuta",
  "sub": "trębacz fałszuje po raz pierwszy w życiu, a wszyscy patrzą na jego usta",
  "dz": "ropien_mozgu",
  "pilne": 2,
  "poziom": 3,
  "pacjent": {
   "n": "Zenon Tarka",
   "wiek": 52,
   "img": "er_rop"
  },
  "intro": "Czwartek, 16:40. Zenon Tarka (52 lata), trębacz orkiestry strażackiej, zafałszował na pogrzebie. Pierwszy raz od trzydziestu lat. Powietrze ucieka mu lewym kącikiem ust. Od tygodnia boli go głowa, a dziś upuścił ustnik z lewej ręki. W skierowaniu napisano: „porażenie nerwu twarzowego, przewiało go”.",
  "kruk": "Kruk czyta skierowanie i oddaje je Zielińskiemu dwoma palcami. Kruk: „Ktoś napisał, że go przewiało. Czoło marszczy pan równo, tylko lewy kącik ust nie chce. To nie jest nerw twarzowy. To jest mózg. I nie ma na co czekać.”",
  "dowody": {
   "usta": {
    "t": "Powietrze ucieka lewym kącikiem ust",
    "src": "objaw",
    "obj": "porazenie_twarzowe",
    "start": true,
    "za": [
     "porazenie_bella",
     "udar_tetniczy",
     "ropien_mozgu",
     "glejak"
    ]
   },
   "glowa": {
    "t": "Od tygodnia ból głowy, najgorszy rano",
    "src": "objaw",
    "obj": "bol_glowy",
    "start": true,
    "za": [
     "ropien_mozgu",
     "glejak",
     "przerzuty_mozgu"
    ]
   },
   "czolo": {
    "t": "Czoło marszczy się równo: uszkodzenie leży w mózgu, nie w nerwie",
    "src": "badanie przy łóżku",
    "za": [
     "ropien_mozgu",
     "glejak",
     "udar_tetniczy"
    ],
    "pr": [
     "porazenie_bella"
    ]
   },
   "reka": {
    "t": "Lewa ręka słabsza",
    "src": "badanie przy łóżku",
    "obj": "objawy_ogniskowe",
    "za": [
     "ropien_mozgu",
     "glejak",
     "udar_tetniczy",
     "przerzuty_mozgu"
    ],
    "pr": [
     "porazenie_bella",
     "choroba_zeba"
    ]
   },
   "tarcza": {
    "t": "Zatarte tarcze nerwów wzrokowych: w głowie jest za ciasno",
    "src": "badanie przy łóżku",
    "obj": "tarcza_zastoinowa",
    "za": [
     "ropien_mozgu",
     "glejak",
     "przerzuty_mozgu"
    ],
    "pr": [
     "porazenie_bella",
     "choroba_zeba"
    ]
   },
   "narasta": {
    "t": "Fałszuje od trzech tygodni, z próby na próbę gorzej",
    "src": "rozmowa: kapelmistrz",
    "za": [
     "ropien_mozgu",
     "glejak",
     "przerzuty_mozgu"
    ],
    "pr": [
     "udar_tetniczy"
    ]
   },
   "zachow": {
    "t": "Od dwóch tygodni drażliwy i nieuważny, zapomina solówek",
    "src": "rozmowa: córka",
    "obj": "zmiana_osobowosci",
    "za": [
     "ropien_mozgu",
     "glejak"
    ]
   },
   "kieszen": {
    "t": "W kieszeni munduru goździki i pusty blister tabletek przeciwbólowych",
    "src": "obserwacja",
    "obj": "bol_zeba",
    "za": [
     "choroba_zeba",
     "ropien_mozgu"
    ]
   },
   "zabprz": {
    "t": "Przyznaje: ząb boli od dwóch miesięcy, bierze tabletki co kilka godzin",
    "src": "rozmowa: pacjent",
    "obj": "bol_zeba",
    "za": [
     "choroba_zeba",
     "ropien_mozgu"
    ]
   },
   "kosz": {
    "t": "W koszu pełno pustych blistrów. Te tabletki zbijają też gorączkę",
    "src": "wizyta w remizie",
    "za": [
     "ropien_mozgu",
     "choroba_zeba"
    ]
   },
   "goraczka": {
    "t": "Bez tabletek pojawiły się dreszcze i gorączka",
    "src": "obserwacja",
    "obj": "goraczka",
    "za": [
     "ropien_mozgu"
    ],
    "pr": [
     "glejak"
    ]
   },
   "stoma": {
    "t": "Ropa przy korzeniu górnego zęba",
    "src": "konsultacja",
    "za": [
     "ropien_mozgu",
     "choroba_zeba"
    ]
   },
   "crp": {
    "t": "Wskaźniki stanu zapalnego podwyższone tylko trochę",
    "src": "badanie krwi",
    "za": [
     "ropien_mozgu",
     "choroba_zeba"
    ]
   },
   "mr": {
    "t": "MR z kontrastem: pierścień w prawym płacie czołowym, wokół obrzęk",
    "src": "obrazowanie",
    "za": [
     "ropien_mozgu",
     "glejak",
     "przerzuty_mozgu"
    ],
    "pr": [
     "porazenie_bella",
     "udar_tetniczy",
     "choroba_zeba"
    ]
   },
   "dwi": {
    "t": "Dyfuzja: środek pierścienia świeci. To gęsta ropa, nie martwy guz",
    "src": "obrazowanie",
    "za": [
     "ropien_mozgu"
    ],
    "pr": [
     "glejak",
     "przerzuty_mozgu"
    ]
   },
   "klatka": {
    "t": "TK klatki piersiowej i brzucha: guza nie ma",
    "src": "obrazowanie",
    "pr": [
     "przerzuty_mozgu"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Zenon Tarka",
    "rola": "pacjent, 52 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Na pogrzebie grałem. Kolegi. „Ciszę”, dwanaście taktów. I w połowie uciekło mi powietrze, bokiem. Wdowa podniosła głowę.",
      "op": [
       {
        "t": "Kiedy zauważył pan pierwszy kłopot?",
        "do": "w0"
       },
       {
        "t": "Oprócz głowy coś pana boli?",
        "do": "w1"
       },
       {
        "t": "Co się dzieje z lewą ręką?",
        "do": "w2"
       }
      ]
     },
     "w0": {
      "t": "Dzisiaj. No, wcześniej też trochę. Myślałem, że ustnik mi nie leży.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "w1": {
      "t": "Nie. Nic mnie nie boli. (Odwraca prawy policzek od światła.)",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "w2": {
      "t": "Upuściłem ustnik. Ojca. Patrzyłem, jak leci, i nie zacisnąłem palców. Kazałem im się zacisnąć.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kieszen": {
      "t": "Ząb. Od dwóch miesięcy. Biorę tabletkę co parę godzin i jakoś idzie. Bałem się, że wyrwą. Bez tego zęba już nie zagram.",
      "daje": "zabprz"
     },
     "mr": {
      "t": "To jest we mnie? Wielkie jak orzech. Iga widziała to zdjęcie?"
     },
     "stoma": {
      "t": "Trzeba wyrwać? Naprawdę da się go leczyć? Dwa miesiące się tego bałem."
     }
    },
    "domysl": "Nie wiem. Myślałem, że po prostu się kończę jako trębacz."
   },
   "kapelmistrz": {
    "n": "Celina Dudek",
    "rola": "kapelmistrzyni, 60 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Prowadzę tę orkiestrę dwadzieścia lat. Zenek przez ten czas nie zafałszował ani razu. Jak on fałszuje, to jest chory.",
      "op": [
       {
        "t": "Kiedy usłyszała to pani pierwszy raz?",
        "do": "w0"
       },
       {
        "t": "Zmieniło się w nim coś jeszcze?",
        "do": "w1"
       }
      ]
     },
     "w0": {
      "t": "Trzy tygodnie temu, na próbie. Jeden dźwięk. Potem na każdej próbie więcej. Zaznaczałam mu w nutach ołówkiem i nic nie mówiłam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "narasta"
     },
     "w1": {
      "t": "Nakrzyczał na kolegę, o krzesło. Zenek, który nigdy na nikogo głosu nie podniósł. Potem usiadł i chyba nie pamiętał, o co poszło.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kieszen": {
      "t": "Goździki. Czułam je od niego od tygodni. Moja babcia kładła goździk na bolący ząb. Powinnam była się domyślić."
     },
     "kosz": {
      "t": "To wszystko on? A ja mu mówiłam: głośniej, Zenek."
     }
    },
    "domysl": "Nie wiem. Ja słyszę tylko, że coś jest nie tak. Zawsze to słyszę pierwsza."
   },
   "corka": {
    "n": "Iga Tarka",
    "rola": "córka, perkusistka, 24 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Tata mówi, że wszystko gra. Od miesiąca nic nie gra. Mieszkam z nim, widzę.",
      "op": [
       {
        "t": "Co się zmieniło w domu?",
        "do": "w0"
       },
       {
        "t": "Miał gorączkę albo dreszcze?",
        "do": "w1"
       },
       {
        "t": "Kiedy był ostatnio u dentysty?",
        "do": "w2"
       }
      ]
     },
     "w0": {
      "t": "Wybucha, a potem siedzi i patrzy w ścianę. W niedzielę zapomniał swojej solówki. Grał mi ją do snu, jak byłam mała.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zachow"
     },
     "w1": {
      "t": "Mówi, że nie. Ale rano pościel jest mokra. Mówi, że mu za ciepło pod kołdrą. A śpi przy otwartym oknie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "w2": {
      "t": "Nigdy. Wchodził do płonących domów, a dentysty się boi. Wszyscy się z tego śmiejemy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "zabprz": {
      "t": "Dwa miesiące. Gotowałam mu zupy, bo mówił, że ma na nie ochotę."
     },
     "dwi": {
      "t": "Od zęba. Ja mu to powiem. Od pana przyjmie to jak rozkaz, a ode mnie posłucha."
     }
    },
    "domysl": "Nie wiem. Bałam się, że to udar. Dalej się boję."
   }
  },
  "zblizenie": {
   "n": "Mundur galowy",
   "img": "close_mundur",
   "w": [
    84,
    38,
    15
   ],
   "t0": "Mundur wisi na oparciu krzesła. Sznury, guziki, medal za powódź. Kruk nie patrzy na medal.",
   "t": "Z kieszeni wystaje buteleczka goździków i pusty blister. Kruk wącha. „Goździki. Albo piecze pierniki w lipcu, albo boli go ząb i boi się o tym powiedzieć.”",
   "daje": "kieszen"
  },
  "wizyta": {
   "n": "Sala prób w remizie",
   "img": "scene_rop",
   "hit": "scene_rop",
   "h": 2,
   "t": "Krzesła stoją w półkolu. Jedno jest odsunięte. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "mundury": {
     "n": "szafa z mundurami",
     "t": "Wszystkie pachną naftaliną. Miejsce po mundurze Zenona pachnie goździkami."
    },
    "stolik": {
     "n": "stolik",
     "t": "Kubek, spodek z goździkami i buteleczka kropli na zęby. Prawie pusta. Ktoś tu leczył się sam, między marszem a polką."
    },
    "kosz": {
     "n": "kosz na śmieci",
     "t": "Blister na blistrze. Tabletki przeciwbólowe, które przy okazji zbijają gorączkę. Dlatego nikt jej nie zauważył.",
     "daje": "kosz"
    },
    "pulpit": {
     "n": "nuty Celiny",
     "t": "Ołówkowe krzyżyki przy partii trąbki. Trzy tygodnie temu jeden na stronę. Teraz strona jest szara.",
     "daje": "narasta"
    },
    "trabka": {
     "n": "trąbka",
     "t": "Wypolerowana, sprawna. Stroi idealnie. To nie instrument fałszuje."
    },
    "futeral": {
     "n": "futerał",
     "t": "W środku ściereczka i wizytówka dentysty. Zgięta na pół, nigdy nierozłożona."
    },
    "helm": {
     "n": "hełm",
     "t": "Hełm Zenona z powodzi. Człowiek odważny. Z jednym wyjątkiem."
    },
    "dyplomy": {
     "n": "dyplomy",
     "t": "Pierwsze miejsce, pierwsze miejsce, wyróżnienie. Pod wyróżnieniem dopisek: „Zenek miał katar”."
    },
    "lustro": {
     "n": "lustro",
     "t": "Do ćwiczenia zadęcia. Musiał widzieć, że lewy kącik nie trzyma."
    },
    "beben": {
     "n": "bęben",
     "t": "Bęben Igi. Naklejka: „Nie stukać, śpi”."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Piątek. Tabletki zostały w remizie. W nocy Zenon dostał dreszczy, rano termometr pokazał gorączkę. „To kołdra”, mówi.",
    "daje": [
     "goraczka"
    ]
   }
  },
  "zlecenia": {
   "tk": {
    "n": "TK głowy bez kontrastu",
    "h": 1,
    "t": "Ciemna plama w prawym płacie czołowym i dużo obrzęku. Krwi nie ma. Co to jest, tego takie badanie nie powie."
   },
   "mr": {
    "n": "MR głowy z kontrastem",
    "h": 2,
    "t": "Gładki pierścień w prawym płacie czołowym, wokół obrzęk. Pierścień robi ropień, robi go też guz z martwym środkiem. Trzeba ich czymś rozróżnić.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_ropien",
     "w": [
      45,
      39,
      13
     ]
    }
   },
   "dwi": {
    "n": "MR: obrazowanie dyfuzyjne",
    "h": 1,
    "t": "Środek pierścienia świeci. Woda nie może się tam swobodnie ruszać, bo tkwi w gęstej ropie. Martwy środek guza zwykle tak nie świeci.",
    "daje": "dwi",
    "obraz": {
     "typ": "skan",
     "img": "scan_dwi_ropien",
     "w": [
      45,
      39,
      13
     ]
    }
   },
   "stoma": {
    "n": "Konsultacja stomatologiczna",
    "h": 1,
    "t": "Zenon otwiera usta dopiero, gdy Iga bierze go za rękę. Górny ząb po prawej jest zniszczony, przy korzeniu zbiera się ropa.",
    "daje": "stoma"
   },
   "crp": {
    "n": "Morfologia i wskaźniki stanu zapalnego",
    "h": 1,
    "t": "Podwyższone, ale nieznacznie. Przy ropniu mózgu krew potrafi milczeć.",
    "daje": "crp"
   },
   "klatka": {
    "n": "TK klatki piersiowej i brzucha",
    "h": 2,
    "t": "Guza, który mógłby dać przerzut, nie widać.",
    "daje": "klatka"
   },
   "punkcja": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Punkcja przerwana.",
    "ryz": {
     "id": "punkcja_przy_ropniu",
     "fx": "zrenica",
     "t": "Po pierwszych kroplach Zenon przestaje odpowiadać, a prawa źrenica się poszerza. Ropień rozpychał mózg od góry, a my otworzyliśmy odpływ na dole."
    }
   },
   "bell": {
    "n": "Leczenie „przewianego nerwu” i kontrola za dwa tygodnie",
    "h": 2,
    "t": "Nerw był zdrowy od początku. Kłopot jest gdzie indziej i rośnie.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "igla",
    "t": "Neurochirurg: odciągnąć ropę igłą i wysłać ją na posiew",
    "ok": 1,
    "op": 1,
    "wyj": "Ropień jest duży i uciska mózg. Igła zmniejsza ucisk i mówi, z jaką bakterią walczymy."
   },
   {
    "id": "anty",
    "t": "Antybiotyki od razu, potem dobrane do posiewu, przez wiele tygodni",
    "ok": 1,
    "wyj": "Bez nich ropa wróci. Zaczyna się od razu, zwykle na kilka tygodni, i sprawdza obrazem, czy ropień maleje."
   },
   {
    "id": "zab",
    "t": "Wyleczyć chory ząb",
    "ok": 1,
    "pom": true,
    "wyj": "Stamtąd przyszły bakterie. Zostawione źródło może wysłać następne.",
    "brak": {
     "img": "er_rop",
     "d": [
      [
       "tekst",
       "Dziesięć dni po operacji."
      ],
      [
       "corka",
       "Tata znowu je zupę. I pachnie goździkami."
      ],
      [
       "nowicka",
       "Zęba nikt nie leczył. Nie ma go w zaleceniach."
      ],
      [
       "kruk",
       "Czyli ropień usunęliśmy, a to, z czego powstał, siedzi dalej w szczęce. Dentysta, dzisiaj. Córka może trzymać go za rękę."
      ]
     ]
    }
   },
   {
    "id": "aed",
    "t": "Lek zapobiegający napadom padaczkowym",
    "ok": 1,
    "pom": true,
    "wyj": "Ropień drażni korę mózgu. Napady są częste, więc zapobiega się im z wyprzedzeniem.",
    "brak": {
     "img": "er_rop",
     "d": [
      [
       "tekst",
       "Trzecia noc po operacji."
      ],
      [
       "zielinski",
       "Miał napad. Krótki, już po wszystkim. Leku przeciwpadaczkowego nie zleciliśmy."
      ],
      [
       "kruk",
       "Po ropniu mózg jest podrażniony i napad był do przewidzenia. Lek włączyć teraz."
      ]
     ]
    }
   },
   {
    "id": "steroid",
    "t": "Sam steroid na obrzęk i kontrola za miesiąc",
    "ok": -1,
    "wyj": "Steroid bywa potrzebny na krótko, przy groźnym obrzęku. Sam, bez antybiotyku i odciągnięcia ropy, niczego nie leczy.",
    "smierc": "Obrzęk na chwilę zmalał, a bakterie dostały wolną rękę. Nieleczony ropień pękł do komór mózgu."
   },
   {
    "id": "naswietl",
    "t": "Radioterapia jak w glejaku",
    "ok": -1,
    "wyj": "Pierścień to nie wyrok. Dyfuzja pokazała ropę, a ropy się nie naświetla."
   },
   {
    "id": "dom",
    "t": "Antybiotyk na ząb i do domu",
    "ok": -1,
    "wyj": "Ząb to tylko początek drogi. Bakterie są już w mózgu, a tam potrzeba szpitala, igły i tygodni leczenia."
   }
  ],
  "wymaga": [
   "mr",
   "dwi"
  ],
  "bed": {
   "twarz": {
    "typ": "osrodkowe",
    "strona": "L"
   },
   "dno": {
    "tarcza": "zastoinowa"
   },
   "lp": {
    "masa": true,
    "cisnienie": "podwyższone",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
   "rys": {
    "sp": {
     "seed": 29,
     "drz": 0.2
    },
    "zg": {
     "kolo": 0.4
    },
    "op": "Spirala równa. Zegar narysował byle jak, choć jest dokładny z natury. Nie poprawił."
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Przytomny, trochę spowolniały. Odpowiada celnie, tylko o pół taktu za późno."
   },
   "reka:dlonP": "Siła prawidłowa.",
   "reka:dlonL": {
    "t": "Lewa ręka słabsza, uniesiona powoli opada. Palce od wentyli nie nadążają.",
    "daje": "reka"
   },
   "mlotek:kolanoP": "Odruch kolanowy prawidłowy.",
   "mlotek:kolanoL": "Odruch kolanowy żywszy niż po prawej.",
   "steto:klatka": "Serce i płuca bez zmian. Płuca trębacza."
  },
  "bedmap": {
   "Nerw twarzowy": "czolo",
   "Dno oka": {
    "zastoinowa": "tarcza"
   }
  },
  "odprawa": [
   {
    "kto": "zielinski",
    "h": "porazenie_bella",
    "t": "Krzywe usta, przewianie, pogrzeb na wietrze. Porażenie Bella, wypisujemy.",
    "spr": "Poproś, żeby zmarszczył czoło.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "udar_tetniczy",
    "t": "Kącik ust i ręka po tej samej stronie. Udar, dopóki nie udowodnimy, że nie.",
    "spr": "Zapytaj kapelmistrzynię, kiedy to się zaczęło.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "glejak",
    "t": "Poranny ból głowy i zmiana charakteru. Coś rośnie w płacie czołowym.",
    "spr": "MR z kontrastem.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "choroba_zeba",
    "t": "A może to po prostu ząb? Spuchnięty policzek też krzywi usta.",
    "spr": "Ząb nie osłabia ręki. Sprawdź siłę.",
    "etap": 2
   },
   {
    "kto": "nowicka",
    "h": "przerzuty_mozgu",
    "t": "Po pięćdziesiątce pierścień w mózgu to często przerzut.",
    "spr": "TK klatki i brzucha albo dyfuzja.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "ropien_mozgu",
    "t": "Ząb, tabletki, które zbijają gorączkę, i pierścień. Tam nie ma guza, tam jest ropa.",
    "spr": "MR z dyfuzją. I pod żadnym pozorem punkcja.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "zapalenie"
   ],
   "pilne": [
    "natychmiast",
    "dzis"
   ],
   "wsk": {
    "gdzie": "Czoło pracuje, usta i ręka po lewej nie. Nerw jest niewinny. Szukajcie wyżej, po drugiej stronie.",
    "co": "Rośnie jak guz, ale pachnie goździkami. Kto przyniósł to do głowy i skąd?",
    "pilne": "Mózg ma twarde ściany. Ropa nie negocjuje. Dzisiaj, nie w poniedziałek."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "kieszen"
    ],
    "t": "W kantynie wykipiał gar. Kucharka wyłącza czujnik dymu i wraca do krojenia. Gar dymi dalej.",
    "m": "Dwa miesiące łyka tabletki przeciwbólowe, a one zbijają też gorączkę. Termometr pokazuje, że jest zdrowy. Od czego on je bierze? Zajrzyjcie mu do ust."
   },
   {
    "wym": [
     "mr"
    ],
    "t": "Zieliński wygrzebuje z szuflady dwa identyczne pudełka po ciastkach. W jednym są ciastka, w drugim nici.",
    "m": "Pierścień w mózgu to może być guz albo ropień. Na oko nikt tego nie rozróżni. Jest sekwencja rezonansu, na której ropa świeci. Poproście o nią."
   }
  ],
  "zrodla": [
   {
    "tytul": "Brain Abscess",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess",
    "dostep": "2026-12-26"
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
  "niesmiertelny": false,
  "nagly": {
   "n": "wgłobienie mózgu",
   "po": 3,
   "fx": "zrenica",
   "mon": {
    "hr": 48,
    "spo2": 93
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess",
   "t": "Zenon wymiotuje i osuwa się na poduszkę. Tętno zwalnia, prawa źrenica jest szersza od lewej. Iga przestaje stukać palcami w poręcz.",
   "op": [
    {
     "t": "Udrożnić drogi oddechowe, lek zmniejszający obrzęk mózgu i neurochirurg natychmiast",
     "ok": 1,
     "wyj": "Źrenica powoli się zwęża. Zyskaliśmy godziny, nie dni."
    },
    {
     "t": "Punkcja lędźwiowa, żeby obniżyć ciśnienie",
     "ok": -1,
     "wyj": "Upuszczenie płynu od dołu wciąga mózg w otwór czaszki."
    },
    {
     "t": "Tabletka przeciwbólowa i spokój",
     "ok": 0,
     "wyj": "Tabletki już raz przykryły objawy."
    },
    {
     "t": "Położyć płasko i czekać na wyniki krwi",
     "ok": -1,
     "wyj": "W tej pozycji ciśnienie w głowie rośnie, a krew i tak niewiele powie."
    }
   ],
   "dalej": "Zenon nie reaguje już na trąbkę z telefonu córki.",
   "dobrze": "Punkcji przy ropniu się nie robi. Ucisk zmniejsza się od góry.",
   "zle": "Ropień zepchnął mózg szybciej, niż zdążyliśmy pomóc."
  },
  "zwloka": {
   "od": 3,
   "t": "Zenon śpi coraz dłużej, a lewa ręka leży tam, gdzie się ją położy.",
   "smierc": "Ropień pękł do komór mózgu, zanim ktokolwiek zdecydował, co z nim zrobić."
  },
  "epilog": {
   "dobry": "Z igły wyszła ropa, a z posiewu bakteria, która zwykle mieszka w ustach. Po kilku tygodniach antybiotyków pierścień zniknął. Ząb został wyleczony. We wrześniu Zenon zagrał „Ciszę” jeszcze raz, dla tej samej rodziny.",
   "zly": "Zenon przeżył, ale kącik ust nie wrócił. Stroi teraz instrumenty młodszym. Słuch ma dalej najlepszy w powiecie.",
   "smierc": "Orkiestra gra na pogrzebie. W partii trąbki Celina zostawiła dwanaście taktów pauzy."
  },
  "sceny": {
   "dobry": {
    "img": "epi_rop",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Wrzesień. Rynek, niedziela."
     ],
     [
      "kapelmistrz",
      "Czysto, Zenek. Od pierwszego do ostatniego taktu."
     ],
     [
      "corka",
      "Był u dentysty. Trzymałam go za rękę i nic nie mówił."
     ],
     [
      "pacjent",
      "Dziś gram dla tamtego kolegi. Jeszcze raz. Wdowa przyszła."
     ],
     [
      "kruk",
      "A głowa?"
     ],
     [
      "pacjent",
      "Nie boli. Pierwszy raz od miesięcy budzę się i jest cicho."
     ],
     [
      "kruk",
      "Niech pan gra. Postoję."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pół roku później. Korytarz poradni."
     ],
     [
      "pacjent",
      "Mówią, że mogę klaskać. Do rytmu."
     ],
     [
      "corka",
      "Trąbkę trzyma w szafie. Co niedzielę ją poleruje."
     ],
     [
      "kruk",
      "Od pierwszej minuty wiedzieliśmy, że to mózg. I nie szukaliśmy dość szybko."
     ]
    ]
   },
   "smierc": {
    "img": "epi_rop_smierc",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Sala prób. Na krześle leży trąbka."
     ],
     [
      "kapelmistrz",
      "Do niego stroiłam wszystkich. Teraz nie wiem, do kogo."
     ],
     [
      "lis",
      "Dwa miesiące bał się powiedzieć o zębie."
     ],
     [
      "kruk",
      "A my widzieliśmy usta, rękę i goździki w kieszeni. Byliśmy za wolni."
     ]
    ]
   }
  },
  "operacja": {
   "n": "Aspiracja ropnia igłą",
   "sala": "rop_op",
   "kroki": [
    "Zenon podpisuje zgodę i prosi, żeby nie ruszać zęba, dopóki śpi. Iga obiecuje pilnować.",
    "Nawigacja nakłada rezonans na głowę. Punkt wejścia wypada wysoko na prawym czole. Małe cięcie i jeden otwór.",
    "Igła idzie po linii na ekranie. Opór torebki, potem nagły luz.",
    "Strzykawka powoli napełnia się gęstą, żółtą ropą. Na ekranie pierścień się zapada.",
    "Dwie probówki jadą do laboratorium. Antybiotyk już płynie.",
    "Igła wychodzi tą samą drogą, kilka zszywek i koniec. Wieczorem Zenon próbuje gwizdać."
   ]
  }
 },
 "chl": {
  "id": "chl",
  "tytul": "Sztuczka ze znikaniem",
  "sub": "iluzjonistka upuszcza karty, a jej guz mózgu zniknął bez śladu",
  "dz": "chloniak_oun",
  "poziom": 4,
  "pacjent": {
   "n": "Aurelia Srebrna",
   "wiek": 68,
   "img": "er_chl"
  },
  "intro": "Środa, 18:20. Aurelia Srebrna (68 lat), emerytowana iluzjonistka, upuściła karty na urodzinach wnuka sąsiadki. Dwa miesiące temu lekarz znalazł u niej guz mózgu, a po tygodniu leczenia guz zniknął. Wypisano ją jako cud. Od trzech tygodni myli kolejność sztuczek, a lewa ręka gubi asy.",
  "kruk": "Kruk ogląda wypis pod światło, jakby szukał znaku wodnego, i pyta, gdzie był gołąb, gdy znikał w jej numerze. Aurelia mruga: w rękawie, kochany. Kruk: „Guz zniknął w tydzień i wypisano panią jako cud. Pani wie lepiej niż ja, że nic nie znika. Jaki lek dostała w tym tygodniu?”",
  "dowody": {
   "karty": {
    "t": "Lewa ręka upuszcza karty",
    "src": "objaw",
    "obj": "objawy_ogniskowe",
    "start": true,
    "za": [
     "chloniak_oun",
     "glejak",
     "przerzuty_mozgu",
     "stwardnienie_rozsiane"
    ]
   },
   "zniklo": {
    "t": "Dwa miesiące temu guz mózgu, który po tygodniu leczenia zniknął",
    "src": "objaw",
    "start": true,
    "za": [
     "chloniak_oun",
     "stwardnienie_rozsiane"
    ]
   },
   "gubi": {
    "t": "Od trzech tygodni myli kolejność sztuczek, z dnia na dzień gorzej",
    "src": "rozmowa: asystent",
    "obj": "zmiana_osobowosci",
    "za": [
     "chloniak_oun",
     "glejak",
     "przerzuty_mozgu"
    ],
    "pr": [
     "otepienie_czolowo_skroniowe"
    ]
   },
   "mety": {
    "t": "W prawym oku od miesięcy pływają „duchy”: męty",
    "src": "rozmowa: pacjentka",
    "obj": "zaburzenia_widzenia",
    "za": [
     "chloniak_oun"
    ]
   },
   "steroid": {
    "t": "Guz zniknął po steroidzie. Steroid odstawiono, objawy wróciły",
    "src": "rozmowa: lekarz",
    "za": [
     "chloniak_oun",
     "stwardnienie_rozsiane"
    ],
    "pr": [
     "glejak"
    ]
   },
   "bezbio": {
    "t": "Biopsji nigdy nie zrobiono",
    "src": "rozmowa: lekarz",
    "za": [
     "chloniak_oun"
    ]
   },
   "reka": {
    "t": "Lewa ręka słabsza i wolniejsza",
    "src": "badanie przy łóżku",
    "obj": "objawy_ogniskowe",
    "za": [
     "chloniak_oun",
     "glejak",
     "przerzuty_mozgu"
    ]
   },
   "zegar": {
    "t": "Zegar niedokończony: gubi plan w połowie",
    "src": "badanie przy łóżku",
    "obj": "zaburzenia_wykonawcze",
    "za": [
     "chloniak_oun",
     "glejak",
     "otepienie_czolowo_skroniowe"
    ]
   },
   "asy": {
    "t": "Karty leżą zawsze pod lewą dłonią, prawa tasuje bezbłędnie",
    "src": "obserwacja",
    "za": [
     "chloniak_oun",
     "glejak"
    ],
    "pr": [
     "otepienie_czolowo_skroniowe"
    ]
   },
   "notes": {
    "t": "W notesie dziennik: tydzień tabletek dobry, potem pismo się rozpada",
    "src": "wizyta na strychu",
    "za": [
     "chloniak_oun",
     "stwardnienie_rozsiane"
    ]
   },
   "stare": {
    "t": "Stary rezonans: przed steroidem duża zmiana, tydzień po nim ledwie cień",
    "src": "obrazowanie",
    "za": [
     "chloniak_oun",
     "stwardnienie_rozsiane"
    ],
    "pr": [
     "glejak",
     "przerzuty_mozgu"
    ]
   },
   "mr": {
    "t": "Nowy MR: zmiana wróciła, świeci równo i przechodzi na drugą półkulę",
    "src": "obrazowanie",
    "za": [
     "chloniak_oun",
     "glejak"
    ],
    "pr": [
     "stwardnienie_rozsiane",
     "otepienie_czolowo_skroniowe",
     "toksoplazmoza_mozgu"
    ]
   },
   "oko": {
    "t": "Okulista: w ciele szklistym prawego oka pływają podejrzane komórki",
    "src": "konsultacja",
    "za": [
     "chloniak_oun"
    ],
    "pr": [
     "glejak"
    ]
   },
   "hiv": {
    "t": "Test HIV ujemny",
    "src": "badanie krwi",
    "pr": [
     "toksoplazmoza_mozgu"
    ]
   },
   "cialo": {
    "t": "PET-TK całego ciała: poza mózgiem czysto",
    "src": "obrazowanie",
    "za": [
     "chloniak_oun"
    ],
    "pr": [
     "przerzuty_mozgu"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Aurelia Srebrna",
    "rola": "pacjentka, 68 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Przepraszam, zbieram karty. Znowu mi wypadły. Prawą by się to nigdy nie zdarzyło.",
      "op": [
       {
        "t": "Co się dzieje z lewą ręką?",
        "do": "w0"
       },
       {
        "t": "A oczy? Dobrze pani widzi?",
        "do": "w1"
       },
       {
        "t": "Jak się pani czuła, kiedy guz zniknął?",
        "do": "w2"
       }
      ]
     },
     "w0": {
      "t": "Nie słucha. Ćwiczyłam ją pół wieku, po cztery godziny dziennie. A teraz patrzę na nią i czekam, co zrobi.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "w1": {
      "t": "Prawym widzę nitki. Szare, pływają, kiedy patrzę w niebo. Od zimy. Nikt nie pytał, a mnie nie wypadało narzekać, skoro byłam cudem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "mety"
     },
     "w2": {
      "t": "Dobrze. Przez tydzień byłam sobą. Potem odstawiłam tabletki i zaczęło się ściemniać. Powoli, żebym miała czas się bać.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "stare": {
      "t": "Czyli on tam cały czas był. Całe życie tak robiłam ludziom. Teraz ktoś zrobił to mnie."
     },
     "mr": {
      "t": "Wrócił. Większy. Proszę powiedzieć mi to samej, Feliksowi powiem ja."
     },
     "notes": {
      "t": "To prywatne. Zapisywałam numery, żeby ich nie zapomnieć. Pod koniec sama nie mogłam tego odczytać."
     }
    },
    "domysl": "Nie wiem. Mówię Feliksowi, że to trema. On udaje, że wierzy."
   },
   "asystent": {
    "n": "Feliks Motyl",
    "rola": "asystent sceniczny, 71 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Czterdzieści lat pracujemy razem. W sobotę wyszła przed dzieci, uniosła chustkę i stanęła. Nie wiedziała, co dalej. A ja nie umiałem jej podpowiedzieć.",
      "op": [
       {
        "t": "Od kiedy się to dzieje?",
        "do": "w0"
       },
       {
        "t": "A dwa miesiące temu, jak było?",
        "do": "w1"
       },
       {
        "t": "Zmieniła się wobec pana?",
        "do": "w2"
       }
      ]
     },
     "w0": {
      "t": "Trzy tygodnie. Najpierw jedna pomyłka na wieczór. Teraz łatwiej policzyć, co się uda. Każdego dnia trochę gorzej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "gubi"
     },
     "w1": {
      "t": "Tak samo. Dali jej tabletki i po tygodniu tasowała jak dawniej. Stałem za kulisami i płakałem. Myślałem, że mi ją oddali.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "w2": {
      "t": "Nie. Dalej mnie poprawia przy każdej okazji. Oby jak najdłużej.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "asy": {
      "t": "Zauważyłem. Zacząłem jej podawać karty z prawej. Nie podziękowała, więc wiem, że zrozumiała."
     },
     "steroid": {
      "t": "Czyli to nie leczyło. Tylko go schowało, a myśmy się cieszyli."
     }
    },
    "domysl": "Nie wiem, panie doktorze. Ja mam ją tylko łapać, jak się przewróci. To umiem."
   },
   "lekarz": {
    "n": "Adrian Kosiński",
    "rola": "lekarz ze szpitala powiatowego, telefon, 44 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Pani Srebrna? Oczywiście, że pamiętam. Guz zniknął w tydzień. Jak ona się czuje?",
      "op": [
       {
        "t": "Co pan jej podał?",
        "do": "w0"
       },
       {
        "t": "A biopsja?",
        "do": "w1"
       }
      ]
     },
     "w0": {
      "t": "Steroid, na obrzęk. Po tygodniu zmiany prawie nie było, więc odstawiłem. Cieszyliśmy się wszyscy, cały oddział.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "steroid"
     },
     "w1": {
      "t": "Nie robiliśmy. Nie było już czego nakłuwać. A dlaczego pan pyta?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "bezbio"
     }
    },
    "przedstaw": {
     "mr": {
      "t": "Wróciła? W tym samym miejscu? (cisza) Ja to na konferencji pokazywałem. Jako sukces."
     },
     "oko": {
      "t": "Mówiła o nitkach. Napisałem, że zaćma. Nie zajrzałem."
     }
    },
    "domysl": "Uznałem, że to zapalenie, skoro steroid pomógł. Teraz już nie jestem pewien."
   }
  },
  "zblizenie": {
   "n": "Karty na kocu",
   "img": "close_karty",
   "w": [
    128,
    74,
    20
   ],
   "t0": "Aurelia tasuje dla Kruka. Dla publiczności to rozrzucona talia. Kruk nie patrzy na asa, tylko na to, skąd spadają karty.",
   "t": "Wszystkie opadły spod lewej dłoni. Prawa trzyma wachlarz bez drgnięcia. „Pamięć nie gubi kart jedną ręką”, mówi Kruk. „Kto napisze »otępienie«, ten zje kartkę.”",
   "daje": "asy"
  },
  "wizyta": {
   "n": "Strych Aurelii",
   "img": "scene_chl",
   "hit": "scene_chl",
   "h": 2,
   "t": "Feliks otwiera drzwi z ukłonem, z przyzwyczajenia. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "szafa": {
     "n": "szafa do znikania",
     "t": "Lustro ustawione pod kątem. Osoba stoi w środku, a widownia widzi pustą szafę. Nic nie znika. Tylko nie widać."
    },
    "koperta": {
     "n": "koperta z kliszą",
     "t": "Opis starego rezonansu: „zmiana ustąpiła całkowicie”. Trzy wykrzykniki, odręcznie. Samych zdjęć trzeba zażądać ze szpitala powiatowego."
    },
    "notes": {
     "n": "notes i okulary",
     "t": "Dziennik sztuczek. W tygodniu z tabletkami pismo równe jak druk. Potem litery rosną, linie opadają, ostatni wpis urywa się w pół słowa.",
     "daje": "notes"
    },
    "tabletki": {
     "n": "buteleczka tabletek",
     "t": "Steroid z poprzedniego szpitala. Pusta od pięciu tygodni. Skończyły się tabletki i skończył się cud."
    },
    "stol": {
     "n": "stolik z kartami",
     "t": "Próba z wczoraj. Po prawej karty w wachlarzu, po lewej na podłodze."
    },
    "golab": {
     "n": "gołąb",
     "t": "Nazywa się Sułtan. Jest tu codziennie, tylko nikt nie wie, że drzwiczki nie mają zamka."
    },
    "chusty": {
     "n": "chusty",
     "t": "Związane w złej kolejności. Feliks poprawia je po kryjomu."
    },
    "okno": {
     "n": "okno",
     "t": "Tu siada i patrzy w niebo. Na jasnym tle męty widać najlepiej."
    },
    "plakat": {
     "n": "stary plakat",
     "t": "Wyblakł zupełnie. Feliks mówi, że kiedyś było na nim: „Wielka Aurelia. Nic nie ginie”."
    },
    "roslina": {
     "n": "zwiędła roślina",
     "t": "Podlewała ją codziennie. Do zeszłego miesiąca."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Czwartek. Aurelia zapomniała, która karta była pacjenta z sąsiedniego łóżka. Przeprosiła i oddała mu całą talię.",
    "daje": [
     "karty"
    ]
   }
  },
  "zlecenia": {
   "stare": {
    "n": "Sprowadzić zdjęcia ze szpitala powiatowego",
    "h": 1,
    "t": "Dwa rezonanse w odstępie tygodnia. Na pierwszym duża zmiana przy komorze. Na drugim, po steroidzie, ledwie cień. Cień, nie nic.",
    "daje": "stare",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_znikl",
     "w": [
      54,
      46,
      10
     ]
    }
   },
   "mr": {
    "n": "Nowy MR głowy z kontrastem",
    "h": 2,
    "t": "Zmiana wróciła w to samo miejsce. Świeci równo, bez dziury w środku, i przechodzi przez spoidło na drugą stronę.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_chloniak",
     "w": [
      55,
      45,
      16
     ]
    }
   },
   "oko": {
    "n": "Okulista: lampa szczelinowa i ciało szkliste",
    "h": 1,
    "t": "W ciele szklistym prawego oka pływają skupiska komórek. „Duchy” pani Aurelii są prawdziwe. Oko i mózg bywają wtedy zajęte tą samą chorobą.",
    "daje": "oko"
   },
   "hiv": {
    "n": "Test HIV",
    "h": 1,
    "t": "Ujemny.",
    "daje": "hiv"
   },
   "cialo": {
    "n": "PET-TK całego ciała",
    "h": 2,
    "t": "Poza mózgiem czysto. Nie ma skąd być przerzutu.",
    "daje": "cialo"
   },
   "eeg": {
    "n": "EEG",
    "h": 1,
    "t": "Fale wolne po prawej z przodu. Coś tam przeszkadza, ale zapis nie powie, co.",
    "obraz": {
     "typ": "eeg",
     "k": "wolne"
    }
   },
   "sterydy": {
    "n": "Steroid od razu, bo ostatnio pomógł",
    "h": 1,
    "t": "Steroid wstrzymany.",
    "ryz": {
     "id": "steroid_przed_biopsja",
     "fx": "",
     "t": "Po dobie Aurelia tasuje jak dawniej, a na kontrolnym obrazie zmiana blednie. Igła nie ma w co trafić. Trzeba odstawić lek i czekać, aż guz wróci, a on wraca mocniejszy."
    }
   },
   "otep": {
    "n": "Testy pamięci i skierowanie do poradni otępień",
    "h": 2,
    "t": "Termin za cztery miesiące. Pani Aurelia zapisuje go lewą ręką. Nieczytelnie.",
    "szkoda": 1
   }
  },
  "leczenie": [
   {
    "id": "biopsja",
    "t": "Biopsja igłowa zmiany, bez steroidu przed zabiegiem",
    "ok": 1,
    "op": 1,
    "wyj": "Tylko tkanka powie, co to jest. Steroid mógłby zatrzeć wynik, więc czeka."
   },
   {
    "id": "mtx",
    "t": "Po wyniku: chemioterapia oparta na metotreksacie",
    "ok": 1,
    "wyj": "To podstawa leczenia chłoniaka mózgu. Prowadzi je hematolog w szpitalu."
   },
   {
    "id": "potem",
    "t": "Steroid dopiero po pobraniu wycinków",
    "ok": 1,
    "pom": true,
    "wyj": "Zmniejszy obrzęk i objawy, a wyniku już nie zepsuje.",
    "brak": {
     "img": "er_chl",
     "d": [
      [
       "tekst",
       "Dzień po biopsji."
      ],
      [
       "asystent",
       "Głowa ją boli i ręka znowu słabsza. Można jej jakoś ulżyć?"
      ],
      [
       "lis",
       "Steroidu nie ma w zleceniach. Tak się go baliśmy przed biopsją, że zapomnieliśmy włączyć go potem."
      ],
      [
       "kruk",
       "Przed biopsją szkodził, bo zacierał wynik. Wycinki już mamy, więc teraz pomaga. Włączyć."
      ]
     ]
    }
   },
   {
    "id": "zasieg",
    "t": "Sprawdzić zasięg: oczy, płyn mózgowo-rdzeniowy i resztę ciała",
    "ok": 1,
    "pom": true,
    "wyj": "Chłoniak lubi oko i płyn. Od zasięgu zależy plan leczenia.",
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Trzeci tydzień chemioterapii."
      ],
      [
       "pacjentka",
       "Karty wracają. Nitki w oku zostały."
      ],
      [
       "nowicka",
       "Oka nikt nie zbadał przed leczeniem. Hematolog pyta dlaczego."
      ],
      [
       "kruk",
       "Bo zajęliśmy się głową i o oku zapomnieliśmy. A ten chłoniak lubi siedzieć w obu. Okulista dzisiaj, plan leczenia do poprawki."
      ]
     ]
    }
   },
   {
    "id": "znowu",
    "t": "Powtórzyć steroid i wypisać, gdy zmiana zniknie",
    "ok": -1,
    "wyj": "Zniknie. I wróci. To już raz widzieliśmy.",
    "smierc": "Guz zniknął po raz drugi i po raz drugi wszyscy odetchnęli. Trzeciego występu Aurelia nie doczekała."
   },
   {
    "id": "wyciac",
    "t": "Otworzyć czaszkę i wyciąć zmianę w całości",
    "ok": -1,
    "wyj": "Chłoniak jest rozsiany po mózgu, a wycięcie nie poprawia wyników. Leży głęboko, więc szkody byłyby pewne."
   },
   {
    "id": "czekaj",
    "t": "Kontrola za pół roku, skoro już raz zniknął",
    "ok": -1,
    "wyj": "W trzy tygodnie zabrał lewą rękę i kolejność sztuczek. Pół roku to za długo."
   }
  ],
  "wymaga": [
   "mr",
   "steroid"
  ],
  "bed": {
   "lp": {
    "masa": true,
    "cisnienie": "podwyższone",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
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
    "op": "Spirala chwiejna. Zegar niedokończony: w połowie zapomniała, co rysuje, i dorysowała królika."
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Przytomna, urocza, gubi wątek. Datę zna, porządku dnia już nie."
   },
   "reka:dlonP": "Siła i zręczność prawidłowe. Moneta znika między palcami.",
   "reka:dlonL": {
    "t": "Lewa ręka słabsza i niezgrabna. Moneta wypada.",
    "daje": "reka"
   },
   "mlotek:kolanoP": "Odruch kolanowy prawidłowy.",
   "mlotek:kolanoL": "Odruch kolanowy żywszy niż po prawej.",
   "steto:klatka": "Serce i płuca bez zmian."
  },
  "bedmap": {
   "Spirala i zegar": "zegar"
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "stwardnienie_rozsiane",
    "t": "Zmiana w mózgu, która znika po steroidzie. Ognisko demielinizacji potrafi udawać guz.",
    "spr": "Nowy MR. W tym wieku pierwszy rzut to rzadkość.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "otepienie_czolowo_skroniowe",
    "t": "Sześćdziesiąt osiem lat, myli kolejność, traci plan. Otępienie.",
    "spr": "Otępienie nie przychodzi w trzy tygodnie i nie wybiera jednej ręki.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "glejak",
    "t": "Guz był i wrócił. Glejak lubi przechodzić na drugą półkulę.",
    "spr": "Glejak nie znika po steroidzie. Sprowadź stare zdjęcia.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "toksoplazmoza_mozgu",
    "t": "Zmiana, która się pojawia i znika, to może zakażenie przy słabej odporności.",
    "spr": "Test HIV.",
    "etap": 2
   },
   {
    "kto": "nowicka",
    "h": "przerzuty_mozgu",
    "t": "W tym wieku najczęstszy guz mózgu to przerzut.",
    "spr": "PET-TK całego ciała.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "chloniak_oun",
    "t": "Znika po steroidzie, wraca, a w oku pływają komórki. Chłoniak. Nie wyleczony, tylko schowany.",
    "spr": "Biopsja, zanim ktokolwiek poda steroid.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg",
    "komory"
   ],
   "co": [
    "guz"
   ],
   "pilne": [
    "dzis"
   ],
   "wsk": {
    "gdzie": "Plan się rozsypuje i lewa ręka gubi karty. Prawa półkula, głęboko, z przodu, tuż przy komorze.",
    "co": "Zapalenie po steroidzie zwykle się uspokaja. To się schowało i wróciło głodne. Co tak robi?",
    "pilne": "Trzy tygodnie i już nie zna kolejności. Nie w nocy na sygnale, ale też nie za miesiąc."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "zniklo"
    ],
    "t": "Zieliński chowa pączka przed Nowicką do szuflady. „Zniknął”, mówi. Z szuflady sypie się cukier puder.",
    "m": "Po steroidzie zniknął, po odstawieniu wrócił. Większość guzów tak nie robi. Jeden robi prawie zawsze."
   },
   {
    "wym": [
     "steroid"
    ],
    "t": "Sprzątaczka myje szybę w pracowni. Lis jęczy: na szybie był odcisk palca, którego szukała cały dzień.",
    "m": "Jeszcze jedna dawka steroidu i biopsja nic nie pokaże. Najpierw igła, potem steroid. Zadzwońcie do tamtego doktora, zanim znowu komuś tak pomoże."
   }
  ],
  "zrodla": [
   {
    "tytul": "Primary Brain Lymphomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/primary-brain-lymphomas",
    "dostep": "2026-12-26"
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
   }
  ],
  "niesmiertelny": false,
  "nagly": {
   "n": "napad drgawkowy",
   "po": 4,
   "fx": "drgawki",
   "mon": {
    "hr": 126,
    "spo2": 90
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
   "t": "Lewa dłoń Aurelii zaczyna drgać, jakby sama tasowała. Potem sztywnieje całe ciało. Feliks myśli przez sekundę, że to numer.",
   "op": [
    {
     "t": "Ułożyć na boku, chronić głowę, tlen i lek przerywający napad, gdy nie mija",
     "ok": 1,
     "wyj": "Drgawki ustają. Aurelia otwiera oczy: „Czy były brawa?”"
    },
    {
     "t": "Od razu steroid, bo to na pewno obrzęk",
     "ok": -1,
     "wyj": "Napadu nie przerwie, a jutrzejszej biopsji może odebrać sens."
    },
    {
     "t": "Włożyć coś między zęby i przytrzymać ręce",
     "ok": -1,
     "wyj": "Tak łamie się zęby i kości. Chorego się chroni, nie unieruchamia."
    },
    {
     "t": "Poczekać, sztuczka zaraz się skończy",
     "ok": 0,
     "wyj": "Czas biegnie, a oddech jest coraz płytszy."
    }
   ],
   "dalej": "Napad nie ustaje. Feliks już wie, że to nie numer.",
   "dobrze": "Guz drażni korę mózgu. Napad się leczy, a przed biopsją dalej bez steroidu.",
   "zle": "Napad trwał za długo."
  },
  "zwloka": {
   "od": 4,
   "t": "Aurelia nie umie dziś zapiąć guzika lewą ręką. Udaje, że to część numeru.",
   "smierc": "Guz rósł każdego dnia, a decyzja nie zapadała. Obrzęk zamknął scenę."
  },
  "epilog": {
   "dobry": "Cztery okruszki wystarczyły: chłoniak. Po cyklach chemioterapii zmiana zniknęła jeszcze raz, tym razem pod kontrolą. Aurelia wie, że może wrócić, i przychodzi na każde badanie. Doktor Kosiński zmienił tytuł wykładu na „Guz, który się schował”.",
   "zly": "Rozpoznanie przyszło późno. Leczenie zatrzymało chorobę, ale lewa ręka już nie tasuje. Feliks nauczył się trzymać za nią połowę talii.",
   "smierc": "Na strychu Feliks otworzył klatkę. Gołąb wyleciał, zrobił koło nad dachem i wrócił na swoje miejsce."
  },
  "sceny": {
   "dobry": {
    "img": "epi_chl",
    "fx": "lampa",
    "d": [
     [
      "tekst",
      "Grudzień. Świetlica szpitalna, występ dla oddziału."
     ],
     [
      "asystent",
      "Szanowni państwo, Aurelia Srebrna. Lewą ręką, Aurelio."
     ],
     [
      "pacjentka",
      "Proszę wybrać kartę, docencie. Dowolną."
     ],
     [
      "kruk",
      "Dama kier. Trzyma ją pani w lewej."
     ],
     [
      "pacjentka",
      "Trzymam."
     ],
     [
      "lekarz",
      "Przyjechałem przeprosić. Pokazywałem panią na konferencji jako swój sukces."
     ],
     [
      "kruk",
      "To niech pan ją pokaże jeszcze raz. Od początku do końca."
     ]
    ]
   },
   "zly": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Wiosna. Sala z oknem na park."
     ],
     [
      "asystent",
      "Ja trzymam karty, a ona mówi, co z nimi robić. Nowy numer. Na cztery ręce, z czego trzy sprawne."
     ],
     [
      "pacjentka",
      "Najgorsze nie jest to, że nie umiem. Najgorsze, że pamiętam, jak umiałam."
     ],
     [
      "kruk",
      "Wszystko było w wypisie, w pierwszym zdaniu: po steroidzie zniknął. Przeczytaliśmy i nie zapytaliśmy dlaczego."
     ]
    ]
   },
   "smierc": {
    "img": "epi_puste",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Puste łóżko. Na poduszce jedna karta, zakryta."
     ],
     [
      "lis",
      "Nie odwrócę jej."
     ],
     [
      "asystent",
      "To dama kier. Zawsze była dama kier."
     ],
     [
      "kruk",
      "Ten guz raz już zniknął. Wiedzieliśmy, że wróci. I nie zdążyliśmy."
     ]
    ]
   }
  },
  "operacja": {
   "n": "Biopsja igłowa mózgu",
   "sala": "chl_op",
   "kroki": [
    "Aurelia podpisuje zgodę prawą ręką. „Mała dziurka i coś wyjmujecie? Skromny numer, ale szanuję.”",
    "Steroidu nie dostała. Kruk sprawdza kartę zleceń trzy razy, na oczach wszystkich.",
    "Nawigacja wyznacza drogę do zmiany przy komorze. Małe cięcie, jeden otwór.",
    "Igła dochodzi do celu. Cztery wycinki, każdy z innej strony, cieńsze niż ziarnko ryżu.",
    "Patolog dzwoni na salę: materiału wystarczy, komórki podejrzane. Pełny wynik później.",
    "Igła na zewnątrz, kilka zszywek. Aurelia budzi się i pyta, z którego rękawa to wyjęli."
   ]
  }
 },
 "chi": {
  "id": "chi",
  "tytul": "Gorąca chochla",
  "sub": "kucharka parzy ręce i dowiaduje się o tym od gości",
  "dz": "chiari",
  "poziom": 3,
  "pacjent": {
   "n": "Bogna Rondel",
   "wiek": 38,
   "img": "er_chi"
  },
  "intro": "Wtorek, po porze obiadowej. Bogna Rondel (38 lat), szefowa kuchni w barze mlecznym „Pod Chochlą”. Trzecie oparzenie w tym miesiącu i znów nic nie poczuła. Do tego talerze lecą jej z rąk, a przy śmiechu boli ją tył głowy. Inspektor napisał: „rażąca nieostrożność”.",
  "kruk": "Kruk kładzie na dłoni pani Bogny dwie łyżeczki. Jedna przyjechała z lodówki, druga prosto z herbaty. Pani Bogna mówi, że obie są ładne. Kruk: „Jedna łyżeczka z lodówki, druga prosto z wrzątku. A pani mówi, że są takie same. Inspektor zapisał: nieostrożność. Pani po prostu nie czuje, że parzy.”",
  "dowody": {
   "oparz": {
    "t": "Parzy dłonie i nie czuje bólu",
    "src": "objaw",
    "obj": "bezbolesne_oparzenia",
    "start": true,
    "za": [
     "chiari",
     "neuropatia_obwodowa"
    ]
   },
   "potylica": {
    "t": "Tył głowy boli przy śmiechu, kaszlu i dźwiganiu garów",
    "src": "objaw",
    "obj": "bol_potylicy",
    "start": true,
    "za": [
     "chiari"
    ]
   },
   "talerze": {
    "t": "Od wiosny wypadają jej talerze z rąk",
    "src": "objaw",
    "obj": "niezgrabne_dlonie",
    "start": true,
    "za": [
     "chiari",
     "mielopatia_szyjna",
     "ciesn_nadgarstka"
    ]
   },
   "lata": {
    "t": "Pierwsze oparzenie bez bólu miała już trzy lata temu",
    "src": "rozmowa: pacjentka",
    "za": [
     "chiari"
    ],
    "pr": [
     "stwardnienie_rozsiane"
    ]
   },
   "krztusi": {
    "t": "Krztusi się własną zupą",
    "src": "rozmowa: kasjerka",
    "obj": "dysfagia",
    "za": [
     "chiari"
    ],
    "pr": [
     "ciesn_nadgarstka",
     "neuropatia_obwodowa"
    ]
   },
   "zimno": {
    "t": "Mróz na barkach też jej nie obchodzi: zimą wychodzi po dostawę w podkoszulku",
    "src": "rozmowa: kasjerka",
    "za": [
     "chiari"
    ],
    "pr": [
     "ciesn_nadgarstka"
    ]
   },
   "kubek": {
    "t": "Obejmuje kubek z wrzątkiem, jakby był letni",
    "src": "obserwacja Kruka",
    "za": [
     "chiari",
     "neuropatia_obwodowa"
    ],
    "pr": [
     "napieciowy_bol_glowy"
    ]
   },
   "apteczka": {
    "t": "W apteczce co tydzień nowe opakowanie plastrów na oparzenia",
    "src": "wizyta: bar",
    "za": [
     "chiari",
     "neuropatia_obwodowa"
    ]
   },
   "protokol": {
    "t": "Dwanaście oparzeń w protokołach, wszystkie na dłoniach i przedramionach, ani jednego krzyku",
    "src": "rozmowa: inspektor",
    "za": [
     "chiari"
    ]
   },
   "czucie": {
    "t": "„Peleryna”: barki i ręce nie czują ukłucia ani zimna, a dotyk czują",
    "src": "badanie przy łóżku",
    "obj": "rozszczepienie_czucia",
    "za": [
     "chiari"
    ],
    "pr": [
     "ciesn_nadgarstka",
     "neuropatia_obwodowa",
     "napieciowy_bol_glowy"
    ]
   },
   "odruchy": {
    "t": "Odruchy w rękach zniesione, w nogach żywe",
    "src": "badanie przy łóżku",
    "za": [
     "chiari",
     "mielopatia_szyjna"
    ],
    "pr": [
     "neuropatia_obwodowa",
     "ciesn_nadgarstka",
     "napieciowy_bol_glowy"
    ]
   },
   "oczoplas": {
    "t": "Oczy drżą przy patrzeniu w górę i w dół",
    "src": "badanie przy łóżku",
    "obj": "oczoplas",
    "za": [
     "chiari",
     "stwardnienie_rozsiane"
    ],
    "pr": [
     "ciesn_nadgarstka",
     "mielopatia_szyjna"
    ]
   },
   "mr": {
    "t": "MR szyi: migdałki móżdżku w kanale kręgowym, a w rdzeniu długa jama z płynem",
    "src": "obrazowanie",
    "za": [
     "chiari"
    ],
    "pr": [
     "mielopatia_szyjna",
     "stwardnienie_rozsiane"
    ]
   },
   "bezguza": {
    "t": "MR całego rdzenia z kontrastem: jama jest, guza nie ma",
    "src": "obrazowanie",
    "za": [
     "chiari"
    ],
    "pr": [
     "stwardnienie_rozsiane"
    ]
   },
   "emg": {
    "t": "Przewodzenie w nerwach nadgarstka prawidłowe",
    "src": "badanie elektrofizjologiczne",
    "pr": [
     "ciesn_nadgarstka",
     "neuropatia_obwodowa"
    ]
   },
   "cukier": {
    "t": "Cukier i witamina B12 prawidłowe",
    "src": "badanie krwi",
    "pr": [
     "neuropatia_obwodowa"
    ]
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Bogna Rondel",
    "rola": "pacjentka, 38 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Mogę to mieć szybko opatrzone? Na jutro mam sto dwadzieścia pierogów do ulepienia, a dziewczyny same nie dadzą rady.",
      "op": [
       {
        "t": "Jak się pani oparzyła?",
        "do": "oparz"
       },
       {
        "t": "A głowa? Kiedy boli?",
        "do": "glowa"
       },
       {
        "t": "Co się dzieje z rękami?",
        "do": "rece"
       }
      ]
     },
     "oparz": {
      "t": "Zdjęłam garnek z ognia. Gołymi rękami. Gienia krzyknęła, że coś się przypala. Spojrzałam w dół i to była moja skóra.",
      "op": [
       {
        "t": "Kiedy zdarzyło się to pierwszy raz?",
        "do": "pierwsze"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "pierwsze": {
      "t": "Ze trzy lata temu. Dotknęłam blachy i nic. Pomyślałam, że mam już ręce jak mama, stwardniałe. Byłam z tego nawet trochę dumna.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "lata"
     },
     "glowa": {
      "t": "Jak się zaśmieję albo kichnę. Od karku, jakby mnie ktoś uderzył. Chwilę trzyma i puszcza. Nauczyłam się nie śmiać.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "rece": {
      "t": "Słabną. I chudną, niech pan zobaczy, tu, między palcami. Nóż mi się obraca w dłoni. Trzymam nóż od piętnastego roku życia.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "mr": {
      "t": "To czarne w środku to jest puste? I to się robi coraz większe?"
     },
     "czucie": {
      "t": "Czyli to nie przez moją nieuwagę. Dwanaście razy podpisałam, że to moja wina."
     },
     "kubek": {
      "t": "Gorący? (patrzy na kubek i odstawia go powoli) Myślałam, że wystygł."
     }
    },
    "domysl": "Nie wiem. Myślałam, że się po prostu zużyłam. Człowiek się zużywa w kuchni."
   },
   "kasjerka": {
    "n": "Gienia Balbina",
    "rola": "kasjerka z baru, 61 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Pracuję z nią dwadzieścia lat. Ona nie jest roztargniona. Ona pilnuje wszystkich, żeby się nie poparzyli. Tylko siebie nie.",
      "op": [
       {
        "t": "Zauważyła pani coś, kiedy ona je?",
        "do": "je"
       },
       {
        "t": "A poza kuchnią coś panią zdziwiło?",
        "do": "zima"
       },
       {
        "t": "Podobno przestała się śmiać.",
        "do": "smiech"
       }
      ]
     },
     "je": {
      "t": "Krztusi się. Zupą, wodą. Odwraca się wtedy tyłem, żebyśmy nie widziały.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "krztusi"
     },
     "zima": {
      "t": "W styczniu, na mrozie, stała przy dostawie w podkoszulku. Ramiona miała sine. Zarzuciłam jej kurtkę, a ona zapytała, po co.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zimno"
     },
     "smiech": {
      "t": "Kiedyś ją było słychać na ulicy. Teraz jak ktoś żartuje, to ona łapie się za kark i wychodzi na zaplecze.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "oparz": {
      "t": "Trzecie w tym miesiącu. Zakładam jej opatrunek, a ona patrzy w okno. Jakby to nie była jej ręka."
     },
     "mr": {
      "t": "W rdzeniu? Panie doktorze, ona te gary dźwiga sama. Trzydzieści litrów. Trzeba jej zabronić?"
     },
     "protokol": {
      "t": "Dwanaście. Wszystkie policzył. A tego, że ani razu nie krzyknęła, to nie zauważył. Ja też nie zauważyłam."
     }
    },
    "domysl": "Nie wiem. Wiem tylko, że ona się boi, bo zaczęła nas uczyć swoich przepisów."
   },
   "inspektor": {
    "n": "Gustaw Pacuła",
    "rola": "inspektor BHP, 55 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Pacuła, inspekcja pracy. Dwanaście zdarzeń, dwanaście pouczeń. Proszę zrozumieć, ja mam obowiązek to zatrzymać, zanim komuś stanie się krzywda.",
      "op": [
       {
        "t": "Co pan zapisał w protokołach?",
        "do": "co"
       },
       {
        "t": "Co jej za to grozi?",
        "do": "kara"
       }
      ]
     },
     "co": {
      "t": "Pracownica chwyta naczynia bez rękawic. Pouczona. Tydzień później to samo. Nie mogłem zrozumieć, czemu dorosła kobieta tego nie zapamięta.",
      "op": [
       {
        "t": "Czy choć raz krzyknęła z bólu?",
        "do": "krzyk"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "krzyk": {
      "t": "(wertuje) Dalsza praca. Dalsza praca. Dwunaste też. (zdejmuje okulary) Ani razu. We wszystkich dwunastu pisałem, że wróciła do pracy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "protokol"
     },
     "kara": {
      "t": "Zakaz pracy w kuchni. Wniosek mam już wypełniony. Został mi podpis.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "czucie": {
      "t": "Nie czuje. To skąd miała wiedzieć, kiedy założyć rękawice? Dwanaście razy pisałem i ani razu nie zapytałem.",
      "daje": "protokol"
     },
     "apteczka": {
      "t": "Co tydzień nowe opakowanie. Podpisywałem te zamówienia. Zwróciłem uwagę na koszt."
     }
    },
    "domysl": "Tego nie mam w dokumentach. Mogę zapytać ją?"
   }
  },
  "zblizenie": {
   "n": "Dłonie i kubek",
   "img": "close_chi",
   "w": [
    103,
    48,
    20
   ],
   "t0": "Pani Bogna dostała herbatę i czeka. Wszyscy patrzą na plastry. Kruk patrzy na coś innego.",
   "t": "Para bucha z kubka, a dłoń leży na nim spokojnie, jakby był letni. „Plaster mówi, co się stało”, mruczy Kruk. „Kubek mówi, dlaczego.”",
   "daje": "kubek"
  },
  "wizyta": {
   "n": "Bar mleczny „Pod Chochlą”",
   "img": "scene_chi",
   "hit": "scene_chi",
   "h": 2,
   "t": "Kuchnia po obiedzie. Pachnie koperkiem i zmywaniem. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "okienko": {
     "n": "okienko na salę",
     "t": "Goście jedzą i zerkają. Nikt nie pyta, co z kucharką. Trzech pyta, co z kompotem."
    },
    "polka": {
     "n": "półka z przyprawami",
     "t": "Pieprz, ziele angielskie, liść laurowy. Pieprzu ubywa zwyczajnie. To nie od pieprzu się krztusi."
    },
    "garnek": {
     "n": "garnek na kuchence",
     "t": "Uchwyty rozgrzane tak, że Zieliński sprawdza je palcem. Raz. Pani Bogna podnosiła je codziennie, gołymi rękami.",
     "daje": "protokol"
    },
    "rekawice": {
     "n": "rękawice kuchenne",
     "t": "Nowe, z metką. Kto nie czuje gorąca, ten nie wie, kiedy je założyć."
    },
    "deska": {
     "n": "deska z marchewką",
     "t": "Plasterki na początku równe jak monety. Im dalej, tym grubsze i ukośne. Dłoń męczy się i słabnie."
    },
    "apteczka": {
     "n": "apteczka",
     "t": "Plastry na oparzenia, siedem pustych pudełek. Środków przeciwbólowych nikt nawet nie otworzył.",
     "daje": "apteczka"
    },
    "zlew": {
     "n": "zlew",
     "t": "Woda paruje. Gienia mówi, że po Bognie zawsze musi dolewać zimnej, bo nikt inny ręki nie włoży."
    },
    "talerz": {
     "n": "rozbity talerz",
     "t": "Dzisiejszy. W kącie stoi karton z poprzednimi, od wiosny uzbierało się na małe wesele."
    },
    "stolek": {
     "n": "stołek z gazetą",
     "t": "Artykuł o barze: „Szefowa z żelaza”. Zdjęcie sprzed roku. Ręce ma na nim o połowę grubsze."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Środa. Ktoś na sali opowiedział dowcip o teściowej. Pani Bogna zaśmiała się, zbladła i przez minutę trzymała głowę obiema rękami. Potem poprosiła, żeby więcej nie żartować."
   }
  },
  "zlecenia": {
   "mr": {
    "n": "MR szyi i podstawy czaszki",
    "h": 2,
    "t": "Dolne części móżdżku, migdałki, wchodzą jak korek w otwór wielki. Płyn nie ma którędy przepływać. Pod spodem, w samym środku rdzenia, ciągnie się długa ciemna jama.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_chiari",
     "w": [
      84,
      45,
      12
     ]
    }
   },
   "mrc": {
    "n": "MR całego rdzenia i głowy z kontrastem",
    "h": 2,
    "t": "Jama kończy się w odcinku piersiowym. Nic się w niej nie wzmacnia, guza nie ma. Komory mózgu zwykłej wielkości.",
    "daje": "bezguza"
   },
   "emg": {
    "n": "EMG i przewodnictwo nerwów dłoni",
    "h": 2,
    "t": "Nerwy w nadgarstkach przewodzą prawidłowo. Dłonie słabną, ale powód leży wyżej.",
    "daje": "emg",
    "obraz": {
     "typ": "emg",
     "k": "norma"
    }
   },
   "cukier": {
    "n": "Cukier i witamina B12",
    "h": 1,
    "t": "W normie. Nerwy w dłoniach nie mają się na co skarżyć.",
    "daje": "cukier"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Płyn pobrany.",
    "szkoda": 1,
    "ryz": {
     "id": "punkcja_chiari",
     "fx": "oddech",
     "t": "Igła w lędźwiach, płyn spływa kroplami. Na dole ciśnienie spada, u góry zostaje, a korek w otworze wielkim wciska się głębiej. Pani Bogna mówi, że boli ją kark. Potem przestaje mówić i oddycha coraz rzadziej."
    }
   }
  },
  "leczenie": [
   {
    "id": "oper",
    "t": "Odbarczenie: zdjąć kość przy otworze wielkim i łuk pierwszego kręgu, poszerzyć oponę",
    "ok": 1,
    "op": 1,
    "wyj": "Są objawy i jest jama w rdzeniu. Trzeba zrobić miejsce, żeby płyn znów płynął. To jedyne leczenie, które działa na przyczynę."
   },
   {
    "id": "rece",
    "t": "Ochrona rąk: termometr w kuchni, rękawice zawsze, rehabilitacja dłoni",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Trzy tygodnie po operacji. Korytarz przychodni."
      ],
      [
       "kasjerka",
       "Głowa nie boli, śmieje się na całą salę. A wczoraj oparła łokieć o blachę i gadała o rabarbarze!"
      ],
      [
       "kruk",
       "Operacja nie przywraca czucia i trzeba było jej to powiedzieć. Dalej nie poczuje, że parzy."
      ],
      [
       "nowicka",
       "Termometr, rękawice, lista. Zaniosę sama."
      ],
      [
       "tekst",
       "Oparzenie zagoiło się bez śladu. Termometr wisi teraz nad kuchenką."
      ]
     ]
    },
    "wyj": "Operacja ma zatrzymać chorobę, ale czucie bólu może nie wrócić. Ręce trzeba chronić oczami i nawykiem."
   },
   {
    "id": "kontr",
    "t": "Kontrolny rezonans i badanie neurologiczne po operacji",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_okno",
     "d": [
      [
       "tekst",
       "Pół roku później."
      ],
      [
       "pacjentka",
       "Znowu gorzej trzymam nóż. Kontroli nikt nie zapisał, to myślałam, że zdrowa jestem."
      ],
      [
       "kruk",
       "Też bym tak pomyślał. W wypisie nie ma ani słowa o kontroli."
      ],
      [
       "lis",
       "Rezonans dziś po południu. Jama nie urosła, trzeba wrócić do ćwiczeń."
      ],
      [
       "tekst",
       "Ręce wzmocniły się po rehabilitacji. Termin następnej kontroli wpisano długopisem."
      ]
     ]
    },
    "wyj": "Jama powinna się zmniejszyć, ale może nawrócić. Sprawdza się to obrazem, a nie nadzieją."
   },
   {
    "id": "nastaw",
    "t": "Nastawianie kręgów szyi u kręgarza",
    "ok": -1,
    "wyj": "Rdzeń jest ściśnięty między kością a migdałkami. Gwałtowne szarpnięcie szyją to ostatnia rzecz, której mu potrzeba."
   },
   {
    "id": "czekaj",
    "t": "Leki przeciwbólowe i kontrola za rok",
    "ok": -1,
    "wyj": "Za rok jama będzie dłuższa. Tego, co zniszczy, operacja zwykle już nie odda."
   },
   {
    "id": "ciesn",
    "t": "Operacja cieśni obu nadgarstków",
    "ok": -1,
    "wyj": "Nerwy w nadgarstkach są zdrowe. To byłaby bardzo staranna operacja niewłaściwego końca ręki."
   }
  ],
  "wymaga": [
   "czucie",
   "mr"
  ],
  "bed": {
   "czucie": {
    "wzor": "peleryna",
    "mod": "bol"
   },
   "odr": {
    "bic": {
     "P": 0,
     "L": 0
    },
    "sko": {
     "P": 2,
     "L": 2
    },
    "klonus": {
     "P": 0,
     "L": 0
    }
   },
   "oczy": {
    "oczoplas": "pionowy"
   },
   "polyk": {
    "typ": "kaszel"
   },
   "rys": {
    "sp": {
     "seed": 29,
     "drz": 0.2
    },
    "zg": {
     "kolo": 0.3
    },
    "op": "Zegar kompletny, linia miejscami drży: słaba dłoń gorzej prowadzi ołówek. Głowa liczy bez zarzutu."
   },
   "lp": {
    "masa": true,
    "cisnienie": "podwyższone",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
   "opony": {
    "kark": 0,
    "kernig": 0,
    "brudz": 0
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Przytomna i rzeczowa. Pyta, kto dziś pilnuje rosołu."
   },
   "reka:dlonP": "Uścisk słaby. Między kciukiem a palcem wskazującym widać dołek: mięsień zanikł. Na przedramieniu stare blizny po oparzeniach.",
   "reka:dlonL": "Uścisk słaby, mięśnie dłoni szczuplejsze. Dwie blizny, o których nie pamięta.",
   "mlotek:kolanoP": "Odruch kolanowy żywy.",
   "mlotek:kolanoL": "Odruch kolanowy żywy.",
   "steto:klatka": "Serce i płuca bez zmian.",
   "reka:glowa": "Bez gorączki. Dotykana potylica nie boli. Boli przy kaszlu."
  },
  "bedmap": {
   "Czucie": {
    "peleryna": "czucie"
   },
   "Odruch dwugłowy P": {
    "": "odruchy"
   },
   "Odruch dwugłowy L": {
    "": "odruchy"
   },
   "Ruchy gałek": {
    "oczopląs pionowy": "oczoplas"
   },
   "Połykanie wody": {
    "kaszel": "krztusi"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "ciesn_nadgarstka",
    "t": "Dłonie, gary, dwadzieścia lat krojenia. Klasyczna cieśń nadgarstka, i to obustronna.",
    "spr": "Przewodnictwo w nadgarstkach. I czy barki też nie czują.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "napieciowy_bol_glowy",
    "t": "Kobieta stoi przy garach od piątej rano. Mnie też by bolał kark. A oparzenia ma, bo się spieszy.",
    "spr": "Igłą. Pośpiech nie znieczula.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "stwardnienie_rozsiane",
    "t": "Czucie, ręce, oczy. Kilka miejsc naraz. Boję się rozsianego.",
    "spr": "Rezonans. I pytanie, od ilu lat to trwa.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "mielopatia_szyjna",
    "t": "Słabe ręce, żywe nogi. Zwyrodnienie szyi uciska rdzeń, to się trzyma kupy.",
    "spr": "MR szyi. Bólu przy śmiechu mi to nie tłumaczy.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "neuropatia_obwodowa",
    "t": "Nie czuje oparzeń, jak mój wujek z cukrzycą. Wujek chodził po gwoździach.",
    "spr": "Cukier i stopy. Wujek nie czuł najpierw stóp.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "chiari",
    "t": "Ból od kaszlu siedzi u góry. Peleryna bez bólu siedzi w rdzeniu. Coś zatyka przejście między jednym a drugim.",
    "spr": "MR szyi razem z podstawą czaszki.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "rdzen",
    "pien"
   ],
   "co": [
    "ucisk",
    "plyn"
   ],
   "pilne": [
    "planowo",
    "dzis"
   ],
   "wsk": {
    "gdzie": "Dotyk czuje, bólu nie. Obie ręce naraz, a stopy zdrowe. W nerwach te włókna idą razem. Gdzie się rozchodzą?",
    "co": "Kaszel podnosi ciśnienie płynu i wtedy boli. Czyli płyn chce przejść, a coś stoi w drzwiach.",
    "pilne": "Trwa to trzy lata, więc nie na sygnale. Ale każdy miesiąc zabiera kawałek dłoni i już go nie oddaje."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "potylica"
    ],
    "t": "W stołówce ktoś wciska za duży korek do butelki po oleju. Kruk uderza w dno dłonią. Korek siada głębiej.",
    "m": "Głowa boli ją przy śmiechu, kaszlu i kichaniu. Za każdym razem ciśnienie w czaszce rośnie. Coś blokuje odpływ na samym dole. Obejrzyjcie to miejsce."
   },
   {
    "wym": [
     "czucie"
    ],
    "t": "Pielęgniarka narzuca pani Bognie szpitalną pelerynkę. Kruk obrysowuje ją palcem: barki, ramiona, dłonie. „Dokładnie tyle”, mówi.",
    "m": "Dotyk czuje, a gorąca i bólu nie. Na ramionach i na rękach, z obu stron. To nie są nerwy w dłoniach. To środek rdzenia."
   }
  ],
  "zrodla": [
   {
    "tytul": "Chiari Malformations",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2023-04",
    "url": "https://patient.info/doctor/neurology/chiari-malformations",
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
   },
   {
    "tytul": "Craniocervical Junction Abnormalities",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/craniocervical-junction-abnormalities/craniocervical-junction-abnormalities",
    "dostep": "2026-12-26"
   }
  ],
  "nagly": {
   "n": "omdlenie i bezdech po kaszlu",
   "po": 4,
   "fx": "oddech",
   "mon": {
    "hr": 48,
    "spo2": 84
   },
   "zrodlo": "https://patient.info/doctor/neurology/chiari-malformations",
   "t": "Pani Bogna krztusi się herbatą. Kaszle raz, drugi, łapie się za kark i osuwa na poduszkę. Klatka piersiowa stoi.",
   "op": [
    {
     "t": "Wezwać pomoc, udrożnić drogi oddechowe z głową w osi, wspomagać oddech workiem",
     "ok": 1,
     "wyj": "Trzy wdechy z worka i rusza własny. „Mówiłam, że za gorące”, szepcze pani Bogna."
    },
    {
     "t": "Odgiąć głowę mocno do tyłu i czekać",
     "ok": -1,
     "wyj": "Szyi się tu nie odgina: migdałki właśnie uciskają pień mózgu."
    },
    {
     "t": "Poklepać po plecach, zakrztusiła się",
     "ok": 0,
     "wyj": "Herbata dawno zeszła. Oddechu dalej nie ma."
    },
    {
     "t": "Podać wodę do popicia",
     "ok": -1,
     "wyj": "Nieprzytomnemu nie podaje się niczego do ust."
    }
   ],
   "dalej": "Wargi sinieją.",
   "dobrze": "Kaszel wcisnął korek w pień mózgu. Od teraz dieta z zagęszczaczem i miejsce bliżej dyżurki.",
   "zle": "Oddech wrócił późno."
  },
  "zwloka": {
   "od": 5,
   "t": "Pani Bogna nie potrafi dziś utrzymać łyżki. Prosi Gienię, żeby nikomu nie mówiła.",
   "smierc": "Migdałki zacisnęły się na pniu mózgu w nocy, przy zwykłym kaszlu. Decyzja miała zapaść rano."
  },
  "epilog": {
   "dobry": "Kość zdjęta, płyn płynie. Jama w rdzeniu zmalała, głowa nie boli, a „Pod Chochlą” znowu słychać śmiech. Ból w palcach nie wrócił. Pracuje za niego termometr i Gienia, która krzyczy „gorące!” przy każdym garnku.",
   "zly": "Głowa bolała coraz rzadziej, bo pani Bogna przestała się śmiać. Dłonie osłabły na dobre. Pierogi lepi teraz Gienia. Wychodzą krzywe.",
   "smierc": "W barze zgaszono palnik pod rosołem. Pierwszy raz od dwudziestu lat."
  },
  "operacja": {
   "n": "Odbarczenie tylnego dołu czaszki",
   "sala": "chi_op",
   "kroki": [
    "Pani Bogna podpisuje zgodę wolno, z długopisem w całej pięści. „Tylko niech pan nie robi za dużej dziury. Mam tam przepisy”.",
    "Ułożenie na brzuchu, głowa w uchwycie, szyja lekko zgięta.",
    "Cięcie w linii środkowej, od potylicy do drugiego kręgu. Mięśnie na boki.",
    "Okienko w kości potylicznej otwiera otwór wielki. Łuk pierwszego kręgu znika. Opona pod spodem zaczyna tętnić.",
    "Opona nacięta. Dwa migdałki siedzą tam, gdzie powinien być tylko rdzeń.",
    "Łata z własnej okostnej poszerza worek. Płyn przepływa. Szew szczelny, skóra zamknięta."
   ]
  },
  "sceny": {
   "dobry": {
    "img": "epi_chi",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Marzec. Kuchnia baru „Pod Chochlą”."
     ],
     [
      "kasjerka",
      "Bogna, gorące!"
     ],
     [
      "pacjentka",
      "Wiem, Gieniu. Mam termometr. I mam ciebie."
     ],
     [
      "kruk",
      "Jak ręce?"
     ],
     [
      "pacjentka",
      "Ciepła dalej nie czuję. Ale nóż trzymam pewnie. I wczoraj się śmiałam. Głośno. I nic nie bolało."
     ],
     [
      "inspektor",
      "Dodałem do protokołu rubrykę: „Czy zapytano poszkodowanego, dlaczego”."
     ],
     [
      "kruk",
      "Dobra rubryka. Przydałaby się i u nas."
     ]
    ]
   },
   "zly": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Jesień. Sala z oknem na park."
     ],
     [
      "kasjerka",
      "Pierogi przyniosłam. Moje, więc nie obiecuję."
     ],
     [
      "pacjentka",
      "Dobre, Gieniu. Tylko karmić mnie nie musisz. Jeszcze nie."
     ],
     [
      "kruk",
      "Trzy lata miała te oparzenia na rękach. Wszyscy je opisywali. Nikt nie zapytał, czy bolały."
     ]
    ]
   },
   "smierc": {
    "img": "epi_puste",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Puste łóżko. Na szafce stoi termos z zupą."
     ],
     [
      "kasjerka",
      "Jeszcze ciepła. Sprawdziłam za nią."
     ],
     [
      "inspektor",
      "Dwanaście protokołów. Pod każdym mój podpis."
     ],
     [
      "kruk",
      "Pan nie jest lekarzem. My mieliśmy ją na oddziale."
     ]
    ]
   }
  }
 },
 "lgi": {
  "id": "lgi",
  "tytul": "Czterdzieści siedem kresek",
  "sub": "zegarmistrzowi co kwadrans wypada pęseta, zawsze na jedną sekundę",
  "dz": "limbiczne_zapalenie_mozgu",
  "poziom": 4,
  "pacjent": {
   "n": "Klemens Kukułka",
   "wiek": 64,
   "img": "er_lgi"
  },
  "intro": "Czwartek, rano. Klemens Kukułka (64 lata), zegarmistrz. Od sześciu tygodni wypada mu z ręki pęseta. Od czterech gubi wczorajszy dzień. Miesiąc temu dostał lek przeciwpadaczkowy, a po nim wysypkę. Pęseta wypada dalej.",
  "kruk": "Kruk siada przy łóżku ze stoperem i milczy. Mija jedenaście minut. Prawa ręka pana Klemensa szarpie się w górę, kącik ust ucieka w bok i już po wszystkim. Kruk: „Siedziałem i patrzyłem jedenaście minut. Ręka i kącik ust, razem, przez sekundę. W karcie napisano: roztargniony. To są napady padaczkowe. Kilkadziesiąt dziennie, na oczach wszystkich.”",
  "dowody": {
   "peseta": {
    "t": "Pęseta wypada z prawej ręki dziesiątki razy dziennie",
    "src": "objaw",
    "obj": "dystonia",
    "start": true,
    "za": [
     "limbiczne_zapalenie_mozgu",
     "padaczka",
     "tia"
    ]
   },
   "pamiec": {
    "t": "Trzeci raz w tym tygodniu naprawił ten sam zegar",
    "src": "objaw",
    "obj": "zaburzenia_pamieci",
    "start": true,
    "za": [
     "limbiczne_zapalenie_mozgu",
     "otepienie",
     "cjd"
    ]
   },
   "lek": {
    "t": "Lek przeciwpadaczkowy nie zatrzymał ani jednego skurczu, za to dał wysypkę",
    "src": "objaw",
    "start": true,
    "za": [
     "limbiczne_zapalenie_mozgu"
    ],
    "pr": [
     "padaczka"
    ]
   },
   "tempo": {
    "t": "Jeszcze sześć tygodni temu był zupełnie zdrowy",
    "src": "rozmowa: żona",
    "obj": "stopniowe_pogarszanie",
    "za": [
     "limbiczne_zapalenie_mozgu",
     "cjd"
    ],
    "pr": [
     "otepienie"
    ]
   },
   "sen": {
    "t": "W nocy krzyczy, siada i nakręca powietrze",
    "src": "rozmowa: żona",
    "obj": "zaburzenia_snu",
    "za": [
     "limbiczne_zapalenie_mozgu"
    ]
   },
   "sol": {
    "t": "Soli wszystko, herbatę też, i mówi, że nie czuje różnicy",
    "src": "rozmowa: żona",
    "za": [
     "hiponatremia"
    ]
   },
   "grymas": {
    "t": "Razem z ręką zawsze szarpie się prawy kącik ust",
    "src": "rozmowa: czeladnik",
    "za": [
     "limbiczne_zapalenie_mozgu",
     "padaczka"
    ],
    "pr": [
     "hiponatremia"
    ]
   },
   "kreski": {
    "t": "Czterdzieści siedem kresek jednego dnia: każda to upuszczona pęseta",
    "src": "obserwacja Kruka",
    "za": [
     "limbiczne_zapalenie_mozgu"
    ],
    "pr": [
     "tia"
    ]
   },
   "zegary": {
    "t": "Trzy kukułki rozkręcone w tym samym miejscu, przy każdej ta sama kartka",
    "src": "wizyta: warsztat",
    "za": [
     "limbiczne_zapalenie_mozgu",
     "otepienie"
    ]
   },
   "skurcz": {
    "t": "Skurcz prawej ręki i prawej połowy twarzy, trwa sekundę, przytomność zachowana",
    "src": "badanie przy łóżku",
    "za": [
     "limbiczne_zapalenie_mozgu"
    ],
    "pr": [
     "tia",
     "otepienie",
     "cjd",
     "hiponatremia"
    ]
   },
   "zegar": {
    "t": "Na rysunku zegarmistrza brakuje połowy cyfr",
    "src": "badanie przy łóżku",
    "za": [
     "limbiczne_zapalenie_mozgu",
     "otepienie",
     "cjd"
    ]
   },
   "sod": {
    "t": "Sód we krwi niski, a leków odwadniających nie bierze",
    "src": "badanie krwi",
    "za": [
     "limbiczne_zapalenie_mozgu",
     "hiponatremia"
    ]
   },
   "mr": {
    "t": "MR: jaśniejsze przyśrodkowe części płatów skroniowych, kora poza nimi czysta",
    "src": "obrazowanie",
    "za": [
     "limbiczne_zapalenie_mozgu"
    ],
    "pr": [
     "cjd",
     "tia",
     "otepienie"
    ]
   },
   "eeg": {
    "t": "EEG: skurcz nagrany, w zapisie prawie nic",
    "src": "badanie elektrofizjologiczne",
    "za": [
     "limbiczne_zapalenie_mozgu"
    ],
    "pr": [
     "cjd"
    ]
   },
   "plyn": {
    "t": "Płyn mózgowo-rdzeniowy prawidłowy",
    "src": "badanie płynu"
   },
   "lgi1": {
    "t": "Przeciwciała anty-LGI1 we krwi dodatnie",
    "src": "badanie krwi",
    "za": [
     "limbiczne_zapalenie_mozgu"
    ],
    "pr": [
     "cjd",
     "otepienie",
     "padaczka",
     "hiponatremia",
     "tia"
    ]
   },
   "guz": {
    "t": "TK klatki piersiowej i brzucha: guza nie widać",
    "src": "obrazowanie"
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Klemens Kukułka",
    "rola": "pacjent, 64 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Dzień dobry. Czy my się już dziś widzieliśmy? Przepraszam. Pytam, bo pan tak na mnie patrzy, jakbyśmy się widzieli.",
      "op": [
       {
        "t": "Co się dzieje z prawą ręką?",
        "do": "reka"
       },
       {
        "t": "Co pan jadł dziś na śniadanie?",
        "do": "co"
       },
       {
        "t": "Nad jakim zegarem pan ostatnio pracował?",
        "do": "zegar"
       }
      ]
     },
     "reka": {
      "t": "Szarpnie i wypuszcza. Sekunda i znowu jest moja. W zegarku wiedziałbym, gdzie zajrzeć.",
      "op": [
       {
        "t": "Ile razy dziennie to się zdarza?",
        "do": "ile"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "ile": {
      "t": "Zapisuję to. W notesie. (sięga do kieszeni) Honorato, czy ja miałem notes?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "co": {
      "t": "(długo patrzy na żonę) Nie wiem. Wiem, że jadłem, bo nie jestem głodny.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "zegar": {
      "t": "Kukułka z Ustronia. Skończyłem wczoraj, chodzi równo. (żona kręci głową) Nie wczoraj?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kreski": {
      "t": "Moje pismo. Czterdzieści siedem. Czyli ja to wiedziałem. Wiedziałem i zapomniałem."
     },
     "lgi1": {
      "t": "Mój własny organizm. A można mu powiedzieć, żeby przestał?"
     },
     "mr": {
      "t": "Tu, jaśniejsze. Dobrze, że widać. Najgorsze są te usterki, których nie widać."
     }
    },
    "domysl": "Nie wiem, proszę pana. Proszę zapytać mnie jutro. Albo może lepiej żonę."
   },
   "zona": {
    "n": "Honorata Kukułka",
    "rola": "żona, 61 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "On jest bardzo grzeczny, więc wszyscy myślą, że tylko się starzeje. A on wczoraj rano zapytał mnie, czy ja tu pracuję.",
      "op": [
       {
        "t": "Jaki był dwa miesiące temu?",
        "do": "kiedy"
       },
       {
        "t": "Jak sypia?",
        "do": "noc"
       },
       {
        "t": "Zmieniło się coś w jedzeniu?",
        "do": "je"
       },
       {
        "t": "Co powiedział poprzedni lekarz?",
        "do": "lek"
       }
      ]
     },
     "kiedy": {
      "t": "Zdrowy. We wrześniu kłócił się ze mną o datę ślubu i miał rację. Sześć tygodni. Tyle to trwało.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "tempo"
     },
     "noc": {
      "t": "Siada po ciemku i nakręca zegar, którego nie ma. O, tak, palcami. Krzyczy, że się spóźni. Trzymam go, aż się położy.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "sen"
     },
     "je": {
      "t": "Soli. Wszystko, nawet herbatę. Wypił do dna i powiedział, że dobra.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "sol"
     },
     "lek": {
      "t": "Że padaczka. Dał tabletki i dostał od nich wysypki na całych plecach. A ręka jak skakała, tak skacze.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "skurcz": {
      "t": "To w kąciku ust? Ja myślałam, że on się do mnie uśmiecha."
     },
     "sod": {
      "t": "Brakowało mu soli? A ja przed nim solniczkę chowałam. Myślałam, że mu szkodzi."
     },
     "lgi1": {
      "t": "To się leczy? Proszę powtórzyć. Powoli, bo muszę to zapamiętać za nas oboje."
     }
    },
    "domysl": "Nie wiem. Codziennie rano mówię mu, jak mam na imię. Zanim zapyta."
   },
   "czeladnik": {
    "n": "Tymon Wskaz",
    "rola": "czeladnik, 23 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Uczę się u pana Klemensa trzeci rok. Nie wiem, czy powinienem to mówić. On by się wstydził.",
      "op": [
       {
        "t": "Co pan zauważył?",
        "do": "co"
       },
       {
        "t": "Jak mu idzie praca?",
        "do": "praca"
       },
       {
        "t": "Rozmawiał pan o tym z kimś?",
        "do": "konkurencja"
       }
      ]
     },
     "co": {
      "t": "Szarpie mu ręką i kącikiem ust. Zawsze razem, zawsze prawa strona. Nagrałem to, ale trwa tyle co mrugnięcie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "grymas"
     },
     "praca": {
      "t": "Składa zegar, a potem go rozkręca, bo nie pamięta, że skończył. Zostaję po nocach i poprawiam. Od trzech tygodni. Proszę mu nie mówić.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "konkurencja": {
      "t": "Z panem Pilchem, z drugiej strony rynku. Jego uczniowi drżała ręka i to była miedź. Ale mojemu szefowi nie drży. Jemu ją szarpie. To co innego.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "kreski": {
      "t": "Szef stawia kreskę za każdym razem, jak go szarpnie. I wtedy drgają mu usta, po tej samej stronie. Zawsze w tej samej chwili.",
      "daje": "grymas"
     },
     "zegary": {
      "t": "Znalazł pan. Trzy razy naprawił tę samą usterkę i trzy razy napisał tę samą kartkę. Nie umiałem jej wyrzucić."
     }
    },
    "domysl": "Nie wiem. Wiem, że on by mnie z tym nie zostawił."
   }
  },
  "zblizenie": {
   "n": "Notes na stole",
   "img": "close_lgi",
   "w": [
    71,
    47,
    21
   ],
   "t0": "Rzeczy pana Klemensa z warsztatu. Wszyscy podziwiają zegarek. Kruk go odsuwa.",
   "t": "Kreski, po pięć, równe jak ząbki koła. Czterdzieści siedem w jeden dzień. „Żaden zator nie przychodzi czterdzieści siedem razy dziennie”, mówi Kruk. „Tyle razy przychodzi tylko prąd.”",
   "daje": "kreski"
  },
  "wizyta": {
   "n": "Warsztat pana Klemensa",
   "img": "scene_lgi",
   "hit": "scene_lgi",
   "h": 2,
   "t": "Sto zegarów i każdy ma swoje zdanie. Tymon zapala lampę nad stołem. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "stojacy": {
     "n": "zegar stojący",
     "t": "Chodzi co do sekundy. Naprawiony w sierpniu, przez zdrowego człowieka."
    },
    "kukulki": {
     "n": "ściana kukułek",
     "t": "Trzy kukułki bez wskazówek, wszystkie rozkręcone do tego samego trybu. Przy każdej kartka: „Zacząć od sprężyny”. To samo pismo, trzy różne dni.",
     "daje": "zegary"
    },
    "stol": {
     "n": "stół warsztatowy",
     "t": "Pod blatem Tymon przykleił siatkę. Wpada w nią wszystko, co szef upuści. Dziś są tam dwie śrubki i pęseta."
    },
    "okno": {
     "n": "okno na rynek",
     "t": "Naprzeciwko szyld: „E. Pilch, zegary”. Konkurencja od trzydziestu lat. Wczoraj przyniosła rosół."
    },
    "kalendarz": {
     "n": "kalendarz",
     "t": "We wrześniu każdy dzień skreślony równo. W październiku co drugi. W listopadzie dwa razy skreślony ten sam wtorek."
    },
    "kapelusz": {
     "n": "kapelusz",
     "t": "W środku kartka z adresem. Własnym. Pani Honorata wszyła ją dwa tygodnie temu."
    },
    "imbryk": {
     "n": "imbryk i filiżanki",
     "t": "Cztery filiżanki zalane jedna po drugiej, żadna nietknięta. Obok solniczka, prawie pusta.",
     "daje": "sol"
    },
    "lozko": {
     "n": "łóżko polowe",
     "t": "Tu Tymon poprawia nocami robotę szefa. Pod poduszką lista: co naprawione, co naprawione drugi raz."
    },
    "trybiki": {
     "n": "trybiki na podłodze",
     "t": "Dwadzieścia trzy. Każdy spadł, gdy ręka zrobiła swoje. Leżą w promieniu jednego szarpnięcia."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Piątek. Pan Klemens przywitał Kruka trzeci raz tego ranka. Za każdym razem równie uprzejmie."
   }
  },
  "zlecenia": {
   "prz": {
    "n": "Przeciwciała przeciw neuronom, z anty-LGI1",
    "h": 6,
    "t": "Anty-LGI1 dodatnie we krwi. Własny układ odpornościowy pana Klemensa atakuje białko, które uspokaja neurony.",
    "daje": "lgi1"
   },
   "mr": {
    "n": "MR głowy",
    "h": 2,
    "t": "Przyśrodkowe części płatów skroniowych jaśniejsze, po lewej wyraźniej. Tu mózg zapisuje wczorajszy dzień. Kora poza tym czysta.",
    "daje": "mr",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_lgi",
     "w": [
      81,
      78,
      11
     ]
    }
   },
   "eeg": {
    "n": "EEG",
    "h": 1,
    "t": "W trakcie zapisu ręka skoczyła dwa razy. Aparat prawie tego nie zauważył. Zdarza się to przy tych skurczach i niczego nie wyklucza.",
    "daje": "eeg",
    "obraz": {
     "typ": "eeg",
     "k": "norma"
    }
   },
   "sod": {
    "n": "Sód i reszta elektrolitów",
    "h": 1,
    "t": "Sód niski. Nerki zdrowe, leków odwadniających brak. Zagadka, która sama w sobie jest wskazówką.",
    "daje": "sod"
   },
   "lp": {
    "n": "Punkcja lędźwiowa",
    "h": 1,
    "t": "Płyn przejrzysty, bez cech zapalenia. W tej chorobie bywa tak często i to niczego nie wyklucza.",
    "daje": "plyn",
    "obraz": {
     "typ": "plyn",
     "k": "przejrzysty"
    }
   },
   "guz": {
    "n": "TK klatki piersiowej i brzucha",
    "h": 2,
    "t": "Guza nie widać. U niewielkiej części chorych stoi za tym nowotwór, więc trzeba było sprawdzić.",
    "daje": "guz"
   },
   "sol": {
    "n": "Szybkie wyrównanie sodu stężoną solą, do wieczora",
    "h": 4,
    "t": "Sód wyrównany.",
    "szkoda": 1,
    "ryz": {
     "id": "szybki_sod",
     "fx": "zapasc",
     "t": "Wieczorem wynik jest książkowy i ktoś przybija piątkę. Potem pan Klemens zaczyna mówić jak przez watę i nie może przełknąć śliny. Sód, który wyrównano za szybko, uszkadza pień mózgu."
    }
   }
  },
  "leczenie": [
   {
    "id": "immuno",
    "t": "Immunoterapia od razu: steroid, a z nim immunoglobuliny albo plazmafereza",
    "ok": 1,
    "wyj": "To przeciwciała sypią piasek w tryby, więc trzeba uciszyć przeciwciała. Im wcześniej, tym więcej wróci pamięci."
   },
   {
    "id": "powoli",
    "t": "Sód wyrównywać powoli, z częstą kontrolą",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_oiom",
     "d": [
      [
       "tekst",
       "Druga noc leczenia."
      ],
      [
       "nowicka",
       "Sód spadł jeszcze niżej. Miał duży napad. Opanowany."
      ],
      [
       "kruk",
       "Zajęliśmy się przeciwciałami, a niski sód był na tej samej kartce, linijkę niżej. Wyrównać. Powoli."
      ],
      [
       "zona",
       "A ja mu znowu solniczkę schowałam."
      ],
      [
       "kruk",
       "Pani jedna zauważyła tę sól. To my mamy za co przepraszać."
      ],
      [
       "tekst",
       "Sód wyrównano powoli, w trzy dni. Drugiego napadu nie było."
      ]
     ]
    },
    "wyj": "Niski sód wynika z choroby. Podnosi się go ostrożnie, bo pośpiech uszkadza mózg."
   },
   {
    "id": "kontr",
    "t": "Kontrole przez lata: pamięć, nawroty, szukanie nowotworu",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_noc",
     "d": [
      [
       "tekst",
       "Rok później. Światło w warsztacie, późny wieczór."
      ],
      [
       "czeladnik",
       "Szef upuścił dziś pęsetę. Dwa razy. Mówi, że śliska."
      ],
      [
       "kruk",
       "To nie pęseta, to nawrót. A kontroli nikt mu nie wyznaczył."
      ],
      [
       "zona",
       "Myślałam, że już zawsze będzie dobrze."
      ],
      [
       "lis",
       "Będzie. Tylko teraz z kontrolami."
      ],
      [
       "tekst",
       "Nawrót złapano po czterech dniach. Pęseta trzyma się ręki."
      ]
     ]
    },
    "wyj": "Choroba wraca u części osób. Szybko wyłapany nawrót leczy się szybko."
   },
   {
    "id": "trzy",
    "t": "Dołożyć drugi i trzeci lek przeciwpadaczkowy",
    "ok": -1,
    "wyj": "Te skurcze prawie nie słuchają leków przeciwpadaczkowych. Każdy następny lek to szansa na następną wysypkę."
   },
   {
    "id": "dom",
    "t": "Tabletki na pamięć i kontrola za pół roku",
    "ok": -1,
    "wyj": "Za pół roku to, co zapalenie zniszczy, już nie wróci. Tę „demencję” da się leczyć, ale teraz."
   },
   {
    "id": "opas",
    "t": "Opaska na nadgarstek i zakaz pracy z pęsetą",
    "ok": -1,
    "wyj": "Pęseta jest zdrowa. Zawsze była."
   }
  ],
  "wymaga": [
   "skurcz",
   "lgi1"
  ],
  "bed": {
   "napad": "P",
   "rys": {
    "sp": {
     "seed": 41,
     "atak": 0.12
    },
    "zg": {
     "uklad": "polowa",
     "wsk": "brak",
     "kolo": 0.4
    },
    "op": "Spirala równa, ręka zegarmistrza. Zegar urywa się na szóstce: pan Klemens zapomniał, co rysuje. „Komuś to naprawiałem”, mówi."
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
   "opony": {
    "kark": 0,
    "kernig": 0,
    "brudz": 0
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Przytomny, uprzejmy. Rok myli, miesiąca nie zna. Trzy słowa powtarza od razu, po minucie nie pamięta, że były jakieś słowa."
   },
   "reka:dlonP": "Siła prawidłowa. W połowie badania ręka szarpie się sama, na mgnienie. Żeby to dobrze zobaczyć, trzeba usiąść i patrzeć.",
   "reka:dlonL": "Siła i zręczność prawidłowe.",
   "mlotek:kolanoP": "Odruch kolanowy prawidłowy.",
   "mlotek:kolanoL": "Odruch kolanowy prawidłowy.",
   "steto:klatka": "Serce miarowe. „Dobrze chodzi?”, pyta pan Klemens.",
   "reka:glowa": "Czoło chłodne. Bez gorączki."
  },
  "bedmap": {
   "Obserwacja": {
    "skurcz": "skurcz"
   },
   "Spirala i zegar": "zegar",
   "Punkcja lędźwiowa": "plyn"
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "padaczka",
    "t": "Krótkie, zawsze takie same, po jednej stronie. To padaczka. Tylko dawka za mała.",
    "spr": "Czy lek cokolwiek zmienił. Choćby jedną kreskę.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "otepienie",
    "t": "Sześćdziesiąt cztery lata, naprawia trzy razy to samo. Mój dziadek opowiadał trzy razy to samo i żył dziewięćdziesiąt lat.",
    "spr": "Kalendarz. Dziadek nie zaczął w sześć tygodni.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "tia",
    "t": "Ręka i twarz po jednej stronie, na chwilę. Boję się, że to ostrzeżenie przed udarem.",
    "spr": "Policzyć, ile razy dziennie.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "hiponatremia",
    "t": "Niski sód daje splątanie i napady. Jedna liczba tłumaczy wszystko.",
    "spr": "Czy sód potrafi szarpać tylko prawą stroną.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "cjd",
    "t": "Szybkie otępienie i szarpnięcia. Pani profesor od taśm też szybko. Proszę powiedzieć, że nie.",
    "spr": "Dyfuzja w rezonansie. I przeciwciała, bo to się leczy.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "limbiczne_zapalenie_mozgu",
    "t": "Skurcz ręki i ust na sekundę, pamięć w tygodnie i niski sód. Trzy rzeczy, jedno przeciwciało.",
    "spr": "Anty-LGI1. I leczyć, zanim zapomni żonę.",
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
    "gdzie": "Gubi wczoraj, a nie dzieciństwo. Budzi się w nocy. Szarpie mu jedną stronę. Które miejsce zapisuje dzień i leży tuż obok ruchu?",
    "co": "Bez gorączki, płyn czysty, a zaczęło się nagle u zdrowego. Kto jeszcze potrafi zaatakować mózg, jeśli nie zarazek?",
    "pilne": "Pamięć nie czeka na wolny termin. Każdy tydzień skurczów to tydzień, którego nie odzyska."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "kreski"
    ],
    "t": "Zegar w gabinecie opuszcza jedno tyknięcie. Zieliński puka w szkło. Nic. Kruk czeka. Po chwili znowu brak jednego.",
    "m": "W trzyminutowej wizycie nikt tego nie zobaczy. Usiądźcie przy nim, włączcie stoper i patrzcie na rękę i na usta. Naraz."
   },
   {
    "wym": [
     "sod"
    ],
    "t": "W stołówce ktoś odkłada pustą solniczkę na półkę z pełnymi. Kruk bierze ją do ręki i nie oddaje.",
    "m": "Pamięć leczy jeden oddział, niski sód drugi, a rękę trzeci. To jest jedna choroba. Własne przeciwciała atakują mu mózg. Szukajcie ich."
   }
  ],
  "zrodla": [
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
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-26"
   }
  ],
  "niesmiertelny": true,
  "nagly": {
   "n": "napad drgawkowy",
   "po": 4,
   "fx": "drgawki",
   "mon": {
    "hr": 128,
    "spo2": 89
   },
   "zrodlo": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
   "skutek": "trwale",
   "t": "Ręka pana Klemensa skacze jak zwykle. Tym razem nie opada. Szarpie cała prawa strona, a potem całe ciało.",
   "op": [
    {
     "t": "Na bok, chronić głowę, tlen, liczyć czas, przygotować lek przerywający napad",
     "ok": 1,
     "wyj": "Mija po minucie. Pani Honorata liczyła na głos, równo jak metronom."
    },
    {
     "t": "Szybko wlać stężoną sól, bo sód jest niski",
     "ok": -1,
     "wyj": "Tak gwałtowna zmiana sodu może trwale uszkodzić pień mózgu. Najpierw oddech i przerwanie napadu."
    },
    {
     "t": "Przytrzymać mu ręce",
     "ok": 0,
     "wyj": "Mięśnie pracują dalej, tylko teraz pod naciskiem."
    },
    {
     "t": "Włożyć drewnianą szpatułkę między zęby",
     "ok": -1,
     "wyj": "Szpatułka pęka. Do ust nie wkłada się niczego."
    }
   ],
   "dalej": "Napad trwa. Wargi robią się sine.",
   "dobrze": "Od małych skurczów do dużego napadu jest jeden krok. Dlatego nie wolno czekać z leczeniem.",
   "zle": "Napad trwał długo. Rano pan Klemens nie poznał Tymona."
  },
  "zwloka": {
   "od": 4,
   "t": "Pan Klemens zapytał dziś panią Honoratę, czy ktoś po nią przyjedzie."
  },
  "epilog": {
   "dobry": "Pierwszy dzień bez kreski przyszedł po dwóch tygodniach. Potem wrócił kalendarz, a po nim nazwiska klientów. Jesieni pan Klemens nie odzyskał. Mówi, że to jedyny kwartał, za który nie wystawił rachunku.",
   "zly": "Skurcze w końcu ustały, same. Zabrały ze sobą pamięć. Pan Klemens siedzi w warsztacie i słucha, jak tyka. Pyta czasem, czyje to zegary."
  },
  "sceny": {
   "dobry": {
    "img": "epi_lgi",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Luty. Warsztat, dwunasta w południe. Sto zegarów bije naraz."
     ],
     [
      "pacjent",
      "Proszę, pański zegarek. Późnił się cztery minuty na dobę. Pamiętam, że mi go pan dał w czwartek."
     ],
     [
      "kruk",
      "Zgadza się. W czwartek."
     ],
     [
      "czeladnik",
      "Złożył go za pierwszym razem. Sprawdziłem w nocy, z przyzwyczajenia. Nie było czego poprawiać."
     ],
     [
      "zona",
      "Dziś rano otworzył oczy i powiedział: dzień dobry, Honorato. Pierwszy."
     ],
     [
      "kruk",
      "Dobrze. Proszę dalej liczyć kreski. Gdyby się pojawiła choć jedna, dzwoni pani do mnie."
     ]
    ]
   },
   "zly": {
    "img": "epi_okno",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Wiosna. Dom opieki, pokój z widokiem na ogród."
     ],
     [
      "zona",
      "Przyniosłam mu kukułkę. Nakręca ją ładnie. A potem pyta, jak mam na imię."
     ],
     [
      "czeladnik",
      "Szyld zostawiłem. „K. Kukułka”."
     ],
     [
      "kruk",
      "Czterdzieści siedem napadów dziennie. Każdy z nas wchodził do tej sali i mógł zobaczyć chociaż jeden."
     ]
    ]
   }
  }
 },
 "myo": {
  "id": "myo",
  "tytul": "Uścisk dłoni",
  "sub": "kandydat na burmistrza ściska wyborcom ręce i nie może ich puścić",
  "dz": "dystrofia_miotoniczna",
  "pilne": 1,
  "poziom": 3,
  "pacjent": {
   "n": "Eryk Mocny",
   "wiek": 36,
   "img": "er_myo"
  },
  "intro": "Poniedziałek, rano. Eryk Mocny (36 lat), kandydat na burmistrza. Jutro o ósmej ma mieć wycięty pęcherzyk żółciowy. Anestezjolog zauważył, że pacjent nie puścił jego dłoni na powitanie, i poprosił o konsultację. Dopisał: „pewnie nic, ale nie zasnę”.",
  "kruk": "Kruk podaje kandydatowi rękę. Pan Eryk ściska ją serdecznie. Ściska dalej. Mija chwila, uśmiech gaśnie, a palce wciąż trzymają. Kruk: „Pan chce puścić moją rękę. I pan nie może. To nie jest serdeczność, panie Eryku, to jest choroba mięśni. A jutro o ósmej mają mu dać narkozę.”",
  "dowody": {
   "dlugo": {
    "t": "Ludzie mówią, że „za długo trzyma rękę”",
    "src": "objaw",
    "obj": "miotonia",
    "start": true,
    "za": [
     "dystrofia_miotoniczna"
    ]
   },
   "slaby": {
    "t": "Nie odkręca słoików, potyka się o krawężniki",
    "src": "objaw",
    "obj": "oslabienie_ogolne",
    "start": true,
    "za": [
     "dystrofia_miotoniczna",
     "miastenia",
     "zapalenie_miesni",
     "sla"
    ]
   },
   "zasypia": {
    "t": "Zasypia na własnych wiecach",
    "src": "objaw",
    "obj": "zaburzenia_snu",
    "start": true,
    "za": [
     "dystrofia_miotoniczna"
    ]
   },
   "jutro": {
    "t": "Jutro o ósmej operacja pęcherzyka w znieczuleniu ogólnym",
    "src": "dokumentacja",
    "start": true
   },
   "klamka": {
    "t": "Rano nie może puścić klamki, a na mrozie dłoń nie otwiera się wcale",
    "src": "rozmowa: pacjent",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "miastenia",
     "sla"
    ]
   },
   "szkola": {
    "t": "Tak samo było już w szkole: nauczyciel kazał mu „oddać kredę”",
    "src": "rozmowa: matka",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "tezec",
     "sla",
     "zapalenie_miesni"
    ]
   },
   "zacma": {
    "t": "Matka miała zaćmę przed pięćdziesiątką i też „długo puszcza” filiżankę",
    "src": "rozmowa: matka",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "miastenia",
     "zapalenie_miesni",
     "tezec",
     "porazenie_strzalkowego"
    ]
   },
   "siostra": {
    "t": "Siostra jest w siódmym miesiącu ciąży i rano „odkleja” palce od szczotki",
    "src": "rozmowa: siostra",
    "za": [
     "dystrofia_miotoniczna"
    ]
   },
   "portrety": {
    "t": "Trzy pokolenia na portretach: ta sama szczupła twarz, zapadnięte skronie, ciężkie powieki",
    "src": "wizyta: dom rodzinny",
    "za": [
     "dystrofia_miotoniczna"
    ]
   },
   "porecz": {
    "t": "Dłoń wciąż zaciśnięta na poręczy, choć pan Eryk dawno chce ją zabrać",
    "src": "obserwacja Kruka",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "miastenia"
    ]
   },
   "uscisk": {
    "t": "Uścisk: palce prostują się powoli, przez kilka długich sekund",
    "src": "badanie przy łóżku",
    "obj": "miotonia",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "miastenia",
     "sla",
     "zapalenie_miesni",
     "porazenie_strzalkowego"
    ]
   },
   "powieki": {
    "t": "Powieki opadają stale, ale się nie męczą",
    "src": "badanie przy łóżku",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "miastenia"
    ]
   },
   "ekg": {
    "t": "EKG: przewodzenie między przedsionkami a komorami zwolnione",
    "src": "badanie serca",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "porazenie_strzalkowego"
    ]
   },
   "emg": {
    "t": "EMG: serie wyładowań miotonicznych, mięsień długo nie milknie",
    "src": "badanie elektrofizjologiczne",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "sla",
     "miastenia",
     "zapalenie_miesni"
    ]
   },
   "ach": {
    "t": "Przeciwciała przeciw receptorom acetylocholiny ujemne",
    "src": "badanie krwi",
    "pr": [
     "miastenia"
    ]
   },
   "dna": {
    "t": "Badanie DNA: dystrofia miotoniczna potwierdzona",
    "src": "badanie genetyczne",
    "za": [
     "dystrofia_miotoniczna"
    ],
    "pr": [
     "sla",
     "miastenia",
     "zapalenie_miesni",
     "tezec",
     "porazenie_strzalkowego"
    ]
   }
  },
  "osoby": {
   "pacjent": {
    "n": "Eryk Mocny",
    "rola": "pacjent, 36 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Mocny, miło mi. (wyciąga rękę, potem ją chowa) Może bez podawania ręki, dobrze?",
      "op": [
       {
        "t": "Dlaczego woli pan nie podawać ręki?",
        "do": "reka"
       },
       {
        "t": "Podobno zasypia pan w ciągu dnia?",
        "do": "sen"
       },
       {
        "t": "Zemdlał pan kiedyś?",
        "do": "serce"
       }
      ]
     },
     "reka": {
      "t": "Bo nie umiem skończyć. Ściskam i palce nie puszczają. Uśmiecham się wtedy i coś mówię, żeby nikt nie zauważył.",
      "op": [
       {
        "t": "Kiedy jest najgorzej?",
        "do": "kiedy"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "kiedy": {
      "t": "Rano. Łapię klamkę i stoję. A na mrozie wcale nie otworzę dłoni. Zimą nosiłem rękawiczki nawet w biurze.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "klamka"
     },
     "sen": {
      "t": "Zasnąłem na własnym spotkaniu z wyborcami. W pierwszym rzędzie siedziała starsza pani i mnie przykryła szalikiem. Śpię osiem godzin. To nie jest zmęczenie.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "serce": {
      "t": "Raz, na schodach ratusza. Powiedziałem, że z emocji. A ja nic nie czułem. Po prostu zgasło światło.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "uscisk": {
      "t": "Tak długo. Nikt mi tego nigdy nie zmierzył. Myślałem, że to taka moja wada, jak krzywy zgryz."
     },
     "ekg": {
      "t": "Serce też? Ja mam jutro prosty zabieg. Mówili, że prosty."
     },
     "dna": {
      "t": "Od urodzenia. Nadia. Moja siostra jest w siódmym miesiącu. Proszę zostawić mnie i zająć się nią."
     }
    },
    "domysl": "Nie wiem. Od pół roku mówię wszystkim, że to kampania. Sobie też."
   },
   "matka": {
    "n": "Ludwika Mocna",
    "rola": "matka, 61 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "U nas w rodzinie wszyscy mają mocny uścisk. Mój ojciec też tak miał. Nie wiem, czemu się państwo tym zajmują. Syn przyszedł z pęcherzykiem.",
      "op": [
       {
        "t": "Jaki był jako dziecko?",
        "do": "dziecko"
       },
       {
        "t": "A pani? Choruje pani na coś?",
        "do": "oczy"
       },
       {
        "t": "Na co zmarł pani ojciec?",
        "do": "dziadek"
       }
      ]
     },
     "dziecko": {
      "t": "Grzeczny. Raz wezwali mnie do szkoły, bo nie chciał oddać kredy. Stał i płakał, że oddaje. Nakrzyczałam na niego.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "szkola"
     },
     "oczy": {
      "t": "Nic mi nie jest. Zaćmę miałam, w wieku czterdziestu siedmiu lat, lekarz się dziwił. A filiżankę puszczam powoli, bo lubię porcelanę.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "zacma"
     },
     "dziadek": {
      "t": "Na serce. We śnie, miał pięćdziesiąt trzy lata. Jego brat tak samo. U nas mężczyźni krótko żyją.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "zacma": {
      "t": "Czterdzieści siedem. To ma związek z Erykiem? Proszę mówić."
     },
     "dna": {
      "t": "Ode mnie. (chowa dłonie pod torebkę) Wiedziałam, że coś jest z moimi rękami. Od lat wiedziałam."
     },
     "portrety": {
      "t": "Ojciec, ja i Eryk. Zawsze mówiliśmy: rodzinne podobieństwo. Byłam z tego dumna."
     }
    },
    "domysl": "Nie wiem. U nas się o takich rzeczach nie rozmawia."
   },
   "siostra": {
    "n": "Nadia Mocna",
    "rola": "siostra, 29 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Mama panu powie, że wszyscy jesteśmy zdrowi. Ja jestem w siódmym miesiącu i chcę wiedzieć, jak jest naprawdę.",
      "op": [
       {
        "t": "A pani dłonie? Otwierają się od razu?",
        "do": "rece"
       },
       {
        "t": "Co panią niepokoi u brata?",
        "do": "brat"
       },
       {
        "t": "Pytano panią w ciąży o choroby w rodzinie?",
        "do": "dziecko"
       }
      ]
     },
     "rece": {
      "t": "(patrzy na rękę) Rano odklejam palce od szczotki. Po jednym. Myślałam, że puchnę od ciąży. To nie od ciąży, prawda?",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "siostra"
     },
     "brat": {
      "t": "Twarz mu zapadła. Na plakacie poprawili mu policzki, żeby wyglądał zdrowo. Mijam ten plakat codziennie i to nie jest on.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "dziecko": {
      "t": "Pytali. Mama siedziała obok i odpowiedziała za mnie: u nas wszyscy zdrowi. A ja przytaknęłam.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "uscisk": {
      "t": "Niech pan patrzy. (ściska poręcz krzesła, liczy) Raz… dwa… trzy… cztery… Teraz. Mam to samo.",
      "daje": "siostra"
     },
     "dna": {
      "t": "Mogę to przekazać dziecku. Dobrze. Co mam zrobić? Po kolei, proszę."
     },
     "jutro": {
      "t": "O ósmej, tak. Dlaczego pan zamilkł?"
     }
    },
    "domysl": "Nie wiem. W tym domu trzeba pytać trzy razy, zanim ktoś odpowie."
   }
  },
  "zblizenie": {
   "n": "Dłoń na poręczy",
   "img": "close_myo",
   "w": [
    76,
    65,
    20
   ],
   "t0": "Pan Eryk opowiada o programie wyborczym. Zespół ogląda kotylion. Kruk ogląda poręcz.",
   "t": "Pan Eryk chce sięgnąć po długopis, ale dłoń go nie słucha i trzyma poręcz. Palce puszczają po kolei, bardzo powoli. „Zacisnąć umie każdy”, mówi Kruk. „Zdrowie poznaje się po puszczaniu.”",
   "daje": "porecz"
  },
  "wizyta": {
   "n": "Dom rodziny Mocnych",
   "img": "scene_myo",
   "hit": "scene_myo",
   "h": 2,
   "t": "Salon, w którym odbywa się kampania, obiad i cała reszta. Pani Ludwika długo nie puszcza klamki. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "drzwi": {
     "n": "drzwi z klamką",
     "t": "Klamka owinięta flanelą. „Bo zimna”, mówi pani Ludwika. Na zimnej dłoń zaciska się jeszcze mocniej.",
     "daje": "klamka"
    },
    "wieszak": {
     "n": "wieszak",
     "t": "Trzy pary butów. Czubki zdarte u wszystkich trojga. W tym domu nikt nie unosi stóp wysoko."
    },
    "portrety": {
     "n": "portrety rodzinne",
     "t": "Dziadek, matka, Eryk. Szczupłe twarze, zapadnięte skronie, ciężkie powieki, wysokie czoła. Malarze byli różni.",
     "daje": "portrety"
    },
    "kredens": {
     "n": "kredens",
     "t": "Okulary po operacji zaćmy, krople, słój ogórków. Na wieczku słoja ślady kombinerek.",
     "daje": "zacma"
    },
    "album": {
     "n": "stół z albumem",
     "t": "Wycinek z gazetki szkolnej: „Eryk M. i kreda”. Klasa się śmieje. On nie.",
     "daje": "szkola"
    },
    "fotel": {
     "n": "fotel dziadka",
     "t": "Nikt w nim nie siada. Zasnął w nim po obiedzie i już się nie obudził. Miał pięćdziesiąt jeden lat."
    },
    "telewizor": {
     "n": "telewizor",
     "t": "Leci nagrana debata. W trzydziestej minucie kandydat Mocny przysypia na stojąco. Komentator chwali spokój."
    },
    "kolyska": {
     "n": "kołyska",
     "t": "Świeżo pomalowana. Nadia mówi, że zostały jeszcze dwa miesiące. Kruk patrzy na kołyskę dłużej niż na portrety."
    },
    "plakaty": {
     "n": "rulony plakatów",
     "t": "„MOCNY UŚCISK, MOCNE MIASTO”. Hasło wymyślił sam. Nie wiedział, że to wywiad lekarski."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Wtorek, przed ósmą. Blok operacyjny dzwoni i pyta, czy pan Mocny może już zjechać."
   }
  },
  "zlecenia": {
   "ekg": {
    "n": "EKG",
    "h": 1,
    "t": "Przerwa między skurczem przedsionków a skurczem komór za długa. Pan Eryk nic nie czuje. Przy tej chorobie to częste, i właśnie dlatego groźne.",
    "daje": "ekg",
    "obraz": {
     "typ": "ekg",
     "k": "blok"
    }
   },
   "emg": {
    "n": "EMG",
    "h": 2,
    "t": "Igła w mięśniu, polecenie „rozluźnić”. Mięsień nie słucha i trajkocze dalej, coraz ciszej.",
    "daje": "emg",
    "obraz": {
     "typ": "emg",
     "k": "miotonia"
    }
   },
   "ach": {
    "n": "Przeciwciała przeciw receptorom acetylocholiny",
    "h": 6,
    "t": "Ujemne.",
    "daje": "ach"
   },
   "dna": {
    "n": "Badanie DNA w kierunku dystrofii miotonicznej",
    "h": 6,
    "t": "Potwierdzona. Dziedziczy się po jednym z rodziców, a w kolejnych pokoleniach często zaczyna się wcześniej.",
    "daje": "dna"
   },
   "tk": {
    "n": "TK głowy",
    "h": 1,
    "t": "Prawidłowe. Kruk pyta, czy głowa kandydata puszcza z opóźnieniem, czy może jednak ręka.",
    "obraz": {
     "typ": "skan",
     "img": "scan_ax_normal",
     "tk": 1
    }
   },
   "zgoda": {
    "n": "Podpisać zgodę na jutrzejsze znieczulenie, bez zmian w planie",
    "h": 1,
    "t": "Podpisane.",
    "szkoda": 1,
    "ryz": {
     "id": "suksametonium",
     "fx": "oddech",
     "t": "Blok przyspiesza termin. Lek zwiotczający, standardowy, taki jak u wszystkich. Mięśnie pana Eryka robią odwrotnie: szczęka zaciska się, klatka sztywnieje. Rurki nie ma jak włożyć, a powietrza jak wtłoczyć."
    }
   }
  },
  "leczenie": [
   {
    "id": "plan",
    "t": "Wstrzymać jutrzejszą operację, aż anestezjolog ułoży osobny plan: bez suksametonium, w cieple, z miejscem na intensywnej terapii",
    "ok": 1,
    "wyj": "Dla tego chorego zwykłe znieczulenie jest groźniejsze niż kamienie. Pęcherzyk może poczekać kilka tygodni."
   },
   {
    "id": "kardio",
    "t": "Kardiolog przed zabiegiem, a potem co rok: Holter, echo serca, decyzja o stymulatorze",
    "ok": 1,
    "wyj": "Zaburzenia przewodzenia nie bolą i nie ostrzegają. Trzeba ich szukać, zanim same dadzą znać."
   },
   {
    "id": "rodz",
    "t": "Poradnia genetyczna dla rodziny, najpierw siostra w ciąży",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Dwa miesiące później. Korytarz oddziału noworodków."
      ],
      [
       "siostra",
       "Urodziła się wiotka. Nie płakała. Wszyscy biegali i nikt nie wiedział, czego szukać."
      ],
      [
       "kruk",
       "A my wiedzieliśmy od dwóch miesięcy, że to rodzinne. I nikomu nie powiedzieliśmy. Zieliński, dokumentacja do neonatologów, natychmiast."
      ],
      [
       "lis",
       "Już ją mają. Mała oddycha sama."
      ],
      [
       "siostra",
       "Ma mocny uścisk. Tak, wiem. Wszyscy to teraz mówią."
      ],
      [
       "tekst",
       "Cała rodzina jest już pod opieką poradni."
      ]
     ]
    },
    "wyj": "U dziecka chorej matki choroba może zacząć się od urodzenia i być ciężka. Położnicy muszą o tym wiedzieć przed porodem."
   },
   {
    "id": "ortezy",
    "t": "Ortezy na opadające stopy, rehabilitacja, ocena oddychania we śnie",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_noc",
     "d": [
      [
       "tekst",
       "Miesiąc później, wieczór po debacie."
      ],
      [
       "pacjent",
       "Potknąłem się na schodach ratusza. Znowu. Tym razem przy kamerach."
      ],
      [
       "kruk",
       "Zajęliśmy się sercem i znieczuleniem, a stopy mu opadają i nikt o tym nie pomyślał."
      ],
      [
       "nowicka",
       "Ortezy będą w piątek. Badanie snu w poniedziałek."
      ],
      [
       "tekst",
       "Skręcona kostka zagoiła się przed wyborami."
      ]
     ]
    },
    "wyj": "Choroby to nie zatrzyma, ale upadki i senność da się zmniejszyć."
   },
   {
    "id": "krocej",
    "t": "Operować jutro, tylko krócej i delikatniej",
    "ok": -1,
    "wyj": "Choroba nie patrzy na zegarek. Groźny jest lek zwiotczający i godziny po wybudzeniu, a nie długość cięcia.",
    "smierc": "Wybudził się i zapadł w sen. Oddech słabł po cichu, już na zwykłej sali. Serce opuściło jedno uderzenie, potem następne."
   },
   {
    "id": "miast",
    "t": "Leki na miastenię, na próbę",
    "ok": -1,
    "wyj": "Przeciwciał nie ma, a mięsień nie męczy się, tylko nie puszcza. Te leki mogą nasilić miotonię."
   },
   {
    "id": "zakaz",
    "t": "Zakaz publicznych wystąpień i podawania ręki przez rok",
    "ok": -1,
    "maly": true,
    "wyj": "Zbędne. Choroba nie szkodzi od ściskania rąk, a człowiek ma swoje życie.",
    "skutek": {
     "img": "epi_korytarz",
     "fx": "cisza",
     "d": [
      [
       "tekst",
       "Tydzień później. Korytarz."
      ],
      [
       "pacjent",
       "Siedzę w domu, jak pan kazał. Mama nosi mi rosół i patrzy, jakbym umierał."
      ],
      [
       "kruk",
       "Kto to panu zalecił? A. My. Odwołuję. Ma pan chorobę mięśni, a nie areszt domowy."
      ],
      [
       "tekst",
       "Zakaz cofnięto. Kampania straciła siedem dni i zyskała zdanie „wracam mocny”."
      ]
     ]
    }
   }
  ],
  "wymaga": [
   "uscisk",
   "ekg"
  ],
  "bed": {
   "uscisk": 1,
   "oczy": {
    "opad": {
     "P": 0.3,
     "L": 0.3
    }
   },
   "polyk": {
    "typ": "kaszel"
   },
   "rys": {
    "sp": {
     "seed": 53
    },
    "zg": {},
    "op": "Rysunek poprawny. Potem pan Eryk oddaje ołówek. Oddaje go. Oddaje. Oddał."
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
   "opony": {
    "kark": 0,
    "kernig": 0,
    "brudz": 0
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Przytomny, uprzejmy, ziewa. Głos lekko nosowy. Na pytanie o rok odpowiada hasłem wyborczym."
   },
   "reka:dlonP": "Siła palców słaba, barki mocne. Zwykle słabną najpierw barki. Tu jest odwrotnie.",
   "reka:dlonL": "Siła palców słaba, barki mocne.",
   "mlotek:kolanoP": "Odruch kolanowy słaby, ale jest.",
   "mlotek:kolanoL": "Odruch kolanowy słaby, ale jest.",
   "steto:klatka": "Serce wolne, miarowe. Wolniejsze, niż wypada w kampanii.",
   "reka:glowa": "Skronie zapadnięte, mięśnie żucia cienkie. Bez gorączki."
  },
  "bedmap": {
   "Uścisk dłoni": {
    "opóźnione": "uscisk"
   },
   "Ruchy gałek": {
    "bez męczliwości": "powieki"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "miastenia",
    "t": "Opadające powieki, słabość, zmęczenie. Miastenia, podręcznikowa.",
    "spr": "Czy powieki męczą się z minuty na minutę. I przeciwciała.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "porazenie_strzalkowego",
    "t": "Na debatach siedzi z nogą na nodze. Ucisnął sobie nerw i się potyka. Załatwione przed obiadem.",
    "spr": "Czy nerw w nodze wyjaśnia rękę na klamce.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "sla",
    "t": "Chudną dłonie, opadają stopy, trudno mu mówić. Nie chcę wypowiadać tej nazwy.",
    "spr": "EMG. I od kiedy to naprawdę trwa.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "zapalenie_miesni",
    "t": "Słabe mięśnie bez zaburzeń czucia. Może to zapalenie mięśni?",
    "spr": "Które mięśnie słabną. Tam zwykle barki i biodra, a on ma słabe palce.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "tezec",
    "t": "Szczęka, ręka, wszystko się zaciska. Kosił trawę do spotu wyborczego, mógł się skaleczyć!",
    "spr": "Spytać matkę o szkołę. Tężec nie chodzi do podstawówki.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "dystrofia_miotoniczna",
    "t": "Mięsień zaciska się dobrze, tylko nie umie skończyć. A matka ma zaćmę i ten sam uścisk.",
    "spr": "Uścisk, EKG i telefon do anestezjologa. W odwrotnej kolejności.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "obwod",
    "zlacze"
   ],
   "co": [
    "geny"
   ],
   "pilne": [
    "natychmiast",
    "dzis"
   ],
   "wsk": {
    "gdzie": "Głowa pracuje, czucie jest. Rozkaz „puść” dochodzi. Nie wykonuje go sam wykonawca. Czyli kto?",
    "co": "Dziadek, matka, syn, a teraz szczotka do włosów siostry. Zarazek tak nie dziedziczy.",
    "pilne": "Choroba trwa trzydzieści lat i poczeka. Blok operacyjny o ósmej nie poczeka."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "klamka"
    ],
    "t": "Drzwi do windy zacinają się na Zielińskim. Trzymają, trzymają i nagle puszczają. Zieliński mówi, że to mechanizm.",
    "m": "Zacisnąć umie, rozluźnić nie. I nie chodzi tylko o rękę. Serce to też mięsień. Zróbcie mu EKG, zanim ktoś go uśpi."
   },
   {
    "wym": [
     "uscisk",
     "jutro"
    ],
    "t": "Na tablicy bloku ktoś dopisał kredą: „Mocny, 8:00, standard”. Kruk ściera ostatnie słowo rękawem.",
    "m": "Jutro o ósmej dostanie zwykłe znieczulenie. Przy tej chorobie zwykły lek na zwiotczenie może mu zacisnąć szczęki. Kto dzwoni na blok?"
   }
  ],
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
  "nagly": {
   "n": "omdlenie, serce zwalnia",
   "po": 4,
   "fx": "zapasc",
   "mon": {
    "hr": 28,
    "spo2": 90
   },
   "zrodlo": "https://www.mda.org/disease/myotonic-dystrophy/medical-management/adult-dm1-dm2-juvenile-dm1",
   "t": "Pan Eryk zaczyna zdanie o drogach gminnych i nie kończy. Monitor liczy coraz wolniej. Trzydzieści. Dwadzieścia osiem.",
   "op": [
    {
     "t": "Położyć płasko, wezwać zespół reanimacyjny i przygotować stymulację serca",
     "ok": 1,
     "wyj": "Elektrody na klatce, impuls, kolejny. Serce łapie rytm. „…oraz chodniki”, kończy pan Eryk."
    },
    {
     "t": "Posadzić i podać kawę, przysnął jak na wiecu",
     "ok": -1,
     "wyj": "To nie sen. Mózg nie dostaje krwi, a na siedząco dostaje jej jeszcze mniej."
    },
    {
     "t": "Ścisnąć go za rękę i mówić głośno",
     "ok": 0,
     "wyj": "Ściska z wzajemnością. Tętno dalej spada."
    },
    {
     "t": "Poczekać na kardiologa, będzie po obchodzie",
     "ok": 0,
     "wyj": "Obchód trwa godzinę. Serce tyle nie poczeka."
    }
   ],
   "dalej": "Tętno zero. Raz uderzyło. Zero.",
   "dobrze": "Tak wygląda blok przewodzenia. Dziadek miał go w fotelu, a nikt nie patrzył na monitor.",
   "zle": "Serce wróciło późno."
  },
  "zwloka": {
   "od": 2,
   "t": "Blok operacyjny dzwoni drugi raz. Pana Eryka ubrano już w zieloną koszulę.",
   "smierc": "Nikt nie odwołał operacji. O ósmej podano standardowe znieczulenie. Konsultacja leżała na biurku, niedokończona."
  },
  "epilog": {
   "dobry": "Pęcherzyk wycięto po sześciu tygodniach, w ciepłej sali, bez zakazanego leku, z miejscem na intensywnej terapii. Pan Eryk ma stymulator, ortezy i dwanaście głosów przewagi. Córka Nadii urodziła się w szpitalu, w którym wszyscy wiedzieli, na co czekają.",
   "zly": "Operacja odbyła się w terminie. Pan Eryk trzy tygodnie oddychał z respiratorem. Wybory wygrał ktoś, kto umiał puszczać.",
   "smierc": "Plakaty wisiały jeszcze miesiąc. „Mocny uścisk”. Nikt nie chciał ich zdejmować."
  },
  "sceny": {
   "dobry": {
    "img": "epi_myo",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Wiosna. Rynek, zaprzysiężenie."
     ],
     [
      "kruk",
      "Gratuluję, panie burmistrzu. Ręki nie podam."
     ],
     [
      "pacjent",
      "Dziękuję. Powiedziałem o tym ludziom, przed wyborami. Że zasypiam i że długo trzymam. I tak zagłosowali."
     ],
     [
      "siostra",
      "To jest Mela. Przy porodzie czekało trzech lekarzy i każdy wiedział, na co patrzeć."
     ],
     [
      "matka",
      "Byłam u kardiologa. Zapytał o rodzinę i powiedziałam mu wszystko."
     ],
     [
      "kruk",
      "Uratował pana anestezjolog, który zauważył zwykłe powitanie. Napisał: „pewnie nic, ale nie zasnę”."
     ],
     [
      "pacjent",
      "Wiem. Był pierwszą osobą, do której zadzwoniłem."
     ]
    ]
   },
   "zly": {
    "img": "epi_oiom",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Intensywna terapia, trzeci tydzień."
     ],
     [
      "siostra",
      "Trzyma mnie za rękę. Nie wiem, czy chce, czy nie może puścić."
     ],
     [
      "matka",
      "Pytali mnie. A ja powiedziałam, że u nas wszyscy zdrowi."
     ],
     [
      "kruk",
      "Pani mogła nie wiedzieć. My wiedzieliśmy od pierwszego uścisku ręki."
     ]
    ]
   },
   "smierc": {
    "img": "epi_puste",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Pusta sala. Na poręczy łóżka kotylion."
     ],
     [
      "siostra",
      "Powiedzieli, że to mały zabieg."
     ],
     [
      "kruk",
      "Bo był mały. Niebezpieczne było znieczulenie. Jeden lekarz to przeczuł i poprosił nas o pomoc. A my nie zdążyliśmy."
     ],
     [
      "tekst",
      "Kruk otwiera szufladę pod termosem i dopisuje nazwisko."
     ]
    ]
   }
  }
 },
 "fnd": {
  "id": "fnd",
  "tytul": "Noga, która zapomniała",
  "sub": "listonoszka nie chodzi, badania są prawidłowe, a w karcie ktoś napisał „symuluje”",
  "dz": "zaburzenia_czynnosciowe",
  "poziom": 2,
  "pacjent": {
   "n": "Oliwia Skoczna",
   "wiek": 29,
   "img": "er_fnd"
  },
  "intro": "Piątek, przed południem. Oliwia Skoczna (29 lat), listonoszka. Trzy tygodnie temu wywróciła się na rowerze i stłukła biodro. Od tamtej pory lewa noga nie rusza. Trzy szpitale, trzy wypisy. W ostatnim jedno słowo: „symulacja”.",
  "kruk": "Kruk czyta wypis na głos, dochodzi do słowa „symulacja” i wyjmuje długopis. Skreśla je starannie, dwa razy. Kruk: „»Symulacja«. Skreślam to słowo. Pani noga naprawdę nie rusza, pani Oliwio. I sprawdzimy dlaczego. Przy pani, nie za drzwiami.”",
  "dowody": {
   "noga": {
    "t": "Lewa noga nie słucha od upadku z roweru",
    "src": "objaw",
    "obj": "niedowlad_nog",
    "start": true,
    "za": [
     "zaburzenia_czynnosciowe",
     "ucisk_rdzenia",
     "udar_tetniczy",
     "rwa_kulszowa",
     "porazenie_strzalkowego"
    ]
   },
   "biodro": {
    "t": "Trzy tygodnie temu stłuczone biodro, bez złamania",
    "src": "objaw",
    "start": true,
    "za": [
     "zaburzenia_czynnosciowe",
     "ucisk_rdzenia",
     "rwa_kulszowa"
    ]
   },
   "karta": {
    "t": "W karcie z poprzedniego szpitala: „symulacja”",
    "src": "dokumentacja",
    "start": true
   },
   "strach": {
    "t": "Po upadku przez minutę myślała, że nie czuje nóg",
    "src": "rozmowa: pacjentka",
    "za": [
     "zaburzenia_czynnosciowe"
    ]
   },
   "bol": {
    "t": "Ból nie schodzi z pleców do stopy, siedział tylko w biodrze i minął",
    "src": "rozmowa: pacjentka",
    "pr": [
     "rwa_kulszowa"
    ]
   },
   "kot": {
    "t": "Gdy kot wyskoczył na poręcz balkonu, zrobiła cztery kroki, zanim zdążyła o tym pomyśleć",
    "src": "rozmowa: partner",
    "obj": "niezgodnosc_objawow",
    "za": [
     "zaburzenia_czynnosciowe"
    ],
    "pr": [
     "udar_tetniczy",
     "ucisk_rdzenia",
     "porazenie_strzalkowego"
    ]
   },
   "mata": {
    "t": "Na macie do tańca, przy muzyce, lewa stopa trafia w strzałki",
    "src": "wizyta: mieszkanie",
    "obj": "niezgodnosc_objawow",
    "za": [
     "zaburzenia_czynnosciowe"
    ],
    "pr": [
     "ucisk_rdzenia",
     "porazenie_strzalkowego"
    ]
   },
   "but": {
    "t": "Lewy but starty na czubku: noga jedzie po ziemi jak wózek bez kółka",
    "src": "obserwacja Kruka",
    "za": [
     "zaburzenia_czynnosciowe",
     "porazenie_strzalkowego"
    ]
   },
   "hoover": {
    "t": "Objaw Hoovera: „bezwładna” noga naciska z pełną siłą, gdy Oliwia unosi drugą",
    "src": "badanie przy łóżku",
    "za": [
     "zaburzenia_czynnosciowe"
    ],
    "pr": [
     "udar_tetniczy",
     "ucisk_rdzenia",
     "stwardnienie_rozsiane",
     "rwa_kulszowa",
     "porazenie_strzalkowego"
    ]
   },
   "odruchy": {
    "t": "Odruchy w obu nogach takie same",
    "src": "badanie przy łóżku",
    "za": [
     "zaburzenia_czynnosciowe"
    ],
    "pr": [
     "ucisk_rdzenia",
     "udar_tetniczy",
     "rwa_kulszowa"
    ]
   },
   "chod": {
    "t": "Ciągnie nogę za sobą po podłodze, nie zatacza nią półkola",
    "src": "badanie przy łóżku",
    "za": [
     "zaburzenia_czynnosciowe"
    ],
    "pr": [
     "udar_tetniczy"
    ]
   },
   "stare": {
    "t": "Dwa poprzednie rezonanse, głowy i kręgosłupa, obejrzane na nowo: czyste",
    "src": "obrazowanie",
    "pr": [
     "ucisk_rdzenia",
     "stwardnienie_rozsiane",
     "udar_tetniczy"
    ]
   },
   "emg": {
    "t": "Nerw strzałkowy przewodzi prawidłowo",
    "src": "badanie elektrofizjologiczne",
    "pr": [
     "porazenie_strzalkowego",
     "rwa_kulszowa"
    ]
   },
   "grot": {
    "t": "Doktor Grot badała ją cztery minuty i nie sprawdziła objawu Hoovera",
    "src": "rozmowa: doktor Grot"
   }
  },
  "osoby": {
   "pacjentka": {
    "n": "Oliwia Skoczna",
    "rola": "pacjentka, 29 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Zanim pan zapyta: nie, nie udaję. Trzy szpitale mnie o to pytały. Każdy innymi słowami.",
      "op": [
       {
        "t": "Proszę opowiedzieć o wypadku.",
        "do": "jak"
       },
       {
        "t": "Boli panią coś teraz?",
        "do": "bol"
       },
       {
        "t": "Jak wyglądają teraz pani dni?",
        "do": "praca"
       }
      ]
     },
     "jak": {
      "t": "Wyskoczył pies i przeleciałam przez kierownicę. Leżałam na jezdni i nie czułam nóg. Obu. Słyszałam samochody. Pomyślałam, że tak już będzie.",
      "op": [
       {
        "t": "A potem? Co z lewą nogą?",
        "do": "lewa"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "strach"
     },
     "lewa": {
      "t": "Wróciła, obie wróciły. A w szpitalu spojrzałam na lewą i kazałam jej się ruszyć. I nic. Jakby to nie była moja noga.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "bol": {
      "t": "Nie. Biodro bolało z tydzień i przeszło. Plecy nie, w stopę nie strzela. Wolałabym, żeby bolało. Wtedy by mi uwierzyli.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "bol"
     },
     "praca": {
      "t": "Siedzę przy oknie. O dziewiątej widzę, jak ktoś inny idzie moją trasą. Sto osiemdziesiąt skrzynek. Ludzie pytają, gdzie jestem, a ja nie wiem, co mają im mówić.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "hoover": {
      "t": "Zaraz. Ona nacisnęła? (patrzy na nogę) Ja tego nie zrobiłam. To znaczy… zrobiłam. Ona działa?"
     },
     "kot": {
      "t": "Wiktor panu powiedział. Cztery kroki. Prosiłam go, żeby nikomu nie mówił. Wiem, jak to wygląda."
     },
     "karta": {
      "t": "Przeczytałam to w tramwaju. Schowałam kartkę do torby, jakby ktoś mógł zobaczyć."
     }
    },
    "domysl": "Nie wiem. Czasem w nocy myślę, że może oni mają rację. Że kłamię i sama o tym nie wiem."
   },
   "partner": {
    "n": "Wiktor Wolny",
    "rola": "partner, 33 lata",
    "start": "s",
    "w": {
     "s": {
      "t": "Znoszę ją i wnoszę, trzecie piętro, codziennie. Nie skarżę się. Ale jak ktoś jeszcze raz jej powie, że udaje, to wychodzimy.",
      "op": [
       {
        "t": "Czy ta noga choć raz się ruszyła?",
        "do": "kot"
       },
       {
        "t": "Jaka była przed wypadkiem?",
        "do": "przed"
       }
      ]
     },
     "kot": {
      "t": "Raz. (zerka na drzwi) Kot wskoczył na poręcz balkonu i ona była przy nim pierwsza. Cztery kroki. Potem spojrzała w dół i noga się pod nią ugięła.",
      "op": [
       {
        "t": "Dlaczego nikomu pan o tym nie powiedział?",
        "do": "mowic"
       },
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "kot"
     },
     "mowic": {
      "t": "Bo wiem, co by napisali. A ja widziałem jej twarz. Ona się tego przestraszyła bardziej niż ja.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "przed": {
      "t": "Ciągle w ruchu. Tańczyła, jak zmywała naczynia. Teraz siedzi tak cicho, że zapominam, że jest w domu.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "mata": {
      "t": "Puściłem muzykę, żeby jej było weselej. Siedziała na kanapie i ta stopa zaczęła wybijać rytm. Wyłączyłem. Bałem się, że zauważy."
     },
     "hoover": {
      "t": "Czyli ta noga jest zdrowa? I ona nie kłamie? Jedno i drugie naraz?"
     },
     "karta": {
      "t": "Kto to podpisał? Ona po tym słowie przestała ćwiczyć. Powiedziała, że skoro lekarz tak pisze…"
     }
    },
    "domysl": "Nie wiem. Ja jej po prostu wierzę. Ktoś musi."
   },
   "lekarka": {
    "n": "Edyta Grot",
    "rola": "neurolog z poprzedniego szpitala, przez telefon, 50 lat",
    "start": "s",
    "w": {
     "s": {
      "t": "Skoczna, pamiętam. Rezonanse czyste, nerwy w porządku, a nie chodzi. Czego państwo ode mnie oczekują?",
      "op": [
       {
        "t": "Jak wyglądało badanie?",
        "do": "badala"
       },
       {
        "t": "Skąd słowo „symulacja”?",
        "do": "slowo"
       },
       {
        "t": "Przyśle nam pani zdjęcia?",
        "do": "zdjecia"
       }
      ]
     },
     "badala": {
      "t": "Poprosiłam, żeby uniosła nogę. Nie uniosła. Miałam cztery minuty, a za drzwiami czekał udar.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ],
      "daje": "grot"
     },
     "slowo": {
      "t": "Bo nie wiedziałam, co wpisać. A łatwiej napisać, że to jej wina, niż że nie wiem.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     },
     "zdjecia": {
      "t": "Dziś wyślę. Oba rezonanse są dobrej jakości. Mam nadzieję, że znajdą państwo więcej niż ja.",
      "op": [
       {
        "t": "Wróćmy do początku.",
        "do": "s"
       }
      ]
     }
    },
    "przedstaw": {
     "hoover": {
      "t": "Nie sprawdziłam tego. To trwa pół minuty. Miałam cztery.",
      "daje": "grot"
     },
     "kot": {
      "t": "Czyli chodzi, kiedy o tym nie myśli. Dwadzieścia lat uważałam, że to dowód na kłamstwo."
     },
     "stare": {
      "t": "Czyste, tak. Napisałam „bez zmian” i na tym skończyłam. A ona dalej nie chodziła."
     }
    },
    "domysl": "Nie wiem. Mam pełną poczekalnię. Proszę zapytać ją. Ja nie zapytałam."
   }
  },
  "zblizenie": {
   "n": "Buty listonoszki",
   "img": "close_fnd",
   "w": [
    106,
    56,
    19
   ],
   "t0": "Dobre buty, służbowe. Zespół mówi, że zwykłe. Kruk ustawia je obok siebie.",
   "t": "Lewy czubek starty do jasnej skóry, prawy jak nowy. „Kto udaje, ten oszczędza buty”, mówi Kruk. „Ona ciągnie tę nogę także wtedy, gdy nikt nie patrzy.”",
   "daje": "but"
  },
  "wizyta": {
   "n": "Mieszkanie na trzecim piętrze",
   "img": "scene_fnd",
   "hit": "scene_fnd",
   "h": 2,
   "t": "Dwa pokoje, jeden rower, jeden kot. Wiktor przeprasza za wózek, jakby to był gość. Kliknij w to, co chcesz obejrzeć.",
   "strefy": {
    "kask": {
     "n": "kask",
     "t": "Pęknięty z lewej strony. Zrobił swoje. Głowa cała."
    },
    "rower": {
     "n": "rower",
     "t": "Kierownica wyprostowana, łańcuch nasmarowany. Wiktor robi to co niedzielę. „Żeby na nią czekał”, mówi."
    },
    "balkon": {
     "n": "drzwi balkonowe",
     "t": "Od kanapy do poręczy dokładnie cztery kroki. Kruk je odmierza, liczy na głos i nic więcej nie mówi.",
     "daje": "kot"
    },
    "medale": {
     "n": "medale",
     "t": "Bieg listonoszy, trzy lata z rzędu. Na ostatnim zdjęciu Oliwia przeskakuje nad psem."
    },
    "lustro": {
     "n": "lustro",
     "t": "Zasłaniała je kocem. Wiktor mówi, że nie może patrzeć na tę nogę. A noga działa najlepiej właśnie wtedy, gdy nikt na nią nie patrzy."
    },
    "stolik": {
     "n": "stolik z papierami",
     "t": "Trzy wypisy. Pierwszy: „obserwacja”. Drugi: „bez odchyleń”. Trzeci: „symulacja”. Nikt nie napisał, co jej jest."
    },
    "mata": {
     "n": "mata do tańca",
     "t": "Wiktor włącza muzykę. Oliwia siedzi, śmieje się z czegoś i lewa stopa sama trafia w strzałkę. Raz, drugi. Potem ona patrzy w dół i koniec.",
     "daje": "mata"
    },
    "wozek": {
     "n": "wózek",
     "t": "Wypożyczony na miesiąc. Na oparciu wisi torba listonoszki. Pusta."
    },
    "kot": {
     "n": "kot",
     "t": "Nazywa się Polecony. Śpi. Nie poczuwa się do niczego."
    },
    "buty": {
     "n": "buty przy drzwiach",
     "t": "Do biegania. Czyste od trzech tygodni."
    }
   }
  },
  "dni": {
   "2": {
    "t": "Sobota. Oliwia pyta pielęgniarkę, czy też myśli, że ona udaje. Pielęgniarka mówi, że nie. Oliwia nie wierzy."
   }
  },
  "zlecenia": {
   "stare": {
    "n": "Sprowadzić i obejrzeć oba stare rezonanse",
    "h": 1,
    "t": "Głowa i cały kręgosłup, dobra jakość, świeżo po wypadku. Obejrzane obraz po obrazie: rdzeń wolny, mózg czysty. Powtarzać nie ma czego.",
    "daje": "stare",
    "obraz": {
     "typ": "skan",
     "img": "scan_mr_brain"
    }
   },
   "emg": {
    "n": "Przewodnictwo nerwu strzałkowego",
    "h": 2,
    "t": "Prawidłowe. Kabel cały, prąd dochodzi.",
    "daje": "emg",
    "obraz": {
     "typ": "emg",
     "k": "norma"
    }
   },
   "mr3": {
    "n": "Trzeci rezonans, na wszelki wypadek",
    "h": 2,
    "t": "Zrobione.",
    "szkoda": 1,
    "ryz": {
     "id": "kolejne_badania",
     "zanim": [],
     "fx": "telefon",
     "t": "Rezonans pokazuje drobną torbielkę bez żadnego znaczenia. Oliwia czyta słowo „torbiel” o drugiej w nocy, w telefonie. Rano nie rusza też prawą nogą."
    }
   },
   "krew": {
    "n": "Morfologia, elektrolity, kinaza kreatynowa",
    "h": 1,
    "t": "W normie. Kruk pyta, czy krew też posądzamy o symulację."
   }
  },
  "leczenie": [
   {
    "id": "nazwa",
    "t": "Nazwać rozpoznanie wprost i pokazać Oliwii objaw Hoovera na jej własnej nodze",
    "ok": 1,
    "wyj": "To zaburzenie czynnościowe. Nic nie jest uszkodzone, zawodzi sterowanie. Kto zobaczy, że noga działa, ten ma od czego zacząć."
   },
   {
    "id": "fizjo",
    "t": "Fizjoterapia, która uczy ruchu bez patrzenia na nogę",
    "ok": 1,
    "wyj": "Rytm, muzyka, chód tyłem. Uwaga idzie gdzie indziej, a noga robi swoje. Ćwiczenia siłowe nie są tu potrzebne, siła jest."
   },
   {
    "id": "jeden",
    "t": "Jeden lekarz prowadzący i umówiona kontrola",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_korytarz",
     "d": [
      [
       "tekst",
       "Dwa miesiące później. Izba przyjęć, inna zmiana."
      ],
      [
       "pacjentka",
       "Noga chodzi. Ale wczoraj zadrżała i spanikowałam. Nie wiedziałam, do kogo dzwonić, to przyjechałam."
      ],
      [
       "kruk",
       "I nowy lekarz zleca pani czwarty rezonans. Bo wypisaliśmy panią i nie powiedzieliśmy, kto się panią dalej zajmie."
      ],
      [
       "nowicka",
       "Mój numer. Kontrola co miesiąc. I dzwonić przed paniką, nie po."
      ],
      [
       "tekst",
       "Czwartego rezonansu nie zrobiono. Drżenie minęło w windzie."
      ]
     ]
    },
    "wyj": "Kolejny szpital zacznie od zera. Umówiona wizyta mówi: nie odsyłamy pani."
   },
   {
    "id": "cbt",
    "t": "Psychoterapia poznawczo-behawioralna, jeśli Oliwia zechce",
    "ok": 1,
    "pom": true,
    "brak": {
     "img": "epi_noc",
     "d": [
      [
       "tekst",
       "Miesiąc później, wieczór."
      ],
      [
       "partner",
       "Chodzi. Ale na rower nie wsiądzie. Mówi, że słyszy tamtego psa."
      ],
      [
       "kruk",
       "Zajęliśmy się nogą. O strach po wypadku nikt nie zapytał."
      ],
      [
       "lis",
       "Znam kogoś, kto się na tym zna. Pierwsza wizyta w środę."
      ],
      [
       "tekst",
       "Po sześciu spotkaniach Oliwia objechała kwartał. Pies szczekał. Pojechała dalej."
      ]
     ]
    },
    "wyj": "Nie dlatego, że to „nerwy”. Pomaga przerwać krąg: lęk, sprawdzanie, zacięcie."
   },
   {
    "id": "nic",
    "t": "Powiedzieć, że badania są dobre i nic jej nie jest",
    "ok": -1,
    "wyj": "Nie chodzi od trzech tygodni. „Nic pani nie jest” znaczy dla niej tyle co „nie wierzymy pani”."
   },
   {
    "id": "steryd",
    "t": "Steryd dożylnie, na próbę",
    "ok": -1,
    "wyj": "Zapalenia nie ma. Są za to skutki uboczne i nowy powód, żeby myśleć, że coś się tam jednak pali."
   }
  ],
  "wymaga": [
   "hoover",
   "stare"
  ],
  "bed": {
   "hoover": "L",
   "mozdzek": {
    "chod": "wleczony",
    "strona": "L"
   },
   "rys": {
    "sp": {
     "seed": 71
    },
    "zg": {},
    "op": "Spirala i zegar bez zarzutu. Na środku zegara Oliwia dorysowała kopertę."
   },
   "lp": {
    "masa": false,
    "cisnienie": "prawidłowe",
    "plyn": "przejrzysty i bezbarwny",
    "upust": false
   },
   "opony": {
    "kark": 0,
    "kernig": 0,
    "brudz": 0
   }
  },
  "exam": {
   "glos:glowa": {
    "t": "Przytomna, rzeczowa, zmęczona tłumaczeniem się."
   },
   "reka:dlonP": "Siła i zręczność prawidłowe.",
   "reka:dlonL": "Siła i zręczność prawidłowe.",
   "mlotek:kolanoP": "Odruch kolanowy prawidłowy.",
   "mlotek:kolanoL": {
    "t": "Odruch kolanowy żwawy, taki sam jak po prawej. Uszkodzony nerw albo rdzeń tak nie odpowiada.",
    "daje": "odruchy"
   },
   "steto:klatka": "Serce szybkie z nerwów, miarowe. Płuca czyste.",
   "reka:glowa": "Bez gorączki, bez guzów i bez obrażeń."
  },
  "bedmap": {
   "Objaw Hoovera": {
    "dodatni": "hoover"
   },
   "Chód": {
    "po podłodze": "chod"
   }
  },
  "odprawa": [
   {
    "kto": "nowicka",
    "h": "ucisk_rdzenia",
    "t": "Upadek i noga bez władzy. Zanim cokolwiek innego: rdzeń. Tego nie wolno przeoczyć.",
    "spr": "Stare rezonanse i odruchy. Potem mogę spać.",
    "etap": 1
   },
   {
    "kto": "zielinski",
    "h": "porazenie_strzalkowego",
    "t": "Uderzyła bokiem kolana o ramę. Nerw strzałkowy, stopa opada, but się ściera. Widziałem to u kolarza.",
    "spr": "Przewodnictwo. Kolarz nie ruszał stopą, ale biodrem tak.",
    "etap": 1
   },
   {
    "kto": "lis",
    "h": "stwardnienie_rozsiane",
    "t": "Młoda kobieta i nagle noga. Pierwszy rzut może tak wyglądać.",
    "spr": "Rezonans głowy. On już jest, tylko trzeba go obejrzeć.",
    "etap": 1
   },
   {
    "kto": "nowicka",
    "h": "udar_tetniczy",
    "t": "Uraz szyi, rozwarstwienie, udar. Dwadzieścia dziewięć lat przed tym nie chroni.",
    "spr": "Chód. Po udarze noga zatacza półkole.",
    "etap": 2
   },
   {
    "kto": "zielinski",
    "h": "rwa_kulszowa",
    "t": "Biodro, plecy, noga. Moja ciotka z rwą też nie wstawała. Do obiadu.",
    "spr": "Zapytać, czy strzela w stopę. Ciotce strzelało.",
    "etap": 2
   },
   {
    "kto": "lis",
    "h": "zaburzenia_czynnosciowe",
    "t": "Noga działa, gdy ona o niej nie myśli. To nie jest kłamstwo. To jest rozpoznanie i ma swoje objawy.",
    "spr": "Objaw Hoovera. Pokazać jej, nie tylko sobie.",
    "etap": 2
   }
  ],
  "lok": {
   "gdzie": [
    "mozg"
   ],
   "co": [
    "dzialanie"
   ],
   "pilne": [
    "dzis",
    "planowo"
   ],
   "wsk": {
    "gdzie": "Odruch jest, nerw przewodzi, rdzeń wolny. Noga rusza się do kota i do muzyki, a na rozkaz nie. Kto wydaje rozkazy?",
    "co": "Nic nie krwawi, nic nie uciska, nic się nie pali. Sprzęt sprawny. Co jeszcze może się zepsuć w dobrej maszynie?",
    "pilne": "Życiu nic nie grozi. Ale każdy tydzień z etykietą „symuluje” robi z niej chorą na zawsze."
   }
  },
  "przeblyski": [
   {
    "wym": [
     "kot"
    ],
    "t": "Zieliński nagle zapomina PIN do ekspresu, którego używa od lat. Odwraca się, rozmawia o meczu, a palce same wpisują kod.",
    "m": "Kiedy na nogę patrzy, noga ani drgnie. Kiedy o niej zapomni, noga działa. Zajmijcie czymś jej uwagę i sprawdźcie siłę jeszcze raz."
   },
   {
    "wym": [
     "karta"
    ],
    "t": "Kruk zbiera ze stołu trzy wypisy, układa jeden na drugim i patrzy pod światło. „Trzy warstwy papieru i ani jednego rozpoznania”.",
    "m": "Trzy wypisy i w każdym lista tego, czego nie ma. A ta choroba ma własny objaw, który można pokazać. Gołą ręką, w pół minuty. I jej też go pokażcie."
   }
  ],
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
  "niesmiertelny": true,
  "nagly": {
   "n": "napad czynnościowy",
   "po": 4,
   "fx": "drgawki",
   "mon": {
    "hr": 112,
    "spo2": 98
   },
   "zrodlo": "https://neurosymptoms.org/en/symptoms/fnd-symptoms/functional-dissociative-seizures/",
   "skutek": "trwale",
   "t": "Zza zasłony słychać: „to ta, co udaje”. Oliwia zamyka oczy i zaczyna się trząść. Głowa rzuca się na boki, powieki są mocno zaciśnięte. Mija druga minuta. Saturacja 98.",
   "op": [
    {
     "t": "Zostać przy niej, chronić przed urazem, mówić spokojnie, obserwować oddech i saturację",
     "ok": 1,
     "wyj": "Głos Lis, cichy i równy. Drżenie słabnie, przychodzą łzy, potem oddech. Nikt jej niczego nie podał."
    },
    {
     "t": "Lek przerywający napad, potem drugi, potem rurka i respirator",
     "ok": -1,
     "wyj": "To nie padaczka i leki na nią nie działają. Mogą za to zatrzymać oddech, który do tej pory był dobry."
    },
    {
     "t": "Powiedzieć stanowczo, żeby przestała",
     "ok": -1,
     "wyj": "Nie robi tego celowo. Trzęsie się mocniej."
    },
    {
     "t": "Przytrzymać ją z całej siły",
     "ok": 0,
     "wyj": "Pod uciskiem drżenie rośnie. Zostają siniaki."
    }
   ],
   "dalej": "Trzęsie się dalej. Oddycha dobrze, ale jest przerażona.",
   "dobrze": "Oczy zaciśnięte, głowa na boki, saturacja dobra. To napad, tylko innego rodzaju, i też jest prawdziwy.",
   "zle": "Napad minął sam. Zaufanie nie wróci tak łatwo."
  },
  "zwloka": {
   "od": 4,
   "t": "Oliwia pyta, czy może wypisać się na własne żądanie. Mówi, że czwarte „nic pani nie jest” usłyszy już w domu."
  },
  "epilog": {
   "dobry": "Najpierw chodziła tyłem, bo tyłem noga nie pamiętała, że nie umie. Potem do muzyki, potem po pocztę. Po dziesięciu tygodniach wróciła do swojego rejonu. Doktor Grot sprawdza teraz objaw Hoovera u każdego. Trwa to pół minuty.",
   "zly": "Czwarty wypis, czwarty raz bez rozpoznania. Wózek przestał być wypożyczony. Rower Wiktor oddał sąsiadce."
  },
  "sceny": {
   "dobry": {
    "img": "epi_fnd",
    "fx": "kurz",
    "d": [
     [
      "tekst",
      "Maj. Ulica, siódma rano."
     ],
     [
      "pacjentka",
      "Dzień dobry, docencie. Polecony. Pierwszy tydzień na trasie."
     ],
     [
      "kruk",
      "Od kogo?"
     ],
     [
      "pacjentka",
      "Od doktor Grot. Do mnie też napisała. Przeprosiła. Jednym zdaniem, ale przeprosiła."
     ],
     [
      "partner",
      "Wczoraj zmywała naczynia i tańczyła. Stałem w drzwiach i nic nie mówiłem, żeby nie przestała."
     ],
     [
      "kruk",
      "A noga?"
     ],
     [
      "pacjentka",
      "Nie wiem. Nie myślałam o niej dzisiaj."
     ],
     [
      "kruk",
      "To mi wystarczy."
     ]
    ]
   },
   "zly": {
    "img": "epi_korytarz",
    "fx": "cisza",
    "d": [
     [
      "tekst",
      "Rok później. Korytarz, komisja orzecznicza."
     ],
     [
      "pacjentka",
      "Pytali, czy na pewno nie mogę. Powiedziałam, że już sama nie wiem."
     ],
     [
      "partner",
      "Noszę ją na trzecie. Przyzwyczaiłem się. I to jest najgorsze."
     ],
     [
      "kruk",
      "Mogliśmy jej pokazać, że ta noga działa. Pół minuty. Nikt tego nie zrobił, więc uwierzyła, że nie działa."
     ]
    ]
   }
  }
 }
};
