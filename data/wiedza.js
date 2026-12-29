/* Etap 19: dzialy encyklopedii (anatomia, badania, leki) i wyklady na grupy chorob.
   HASLA: id, dzial, nazwa, t, sekcje [[naglowek, tekst|lista]], zob [nazwy hasel], zrodla.
   WYKLADY_GRUP: id, grupa (jak w choroby.js), who (prof|rad|vas), t, fig (drawFig w index.html), choroby, hasla, sl, zrodla.
   Bez dawek. Wartosci JSON, bez skladni JS, zeby czytal je tools/arkusz_chorob.py. */
window.HASLA = [
 {
  "id": "a_unaczynienie",
  "dzial": "Anatomia",
  "nazwa": "Unaczynienie mózgu",
  "t": "Mózg zasilają dwa układy: przedni z tętnic szyjnych wewnętrznych i tylny z tętnic kręgowych oraz podstawnej. Łączy je koło tętnicze Willisa.",
  "sekcje": [
   [
    "TĘTNICE I ICH OBJAWY",
    [
     "Tętnica przednia: przyśrodkowa część płatów czołowych i ciemieniowych, więc niedowład nogi i apatia",
     "Tętnica środkowa: boczna powierzchnia półkuli, więc niedowład twarzy i ręki, afazja lub zaniedbywanie strony",
     "Tętnica tylna: płat potyliczny i przyśrodkowa część skroniowego, więc ubytek połowy pola widzenia i zaburzenia pamięci",
     "Układ kręgowo-podstawny: pień i móżdżek, więc zawroty, dwojenie, dyzartria i objawy skrzyżowane"
    ]
   ],
   [
    "PO CO TO WIEDZIEĆ",
    "Zawał tętniczy trzyma się granic jednej tętnicy. Zmiana, która te granice przekracza, każe myśleć o zakrzepicy żylnej, zapaleniu albo guzie."
   ]
  ],
  "zob": [
   "Udar niedokrwienny",
   "Udar pnia mózgu",
   "Krwotok podpajęczynówkowy",
   "Zakrzepica żył i zatok żylnych mózgu"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Stroke",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/overview-of-stroke",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Ischemic Stroke",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_nerwy",
  "dzial": "Anatomia",
  "nazwa": "Nerwy czaszkowe",
  "t": "Dwanaście par nerwów. Objaw z nerwu czaszkowego i niedowład kończyn po przeciwnej stronie wskazują na pień mózgu.",
  "sekcje": [
   [
    "OD I DO XII",
    [
     "I węch",
     "II wzrok",
     "III powieka, źrenica i większość ruchów oka",
     "IV patrzenie w dół do nosa",
     "V czucie twarzy i żucie",
     "VI odwodzenie oka",
     "VII mimika i smak",
     "VIII słuch i równowaga",
     "IX i X połykanie, głos, odruch gardłowy",
     "XI obrót głowy i unoszenie barku",
     "XII język"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Szeroka źrenica z opadniętą powieką może oznaczać ucisk nerwu III przez tętniak albo wgłobienie",
     "Porażenie nerwu VI bywa tylko skutkiem wysokiego ciśnienia śródczaszkowego i nie wskazuje miejsca zmiany",
     "Porażone czoło: uszkodzenie obwodowe nerwu VII",
     "czoło sprawne: ośrodkowe"
    ]
   ]
  ],
  "zob": [
   "Porażenie Bella",
   "Udar pnia mózgu",
   "Nerwiak przedsionkowy (osłoniak)",
   "Źrenice"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Neuro-Ophthalmologic and Cranial Nerve Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/overview-of-neuro-ophthalmologic-and-cranial-nerve-disorders",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How To Assess the Cranial Nerves",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Idiopathic Intracranial Hypertension",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/idiopathic-intracranial-hypertension",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_drogi_ruchowe",
  "dzial": "Anatomia",
  "nazwa": "Drogi ruchowe: górny i dolny neuron",
  "t": "Polecenie ruchu biegnie z kory drogą korowo-rdzeniową do rogu przedniego rdzenia (górny neuron), a stamtąd nerwem do mięśnia (dolny neuron). Około 90% włókien przechodzi na drugą stronę w dole pnia i górze rdzenia szyjnego.",
  "sekcje": [
   [
    "GÓRNY NEURON",
    [
     "Spastyczność",
     "Żywe odruchy i klonus",
     "Objaw Babińskiego",
     "Niewielki zanik"
    ]
   ],
   [
    "DOLNY NEURON",
    [
     "Wiotkość",
     "Osłabione lub zniesione odruchy",
     "Zanik i drżenia pęczkowe"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "W pierwszych dniach ostrego uszkodzenia rdzenia kończyny są wiotkie i bez odruchów mimo uszkodzenia górnego neuronu",
     "Oba zespoły naraz, bez zaburzeń czucia: myśl o SLA",
     "Osłabienie bez zmian odruchów i czucia: złącze lub mięsień"
    ]
   ]
  ],
  "zob": [
   "Stwardnienie zanikowe boczne (SLA)",
   "Zespół Guillaina-Barrégo",
   "Mielopatia szyjna",
   "Odruchy i klonus"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Cerebral Function",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-01",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How To Assess Reflexes",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Amyotrophic Lateral Sclerosis (ALS) and Other Motor Neuron Diseases (MNDs)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/amyotrophic-lateral-sclerosis-als-and-other-motor-neuron-diseases-mnds",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_drogi_czuciowe",
  "dzial": "Anatomia",
  "nazwa": "Drogi czuciowe",
  "t": "Dwie drogi, dwa miejsca skrzyżowania. Ból i temperatura krzyżują się od razu w rdzeniu (droga rdzeniowo-wzgórzowa). Wibracja i ułożenie biegną sznurami tylnymi po swojej stronie i krzyżują się dopiero w pniu.",
  "sekcje": [
   [
    "CO Z TEGO WYNIKA",
    [
     "Uszkodzenie połowy rdzenia: słaba i bez czucia ułożenia jedna noga, a ból nie dochodzi z drugiej",
     "Uszkodzenie środka rdzenia: „peleryna” bez bólu przy zachowanym dotyku, jak w jamistości",
     "Uszkodzenie sznurów tylnych: chwianie się po zamknięciu oczu, jak w niedoborze B12 i wiądzie rdzenia",
     "Skarpetki i rękawiczki: polineuropatia"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Sam dotyk słabo lokalizuje, bo biegnie kilkoma drogami",
     "zawsze sprawdź ból oraz wibrację",
     "Granica idealnie w linii środkowej ciała budzi podejrzenie zaburzeń czynnościowych"
    ]
   ]
  ],
  "zob": [
   "Jamistość rdzenia",
   "Niedobór witaminy B12 (zwyrodnienie sznurowe rdzenia)",
   "Zawał rdzenia kręgowego",
   "Mapa czucia"
  ],
  "zrodla": [
   {
    "tytul": "How To Assess Sensation",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-sensation",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Spinal Cord Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/overview-of-spinal-cord-disorders",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_rdzen",
  "dzial": "Anatomia",
  "nazwa": "Rdzeń kręgowy i korzenie",
  "t": "Rdzeń biegnie od otworu wielkiego do wysokości kręgów L1–L2 i kończy się stożkiem. Niżej schodzą już tylko korzenie: ogon koński. Od rdzenia odchodzi 31 par nerwów.",
  "sekcje": [
   [
    "DROGOWSKAZY",
    [
     "C5–C6 odruch dwugłowy",
     "C7 odruch trójgłowy",
     "L4 odruch kolanowy",
     "S1 odruch skokowy",
     "Krocze i zwieracze: odcinki krzyżowe"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Poziom czucia na tułowiu wskazuje na rdzeń, nie na nerwy",
     "Zmiana może leżeć wyżej, niż wskazuje poziom czucia, dlatego w podejrzeniu ucisku ogląda się cały kręgosłup",
     "Ucisk ogona końskiego daje objawy wiotkie, a rdzenia, po ostrej fazie, spastyczne"
    ]
   ]
  ],
  "zob": [
   "Ostry ucisk rdzenia",
   "Zespół ogona końskiego",
   "Rwa kulszowa",
   "Ostre poprzeczne zapalenie rdzenia"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Spinal Cord Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/overview-of-spinal-cord-disorders",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How To Assess Reflexes",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_plyn",
  "dzial": "Anatomia",
  "nazwa": "Krążenie płynu mózgowo-rdzeniowego",
  "t": "Płyn powstaje w splotach naczyniówkowych komór, przepływa z komór bocznych przez trzecią i czwartą na zewnątrz mózgu, a potem wchłania się do krwi. Zator na tej drodze albo słabe wchłanianie daje wodogłowie.",
  "sekcje": [
   [
    "DWA RODZAJE WODOGŁOWIA",
    [
     "Obturacyjne: droga zatkana, na przykład guzem lub skrzepem",
     "Komunikujące: droga wolna, ale wchłanianie zawodzi, na przykład po krwotoku lub zapaleniu opon"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Poszerzone komory mogą też oznaczać zanik mózgu",
     "Przy zatkanym odpływie punkcja lędźwiowa może wywołać wgłobienie"
    ]
   ]
  ],
  "zob": [
   "Wodogłowie normotensyjne",
   "Wodogłowie ostre",
   "Idiopatyczne nadciśnienie śródczaszkowe",
   "Punkcja lędźwiowa"
  ],
  "zrodla": [
   {
    "tytul": "Congenital Hydrocephalus",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/pediatrics/congenital-neurologic-anomalies/congenital-hydrocephalus",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Normal Pressure Hydrocephalus",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_platy",
  "dzial": "Anatomia",
  "nazwa": "Płaty mózgu i ich zadania",
  "t": "Każda półkula zarządza przeciwną stroną ciała. U większości ludzi lewa prowadzi mowę, a prawa uwagę przestrzenną.",
  "sekcje": [
   [
    "MAPA",
    [
     "Czołowy: ruch, plan, hamulce, mówienie",
     "Ciemieniowy: czucie, przestrzeń, liczenie",
     "Skroniowy: pamięć, rozumienie mowy, węch i emocje",
     "Potyliczny: widzenie",
     "Układ limbiczny: pamięć świeża i emocje"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Uszkodzenie płata czołowego łatwo wziąć za lenistwo lub depresję",
     "Chory z zaniedbywaniem lewej strony nie skarży się na nic, bo nie wie, że czegoś brakuje"
    ]
   ]
  ],
  "zob": [
   "Otępienie czołowo-skroniowe",
   "Opryszczkowe zapalenie mózgu",
   "Afazja",
   "Rysunek zegara i spirali"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Cerebral Function",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-01",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/overview-of-cerebral-function",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Aphasia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/aphasia",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_zlacze",
  "dzial": "Anatomia",
  "nazwa": "Złącze nerwowo-mięśniowe",
  "t": "Nerw uwalnia acetylocholinę, a ta otwiera receptory na mięśniu. Choroby złącza dają osłabienie bez zaburzeń czucia.",
  "sekcje": [
   [
    "GDZIE SIĘ PSUJE",
    [
     "Receptory: miastenia, siła słabnie przy powtarzaniu",
     "Uwalnianie: zespół Lamberta-Eatona i botulizm, siła na krótko rośnie",
     "Rozkład acetylocholiny: zatrucie fosforoorganiczne, przełom cholinergiczny"
    ]
   ],
   [
    "PUŁAPKI",
    "Źrenice w miastenii są prawidłowe, a w botulizmie często szerokie i leniwe"
   ]
  ],
  "zob": [
   "Miastenia",
   "Zespół Lamberta-Eatona",
   "Botulizm pokarmowy",
   "Przełom cholinergiczny"
  ],
  "zrodla": [
   {
    "tytul": "Disorders of Neuromuscular Transmission",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Myasthenia Gravis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_autonomiczny",
  "dzial": "Anatomia",
  "nazwa": "Układ autonomiczny",
  "t": "Automatyczny pilot: tętno, ciśnienie, pot, źrenice, jelita i pęcherz. Część współczulna mobilizuje, przywspółczulna oszczędza.",
  "sekcje": [
   [
    "OBJAWY AWARII",
    [
     "Omdlenia po wstaniu",
     "Zatrzymanie lub nietrzymanie moczu",
     "Zaparcia, brak potu",
     "Zespół Hornera: opadnięta powieka, wąska źrenica, sucha skóra twarzy po jednej stronie"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Świeży zespół Hornera z bólem szyi to rozwarstwienie tętnicy szyjnej, dopóki go nie wykluczysz",
     "W zespole Guillaina-Barrégo nagłe wahania tętna i ciśnienia mogą zabić"
    ]
   ]
  ],
  "zob": [
   "Zanik wieloukładowy (MSA)",
   "Rozwarstwienie tętnicy szyjnej wewnętrznej",
   "Zespół Guillaina-Barrégo",
   "Klasterowy ból głowy"
  ],
  "zrodla": [
   {
    "tytul": "Overview of the Autonomic Nervous System",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/autonomic-nervous-system/overview-of-the-autonomic-nervous-system",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Horner Syndrome",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/autonomic-nervous-system/horner-syndrome",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "a_mozdzek",
  "dzial": "Anatomia",
  "nazwa": "Móżdżek i jądra podstawy",
  "t": "Oba poprawiają ruch, ale go nie rozkazują. Móżdżek dba o dokładność i równowagę, a jądra podstawy o uruchamianie i hamowanie ruchu.",
  "sekcje": [
   [
    "MÓŻDŻEK",
    [
     "Chód na szerokiej podstawie",
     "Drżenie narastające przy celu",
     "Oczopląs i mowa skandowana",
     "Objawy po tej samej stronie co zmiana"
    ]
   ],
   [
    "JĄDRA PODSTAWY",
    [
     "Za mało ruchu: sztywność i spowolnienie, jak w chorobie Parkinsona",
     "Za dużo ruchu: pląsawica, dystonia, balizm"
    ]
   ],
   [
    "PUŁAPKI",
    "Alkohol i leki przeciwpadaczkowe dają obraz móżdżkowy bez choroby móżdżku"
   ]
  ],
  "zob": [
   "Choroba Parkinsona",
   "Choroba Huntingtona",
   "Choroba Wilsona",
   "Chód i próba Romberga"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Movement and Cerebellar Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/overview-of-movement-and-cerebellar-disorders",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How To Assess Gait, Stance, and Coordination",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-gait-stance-and-coordination",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "b_odruchy",
  "dzial": "Badania przy łóżku",
  "nazwa": "Odruchy i klonus",
  "t": "Uderzenie w ścięgno sprawdza cały łuk: nerw, korzeń, rdzeń i drogi, które z góry hamują odruch.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Zniesione: dolny neuron, korzeń lub nerw",
     "Wygórowane, klonus: górny neuron",
     "Różnica między stronami jest ważniejsza niż sama żywość"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Symetrycznie żywe odruchy ma wielu zdrowych ludzi",
     "Gdy odruchu brak, poproś o splecenie i rozciąganie dłoni: może się ujawnić"
    ]
   ]
  ],
  "zob": [
   "Drogi ruchowe: górny i dolny neuron",
   "Zespół Guillaina-Barrégo",
   "Mielopatia szyjna"
  ],
  "zrodla": [
   {
    "tytul": "How To Assess Reflexes",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "b_chod",
  "dzial": "Badania przy łóżku",
  "nazwa": "Chód i próba Romberga",
  "t": "Kilka kroków mówi więcej niż wiele badań. Próba Romberga sprawdza czucie ułożenia: chory stoi ze złączonymi stopami i zamyka oczy.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Szeroka podstawa: móżdżek",
     "Wysokie unoszenie stopy: opadająca stopa",
     "Drobne kroki bez balansu ręki: parkinsonizm",
     "Stopy jak przyklejone do podłogi: wodogłowie normotensyjne",
     "Kaczkowaty: słabe biodra",
     "Pada dopiero po zamknięciu oczu: brak czucia ułożenia"
    ]
   ],
   [
    "KIEDY SZKODZI",
    "Chory może upaść: stój obok z wyciągniętymi rękami"
   ],
   [
    "PUŁAPKI",
    "Kto chwieje się już przy otwartych oczach, ten ma raczej kłopot z móżdżkiem niż z czuciem"
   ]
  ],
  "zob": [
   "Wodogłowie normotensyjne",
   "Niedobór witaminy B12 (zwyrodnienie sznurowe rdzenia)",
   "Móżdżek i jądra podstawy"
  ],
  "zrodla": [
   {
    "tytul": "How To Assess Gait, Stance, and Coordination",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-gait-stance-and-coordination",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "b_oponowe",
  "dzial": "Badania przy łóżku",
  "nazwa": "Objawy oponowe",
  "t": "Pochylanie głowy rozciąga podrażnione opony. Kernig: opór i ból przy prostowaniu kolana. Brudziński: nogi zginają się przy przygięciu głowy.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Zapalenie opon albo krew w przestrzeni podpajęczynówkowej",
     "Prosta próba: czy chory dotknie brodą mostka przy zamkniętych ustach"
    ]
   ],
   [
    "KIEDY SZKODZI",
    "Po urazie nie wolno zginać szyi, dopóki nie wykluczono złamania"
   ],
   [
    "PUŁAPKI",
    [
     "Brak sztywności nie wyklucza zapalenia opon, zwłaszcza u starszych",
     "W krwotoku podpajęczynówkowym kark sztywnieje dopiero po godzinach"
    ]
   ]
  ],
  "zob": [
   "Zapalenie opon mózgowo-rdzeniowych",
   "Krwotok podpajęczynówkowy",
   "Grypa i podobne infekcje"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/overview-of-meningitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Subarachnoid Hemorrhage",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "b_czucie",
  "dzial": "Badania przy łóżku",
  "nazwa": "Mapa czucia",
  "t": "Osobno sprawdź ból lub temperaturę oraz wibrację lub ułożenie, porównuj strony i szukaj granicy.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Pas wzdłuż kończyny: korzeń",
     "Wyspa: jeden nerw",
     "Rękawiczki i skarpetki: polineuropatia",
     "Linia na tułowiu: rdzeń",
     "Krocze: ogon koński"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Zmęczony chory zgaduje: powtarzaj w innej kolejności",
     "O czucie w kroczu trzeba zapytać wprost, bo nikt sam o nim nie powie"
    ]
   ]
  ],
  "zob": [
   "Drogi czuciowe",
   "Zespół ogona końskiego",
   "Polineuropatia"
  ],
  "zrodla": [
   {
    "tytul": "How To Assess Sensation",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-sensation",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "b_poznawcze",
  "dzial": "Badania przy łóżku",
  "nazwa": "Rysunek zegara i spirali",
  "t": "Zegar bada planowanie, przestrzeń i uwagę. Spirala pokazuje drżenie i wielkość ruchu.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Cyfry ściśnięte lub złe wskazówki: planowanie",
     "Brak połowy tarczy: zaniedbywanie strony",
     "Praca porzucona: uwaga, jak w majaczeniu",
     "Drobna spirala: parkinsonizm",
     "Równe ząbki: drżenie"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Najpierw oceń uwagę: chory w majaczeniu obleje każdy test",
     "Słaby wzrok, niedowład ręki i brak szkoły też psują rysunek"
    ]
   ]
  ],
  "zob": [
   "Majaczenie",
   "Choroba Alzheimera",
   "Drżenie samoistne",
   "Płaty mózgu i ich zadania"
  ],
  "zrodla": [
   {
    "tytul": "How To Assess Mental Status",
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
  ]
 },
 {
  "id": "b_pojemnosc",
  "dzial": "Badania przy łóżku",
  "nazwa": "Pojemność życiowa przy łóżku",
  "t": "Spirometr albo zwykłe liczenie na jednym oddechu pokazuje siłę mięśni oddechowych.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Spadek pojemności zapowiada niewydolność oddechową w zespole Guillaina-Barrégo i miastenii",
     "Ważny jest trend, mierzony co kilka godzin"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Prawidłowa saturacja uspokaja fałszywie, bo spada na samym końcu",
     "Słabe wargi przepuszczają powietrze i zaniżają wynik"
    ]
   ]
  ],
  "zob": [
   "Zespół Guillaina-Barrégo",
   "Miastenia",
   "Botulizm pokarmowy"
  ],
  "zrodla": [
   {
    "tytul": "Guillain-Barré Syndrome (GBS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Myasthenia Gravis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "p_punkcja",
  "dzial": "Pracownia",
  "nazwa": "Punkcja lędźwiowa",
  "t": "Cienka igła między kręgami lędźwiowymi, poniżej końca rdzenia. Mierzy ciśnienie i pobiera płyn.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Dużo granulocytów i niska glukoza: zapalenie bakteryjne",
     "Limfocyty i prawidłowa glukoza: wirus, borelioza",
     "Dużo białka bez komórek: zespół Guillaina-Barrégo",
     "Krew równo we wszystkich probówkach: krwotok",
     "Wysokie ciśnienie, prawidłowy skład: idiopatyczne nadciśnienie śródczaszkowe"
    ]
   ],
   [
    "KIEDY SZKODZI",
    [
     "Guz lub inna zmiana z efektem masy albo zatkany odpływ płynu: grozi wgłobienie",
     "Zaburzenia krzepnięcia i leki przeciwkrzepliwe",
     "Zakażenie skóry w miejscu wkłucia"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Przy obrzęku tarczy lub objawach ogniskowych najpierw TK lub MR",
     "W podejrzeniu bakterii antybiotyk nie czeka na punkcję",
     "Ból głowy po wstaniu to częste powikłanie"
    ]
   ]
  ],
  "zob": [
   "Bakteryjne zapalenie opon",
   "Popunkcyjny ból głowy i niskie ciśnienie płynu",
   "Krążenie płynu mózgowo-rdzeniowego"
  ],
  "zrodla": [
   {
    "tytul": "Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "How To Do Lumbar Puncture",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/how-to-do-lumbar-puncture/how-to-do-lumbar-puncture",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Acute Bacterial Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/acute-bacterial-meningitis",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "p_tk",
  "dzial": "Pracownia",
  "nazwa": "TK czy MR w neurologii",
  "t": "TK jest szybka i świetnie pokazuje krew oraz kość. MR lepiej widzi tkankę: pień, tylny dół czaszki, rdzeń, demielinizację i świeży zawał.",
  "sekcje": [
   [
    "WYBIERZ TK",
    [
     "Uraz, nagły ból głowy, podejrzenie krwotoku",
     "Chory niestabilny"
    ]
   ],
   [
    "WYBIERZ MR",
    [
     "Ucisk rdzenia",
     "Świeży zawał (dyfuzja)",
     "Ropień czy guz",
     "Stwardnienie rozsiane"
    ]
   ],
   [
    "KIEDY SZKODZI",
    [
     "TK: promieniowanie, kontrast przy chorych nerkach",
     "MR: niektóre rozruszniki, metalowe klipsy i ciała obce",
     "Gadolin przy ciężkiej niewydolności nerek"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Prawidłowa TK nie wyklucza świeżego udaru ani zmiany w pniu",
     "Przypadkowe znalezisko nie musi tłumaczyć objawów"
    ]
   ]
  ],
  "zob": [
   "Udar niedokrwienny",
   "Ostry ucisk rdzenia",
   "TK głowy",
   "Rezonans z kontrastem"
  ],
  "zrodla": [
   {
    "tytul": "Computed Tomography in Neurologic Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/computed-tomography-in-neurologic-disorders",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Magnetic Resonance Imaging in Neurologic Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/magnetic-resonance-imaging-in-neurologic-disorders",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "p_eeg",
  "dzial": "Pracownia",
  "nazwa": "EEG",
  "t": "Elektrody na skórze głowy zapisują rytm kory.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Iglice i fale ostre: skłonność do napadów",
     "Rozlane fale wolne: encefalopatia",
     "Okresowe ostre fale: choroba Creutzfeldta-Jakoba",
     "Ciągłe wyładowania u nieprzytomnego: niedrgawkowy stan padaczkowy"
    ]
   ],
   [
    "PUŁAPKI",
    [
     "Prawidłowy zapis między napadami nie wyklucza padaczki",
     "Nieprawidłowy zapis bez napadów to jeszcze nie padaczka",
     "Wideo-EEG rozstrzyga, czy napad jest padaczkowy"
    ]
   ]
  ],
  "zob": [
   "Padaczka i napady padaczkowe",
   "Stan padaczkowy",
   "Choroba Creutzfeldta-Jakoba"
  ],
  "zrodla": [
   {
    "tytul": "Electroencephalography",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "p_emg",
  "dzial": "Pracownia",
  "nazwa": "EMG i przewodnictwo nerwowe",
  "t": "Prąd i igła odróżniają chorobę nerwu, złącza i mięśnia.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Zwolnione przewodzenie: uszkodzona osłonka",
     "Niska odpowiedź przy prawidłowej szybkości: uszkodzony akson lub mięsień",
     "Odpowiedź maleje przy powtarzaniu: miastenia",
     "Odpowiedź rośnie: zespół Lamberta-Eatona lub botulizm"
    ]
   ],
   [
    "KIEDY SZKODZI",
    [
     "Badanie jest nieprzyjemne",
     "przy lekach przeciwkrzepliwych igłę stosuje się ostrożnie"
    ]
   ],
   [
    "PUŁAPKI",
    "W pierwszych dniach zespołu Guillaina-Barrégo wynik bywa prawidłowy"
   ]
  ],
  "zob": [
   "Polineuropatia",
   "Miastenia",
   "Zespół Guillaina-Barrégo",
   "Złącze nerwowo-mięśniowe"
  ],
  "zrodla": [
   {
    "tytul": "Electromyography and Nerve Conduction Studies",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electromyography-and-nerve-conduction-studies",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Guillain-Barré Syndrome (GBS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Disorders of Neuromuscular Transmission",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "p_angio",
  "dzial": "Pracownia",
  "nazwa": "Angiografia i USG tętnic",
  "t": "Angiografia z cewnika pokazuje najdrobniejsze tętnice i pozwala od razu leczyć. USG Dopplera bez ryzyka ogląda tętnice szyjne.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Tętniaki, malformacje, zwężenia, zapalenie naczyń",
     "USG przezczaszkowe: skurcz naczyń po krwotoku podpajęczynówkowym"
    ]
   ],
   [
    "KIEDY SZKODZI",
    "Cewnik w tętnicy niesie małe ryzyko udaru i krwawienia, dlatego zwykle zaczyna się od angio-TK lub angio-MR"
   ],
   [
    "PUŁAPKI",
    "W RCVS pierwsze badanie bywa prawidłowe i trzeba je powtórzyć"
   ]
  ],
  "zob": [
   "Tętniak mózgu",
   "Malformacja tętniczo-żylna mózgu",
   "Unaczynienie mózgu"
  ],
  "zrodla": [
   {
    "tytul": "Other Neurologic Imaging Studies",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/other-neurologic-imaging-studies",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Subarachnoid Hemorrhage",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "p_wywolane",
  "dzial": "Pracownia",
  "nazwa": "Potencjały wywołane",
  "t": "Komputer wyławia z EEG odpowiedź mózgu na błysk, dźwięk lub dotyk i sprawdza, czy droga czuciowa jest drożna.",
  "sekcje": [
   [
    "CO POKAZUJE",
    [
     "Przebyte, nieme zapalenie nerwu wzrokowego w stwardnieniu rozsianym",
     "Czynność pnia mózgu",
     "Rokowanie w niektórych śpiączkach"
    ]
   ],
   [
    "PUŁAPKI",
    "Wynik wskazuje uszkodzoną drogę, ale nie jego przyczynę"
   ]
  ],
  "zob": [
   "Stwardnienie rozsiane",
   "Choroby ze spektrum NMO (NMOSD)"
  ],
  "zrodla": [
   {
    "tytul": "Measurement of Evoked Responses",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/measurement-of-evoked-responses",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_przeciwpadaczkowe",
  "dzial": "Leki",
  "nazwa": "Leki przeciwpadaczkowe",
  "t": "Uspokajają zbyt pobudliwe neurony. Nie leczą przyczyny, tylko zapobiegają napadom.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Padaczka",
     "Po napadzie wywołanym guzem lub krwotokiem",
     "Niektóre z nich w migrenie, neuralgii i bólu neuropatycznym"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Nagłe odstawienie grozi stanem padaczkowym",
     "Walproinian szkodzi płodowi",
     "Część z nich obniża sód albo wchodzi w interakcje",
     "Wysypka po nowym leku wymaga pilnej oceny"
    ]
   ]
  ],
  "zob": [
   "Padaczka i napady padaczkowe",
   "Stan padaczkowy",
   "Neuralgia nerwu trójdzielnego"
  ],
  "zrodla": [
   {
    "tytul": "Antiseizure Medications",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/antiseizure-medications",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_steroidy",
  "dzial": "Leki",
  "nazwa": "Glikokortykosteroidy",
  "t": "Gaszą zapalenie i zmniejszają obrzęk naczyniopochodny. W neurologii potrafią uratować albo zaszkodzić.",
  "sekcje": [
   [
    "POMAGAJĄ",
    [
     "Obrzęk wokół guza",
     "Rzut stwardnienia rozsianego",
     "Olbrzymiokomórkowe zapalenie tętnic",
     "Bakteryjne zapalenie opon, razem z antybiotykiem",
     "Porażenie Bella, podane wcześnie",
     "CIDP"
    ]
   ],
   [
    "SZKODZĄ LUB NIE POMAGAJĄ",
    [
     "Zespół Guillaina-Barrégo",
     "Uraz głowy",
     "Podejrzenie chłoniaka przed biopsją: zamazują wynik"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Bezsenność, pobudzenie, cukier, zakażenia",
     "Po długim leczeniu nie odstawia się ich nagle"
    ]
   ]
  ],
  "zob": [
   "Kortykosteroidy w urazie",
   "Pierwotny chłoniak ośrodkowego układu nerwowego",
   "Zespół Guillaina-Barrégo",
   "Deksametazon przy guzie"
  ],
  "zrodla": [
   {
    "tytul": "Overview of Central Nervous System Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/overview-of-central-nervous-system-tumors",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Guillain-Barré Syndrome (GBS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Acute Bacterial Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/acute-bacterial-meningitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Giant Cell Arteritis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Facial Nerve Palsy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/facial-nerve-palsy",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Primary Brain Lymphomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/primary-brain-lymphomas",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_immuno",
  "dzial": "Leki",
  "nazwa": "Immunoglobuliny i plazmafereza",
  "t": "Dwa sposoby na szkodliwe przeciwciała: zalać je zdrowymi albo wypłukać z osocza.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Zespół Guillaina-Barrégo",
     "Przełom miasteniczny",
     "Autoimmunologiczne zapalenie mózgu",
     "Ciężki rzut NMOSD (plazmafereza)"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Immunoglobuliny: zakrzepy, nerki, ból głowy",
     "Plazmafereza: spadki ciśnienia, cewnik w dużej żyle",
     "Zaraz po immunoglobulinach nie robi się plazmaferezy, bo by je wypłukała"
    ]
   ]
  ],
  "zob": [
   "Zespół Guillaina-Barrégo",
   "Miastenia",
   "Zapalenie mózgu z przeciwciałami przeciw receptorowi NMDA"
  ],
  "zrodla": [
   {
    "tytul": "Guillain-Barré Syndrome (GBS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Myasthenia Gravis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Neuromyelitis Optica Spectrum Disorder (NMOSD)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/neuromyelitis-optica-spectrum-disorder-nmosd",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_dopamina",
  "dzial": "Leki",
  "nazwa": "Leki dopaminergiczne i ich przeciwnicy",
  "t": "Lewodopa i agoniści dopaminy przywracają ruch w chorobie Parkinsona. Leki przeciwpsychotyczne i część przeciwwymiotnych blokują dopaminę i mogą ten ruch odebrać.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Lewodopa: najskuteczniejsza w chorobie Parkinsona",
     "Inhibitory rozkładu dopaminy: przedłużają jej działanie",
     "Agonista dopaminy: guz przysadki wydzielający prolaktynę"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Omamy, senność, spadki ciśnienia",
     "U części chorych hazard i inne nieopanowane popędy",
     "Leki przeciwpsychotyczne w otępieniu z ciałami Lewy’ego mogą być śmiertelnie groźne"
    ]
   ]
  ],
  "zob": [
   "Choroba Parkinsona",
   "Otępienie z ciałami Lewy’ego",
   "Gruczolak przysadki"
  ],
  "zrodla": [
   {
    "tytul": "Parkinson Disease",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/parkinson-disease",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Dementia with Lewy Bodies and Parkinson Disease Dementia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/dementia-with-lewy-bodies-and-parkinson-disease-dementia",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Pituitary Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/pituitary-tumors",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Secondary and Atypical Parkinsonism",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/secondary-and-atypical-parkinsonism",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_przeciwkrzepliwe",
  "dzial": "Leki",
  "nazwa": "Leki przeciwkrzepliwe i trombolityczne",
  "t": "Przeciwpłytkowe i przeciwkrzepliwe zapobiegają zakrzepom, a trombolityczne je rozpuszczają. Dlatego najpierw trzeba wiedzieć, czy to zator, czy krwotok.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Przeciwpłytkowe: po udarze i TIA z miażdżycy",
     "Przeciwkrzepliwe: migotanie przedsionków, zakrzepica zatok",
     "Trombolityczne: świeży udar niedokrwienny u zakwalifikowanych chorych"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Najpierw obrazowanie: w krwotoku mogą zabić",
     "Przy krwawieniu wewnątrzczaszkowym odwraca się ich działanie",
     "W zakrzepicy zatok stosuje się je mimo drobnego krwotoku żylnego"
    ]
   ]
  ],
  "zob": [
   "Udar niedokrwienny",
   "Krwotok śródmózgowy",
   "Antykoagulanty i odwracanie ich działania"
  ],
  "zrodla": [
   {
    "tytul": "Ischemic Stroke",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Intracerebral Hemorrhage",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/intracerebral-hemorrhage",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Transient Ischemic Attack",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-01",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/transient-ischemic-attack",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_migrena",
  "dzial": "Leki",
  "nazwa": "Tryptany i leki na migrenę",
  "t": "Tryptany działają na receptory serotoniny, zwężają naczynia i tłumią uwalnianie CGRP. Przeciwciała przeciw CGRP zapobiegają napadom.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Napad migreny, jak najwcześniej",
     "Klasterowy ból głowy, w postaci działającej szybko"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Nie przy chorobie wieńcowej, po udarze ani przy nieopanowanym nadciśnieniu",
     "Nie w RCVS",
     "Zbyt częste przyjmowanie prowadzi do bólu z nadużywania leków"
    ]
   ],
   [
    "PUŁAPKI",
    "Ulga po tryptanie nie dowodzi, że to migrena"
   ]
  ],
  "zob": [
   "Migrena",
   "Klasterowy ból głowy",
   "Ból głowy z nadużywania leków"
  ],
  "zrodla": [
   {
    "tytul": "Migraine",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/migraine",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Cluster Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/cluster-headache",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Medication Overuse Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-07",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/medication-overuse-headache",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Reversible Cerebral Vasoconstriction Syndrome: Presentation, Diagnosis, and Treatment of a Complex Neurovascular Disorder",
    "wydawca": "Practical Neurology",
    "aktualizacja": "",
    "url": "https://practicalneurology.com/diseases-diagnoses/headache-pain/headache-horizons-reversible-cerebral-vasoconstriction-syndrome-presentation-diagnosis-and-treatment-of-a-complex-neurovascular-disorder/32145/",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_neuropatyczny",
  "dzial": "Leki",
  "nazwa": "Leki na ból neuropatyczny",
  "t": "Zwykłe leki przeciwbólowe słabo działają na ból z uszkodzonego nerwu. Lepsze są leki, które wyciszają przewodzenie bólu.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Gabapentynoidy i niektóre leki przeciwdepresyjne: polineuropatia, ból po półpaścu",
     "Karbamazepina: neuralgia trójdzielna",
     "Plastry i maści: ból ograniczony do małego miejsca"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Senność i zawroty, zwłaszcza u starszych",
     "Opioidy są na dalekim miejscu",
     "Karbamazepina może obniżyć sód"
    ]
   ]
  ],
  "zob": [
   "Polineuropatia",
   "Neuralgia nerwu trójdzielnego",
   "Rwa kulszowa"
  ],
  "zrodla": [
   {
    "tytul": "Neuropathic Pain",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/pain/neuropathic-pain",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Polyneuropathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/polyneuropathy",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_cisnienie",
  "dzial": "Leki",
  "nazwa": "Leki obniżające ciśnienie śródczaszkowe",
  "t": "Mannitol i hipertoniczna sól ściągają wodę z mózgu do krwi. Kupują czas, ale nie zastępują usunięcia przyczyny.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Cechy wgłobienia: rozszerzająca się źrenica, prężenie",
     "Pomost do operacji lub drenażu"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Mannitol odwadnia i może obniżyć ciśnienie krwi, a wtedy mózg głoduje",
     "Sód i osmolalność trzeba kontrolować",
     "Zbyt mocna hiperwentylacja zwęża naczynia i pogłębia niedokrwienie"
    ]
   ]
  ],
  "zob": [
   "Wgłobienie",
   "Mannitol i hiperwentylacja",
   "Krwiak nadtwardówkowy"
  ],
  "zrodla": [
   {
    "tytul": "Brain Herniation",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/brain-herniation",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Overview of Coma and Impaired Consciousness",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/overview-of-coma-and-impaired-consciousness",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "pi_edh",
    "wydawca": "Patient.info Professional",
    "aktualizacja": "2023-04",
    "url": "https://patient.info/doctor/neurology/extradural-haematoma-pro",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "l_cholina",
  "dzial": "Leki",
  "nazwa": "Inhibitory cholinoesterazy i leki cholinolityczne",
  "t": "Jedne zatrzymują acetylocholinę na dłużej, drugie ją blokują. W złym miejscu mylą neurologa.",
  "sekcje": [
   [
    "KIEDY",
    [
     "Pirydostygmina: miastenia",
     "Donepezyl, rywastygmina: choroba Alzheimera i otępienie z ciałami Lewy’ego",
     "Atropina: zatrucie fosforoorganiczne"
    ]
   ],
   [
    "UWAŻAJ",
    [
     "Nadmiar inhibitora: ślinotok, biegunka, wolne tętno i osłabienie, czyli przełom cholinergiczny",
     "Leki cholinolityczne u starszych: splątanie, zatrzymanie moczu, suchość"
    ]
   ]
  ],
  "zob": [
   "Miastenia",
   "Choroba Alzheimera",
   "Przełom cholinergiczny",
   "Majaczenie"
  ],
  "zrodla": [
   {
    "tytul": "Myasthenia Gravis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Alzheimer Disease",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/alzheimer-disease",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Organophosphate Poisoning and Carbamate Poisoning",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/organophosphate-poisoning-and-carbamate-poisoning",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Delirium",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/delirium",
    "dostep": "2026-12-24"
   }
  ]
 }
];
window.WYKLADY_GRUP = [
 {
  "id": "g_naczyniowe",
  "grupa": "naczyniowe",
  "who": "vas",
  "t": "Choroby naczyń: zegar i mapa",
  "fig": "g_nacz",
  "choroby": [
   "udar_tetniczy",
   "tia",
   "krwotok_srodmozgowy",
   "krwotok_podpajeczynowkowy",
   "zakrzepica_zatok",
   "rcvs",
   "pres"
  ],
  "hasla": [
   "Unaczynienie mózgu",
   "TK czy MR w neurologii",
   "Leki przeciwkrzepliwe i trombolityczne"
  ],
  "sl": [
   [
    "Zapytaj o minutę",
    "W chorobach naczyń liczy się czas do szczytu objawów. Sekundy: krwotok podpajęczynówkowy. Minuty: udar. Dni: zakrzepica zatok. Zacznijcie od pytania: co pan robił, gdy to się stało?"
   ],
   [
    "Mapa tętnic",
    "Zawał tętniczy trzyma się granic jednej tętnicy. Obie strony z tyłu to podejrzenie PRES. Obraz, który nie pasuje do żadnej tętnicy, każe zobaczyć żyły."
   ],
   [
    "Pułapki",
    "Prawidłowa TK w pierwszych godzinach nie wyklucza udaru. Tryptan łagodzi też ból po krwotoku. A hipoglikemia potrafi zagrać udar bezbłędnie, więc cukier mierzcie każdemu."
   ],
   [
    "Co robić, gdy nie wiesz",
    "Obrazowanie mózgu i naczyń najpierw, leki rozrzedzające krew potem. W odwrotnej kolejności można pacjenta stracić."
   ]
  ],
  "zrodla": [
   {
    "tytul": "Ischemic Stroke",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/ischemic-stroke",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Transient Ischemic Attack",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-01",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/transient-ischemic-attack",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Intracerebral Hemorrhage",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/intracerebral-hemorrhage",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Subarachnoid Hemorrhage",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage",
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
    "tytul": "Aphasia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/aphasia",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Approach to the Patient With Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/approach-to-the-patient-with-headache",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Seizure Disorders",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_napady_bole",
  "grupa": "napady_bole",
  "who": "prof",
  "t": "Napady i bóle głowy: słuchaj historii",
  "fig": "g_bole",
  "choroby": [
   "migrena",
   "klasterowy_bol_glowy",
   "neuralgia_trojdzielna",
   "padaczka",
   "stan_padaczkowy",
   "idiopatyczne_nadcisnienie",
   "olbrzymiokomorkowe_tetnic"
  ],
  "hasla": [
   "EEG",
   "Tryptany i leki na migrenę",
   "Leki przeciwpadaczkowe"
  ],
  "sl": [
   [
    "Długość napadu",
    "Proszę państwa, bóle głowy mierzy się zegarkiem. Sekundy: neuralgia. Pół godziny do godziny: klasterowy. Od czterech godzin do trzech dni: migrena. Codziennie: szukajcie pudełka po tabletkach."
   ],
   [
    "Co robi chory",
    "Z migreną leży w ciemności. Z bólem klasterowym chodzi po ścianach. Kto czuje ulgę po położeniu się, temu może uciekać płyn. Kogo ból budzi nad ranem, temu należy się obrazowanie."
   ],
   [
    "Czerwone flagi",
    "Ból piorunujący, gorączka, pierwszy taki ból po pięćdziesiątce, objawy ogniskowe, obrzęk tarczy, ciąża, nowotwór. Jedna flaga wystarcza, by nie mówić „to tylko migrena”."
   ],
   [
    "Napad czy nie napad",
    "Przygryziony bok języka i długie splątanie przemawiają za padaczką. Migrena narasta minutami, a napad pojawia się nagle. Jeśli drgawki ustały, a chory się nie budzi, zróbcie EEG: napad może trwać po cichu."
   ]
  ],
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
   },
   {
    "tytul": "Cluster Headache",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/cluster-headache",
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
   },
   {
    "tytul": "Idiopathic Intracranial Hypertension",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/headache/idiopathic-intracranial-hypertension",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Giant Cell Arteritis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_zapalne",
  "grupa": "zapalne",
  "who": "rad",
  "t": "Zapalenia i demielinizacja: czas i miejsce",
  "fig": "g_zapal",
  "choroby": [
   "stwardnienie_rozsiane",
   "nmosd",
   "adem",
   "poprzeczne_zapalenie_rdzenia",
   "anty_nmdar",
   "limbiczne_zapalenie_mozgu"
  ],
  "hasla": [
   "TK czy MR w neurologii",
   "Potencjały wywołane",
   "Immunoglobuliny i plazmafereza"
  ],
  "sl": [
   [
    "Dwa pytania",
    "Czy zmiany są w różnych miejscach? Czy są w różnym wieku? Dwa razy „tak” to stwardnienie rozsiane. Wszystkie świeże, z sennością po infekcji: raczej ADEM."
   ],
   [
    "Długość ogniska w rdzeniu",
    "Spójrzcie na ekran. Krótkie ognisko, jeden segment: stwardnienie rozsiane. Długie, trzy segmenty lub więcej: NMOSD. A zanim nazwiecie to zapaleniem, wykluczcie ucisk."
   ],
   [
    "Gdy mózg atakuje sam siebie",
    "Psychoza z napadami i dziwnymi ruchami u młodej osoby: przeciwciała anty-NMDA. Pamięć ginąca w tygodnie, niski sód i szarpnięcia ręki i twarzy: LGI1. MR bywa wtedy prawidłowy."
   ],
   [
    "Pułapki",
    "Pogorszenie w gorącej kąpieli to nie rzut. Stwardnienie rozsiane i NMOSD leczy się inaczej, więc przeciwciała bada się przed wyborem leku. Do czasu wykluczenia opryszczki podaje się acyklowir."
   ]
  ],
  "zrodla": [
   {
    "tytul": "Multiple Sclerosis (MS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-04",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/multiple-sclerosis-ms",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Neuromyelitis Optica Spectrum Disorder (NMOSD)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/neuromyelitis-optica-spectrum-disorder-nmosd",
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
   },
   {
    "tytul": "Acute Transverse Myelitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/acute-transverse-myelitis",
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
    "tytul": "Electroencephalography",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography-eeg",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Hyponatremia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_infekcje",
  "grupa": "infekcje",
  "who": "prof",
  "t": "Zakażenia układu nerwowego: gorączka i głowa",
  "fig": "g_infek",
  "choroby": [
   "bakteryjne_zapalenie_opon",
   "wirusowe_zapalenie_opon",
   "opryszczkowe_zapalenie_mozgu",
   "ropien_mozgu",
   "neuroborelioza",
   "neurokila",
   "gruzlicze_zapalenie_opon"
  ],
  "hasla": [
   "Punkcja lędźwiowa",
   "Objawy oponowe",
   "Glikokortykosteroidy"
  ],
  "sl": [
   [
    "Opony czy mózg",
    "Boli głowa, kark sztywny, ale chory myśli jasno: opony. Dziwnie się zachowuje, ma napady albo gubi słowa: mózg. A gdy objaw ogniskowy narasta przez tydzień, szukajcie ropnia."
   ],
   [
    "Tempo",
    "Godziny: bakterie. Dni: wirusy. Tygodnie: gruźlica, kiła, borelioza, grzyby. Tempo często znacie wcześniej niż wynik płynu."
   ],
   [
    "Kolejność",
    "Przy podejrzeniu bakterii: posiew krwi, antybiotyk, dopiero potem reszta. Obrzęk tarczy, objawy ogniskowe, napad lub senność każą obejrzeć głowę przed punkcją. Antybiotyk nie czeka na żadne z nich."
   ],
   [
    "Pytania, których nikt nie zadaje",
    "Kleszcz, pies, kot, podróż, tatuaż, nowy partner, ucho, ząb, leki obniżające odporność. Brak gorączki nie wyklucza ropnia. I proszę pamiętać: kiła nadal istnieje."
   ]
  ],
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
   },
   {
    "tytul": "Viral Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/viral-meningitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Encephalitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Brain Abscess",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess",
    "dostep": "2026-12-24"
   },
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
    "tytul": "Syphilis (S.R. Morris)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-08",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Subacute and Chronic Meningitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/subacute-and-chronic-meningitis",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_zwyrodnieniowe",
  "grupa": "zwyrodnieniowe",
  "who": "prof",
  "t": "Choroby zwyrodnieniowe: co zawiodło pierwsze",
  "fig": "g_zwyr",
  "choroby": [
   "otepienie",
   "otepienie_lewy",
   "otepienie_czolowo_skroniowe",
   "parkinson",
   "psp",
   "wodoglowie_normotensyjne",
   "huntington",
   "sla",
   "cjd"
  ],
  "hasla": [
   "Płaty mózgu i ich zadania",
   "Rysunek zegara i spirali",
   "Chód i próba Romberga"
  ],
  "sl": [
   [
    "Kolejność zdradza sprawcę",
    "Najpierw pamięć: Alzheimer. Najpierw charakter: czołowo-skroniowe. Omamy i dobre dni na przemian ze złymi: ciała Lewy’ego. Najpierw chód: wodogłowie, które da się leczyć!"
   ],
   [
    "Parkinson i jego sobowtóry",
    "Jedna ręka drży w spoczynku, lewodopa pomaga: Parkinson. Upadki w pierwszym roku i oczy, które nie patrzą w dół: PSP. Omdlenia i pęcherz: zanik wieloukładowy. I zawsze zapytajcie o leki."
   ],
   [
    "Szybko znaczy inaczej",
    "Prawdziwe otępienie zwyrodnieniowe liczy się w latach. Dni to majaczenie. Tygodnie to zapalenie, krwiak albo choroba Creutzfeldta-Jakoba. Najpierw szukajcie tego, co można wyleczyć."
   ],
   [
    "Neuron ruchowy",
    "Zanik mięśni i żywe odruchy w tej samej kończynie, a czucie prawidłowe: myślcie o SLA. Ale najpierw rezonans szyi, bo mielopatię się operuje."
   ]
  ],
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
   },
   {
    "tytul": "Dementia with Lewy Bodies and Parkinson Disease Dementia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/dementia-with-lewy-bodies-and-parkinson-disease-dementia",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Frontotemporal Dementia (FTD)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-02",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/frontotemporal-dementia-ftd",
    "dostep": "2026-12-24"
   },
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
   },
   {
    "tytul": "Progressive Supranuclear Palsy (PSP)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/progressive-supranuclear-palsy-psp",
    "dostep": "2026-12-24"
   },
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
    "tytul": "Huntington Disease",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/huntington-disease",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Amyotrophic Lateral Sclerosis (ALS) and Other Motor Neuron Diseases (MNDs)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/amyotrophic-lateral-sclerosis-als-and-other-motor-neuron-diseases-mnds",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Creutzfeldt-Jakob Disease (CJD)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/prion-diseases/creutzfeldt-jakob-disease-cjd",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_nerwowo_miesniowe",
  "grupa": "nerwowo_miesniowe",
  "who": "vas",
  "t": "Słabość: nerw, złącze czy mięsień",
  "fig": "g_nmie",
  "choroby": [
   "guillain_barre",
   "cidp",
   "miastenia",
   "lambert_eaton",
   "botulizm",
   "zapalenie_miesni",
   "porazenie_bella",
   "ciesn_nadgarstka"
  ],
  "hasla": [
   "EMG i przewodnictwo nerwowe",
   "Złącze nerwowo-mięśniowe",
   "Pojemność życiowa przy łóżku"
  ],
  "sl": [
   [
    "Trzy pytania",
    "Czy jest zaburzone czucie? Jakie są odruchy? Czy siła zmienia się przy powtarzaniu? Nerw: czucie zaburzone, odruchów brak. Złącze: męczliwość, czucie prawidłowe. Mięsień: słabe uda i barki, reszta w porządku."
   ],
   [
    "Kierunek",
    "Od stóp w górę: Guillain-Barré. Od oczu w dół: botulizm. Raz lepiej, raz gorzej, wieczorem najgorzej: miastenia. Miesiącami, nawrotami: CIDP."
   ],
   [
    "Oddech",
    "To najważniejszy slajd. Saturacja spada na końcu. Mierzcie pojemność życiową co kilka godzin, a jeśli nie macie spirometru, niech chory liczy na jednym oddechu."
   ],
   [
    "Pułapki",
    "Steroid pomaga w CIDP, a szkodzi w Guillain-Barré. Osłabione czoło to nerw twarzowy, sprawne czoło to mózg. Zwieracze zajęte na początku wskazują na rdzeń."
   ]
  ],
  "zrodla": [
   {
    "tytul": "Guillain-Barré Syndrome (GBS)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Chronic Inflammatory Demyelinating Polyneuropathy (CIDP)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/chronic-inflammatory-demyelinating-polyneuropathy-cidp",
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
    "tytul": "How to Assess Mental Status",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-mental-status",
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
    "tytul": "Disorders of Neuromuscular Transmission",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/disorders-of-neuromuscular-transmission",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Botulism (L.M. Bush, M.T. Vazquez-Pertejo)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Idiopathic Inflammatory Myopathies",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-04",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/systemic-rheumatic-diseases/idiopathic-inflammatory-myopathies",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Facial Nerve Palsy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/facial-nerve-palsy",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Carpal Tunnel Syndrome",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-09",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/carpal-tunnel-syndrome",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_rdzen",
  "grupa": "rdzen",
  "who": "prof",
  "t": "Rdzeń i kręgosłup: znajdź poziom",
  "fig": "g_rdzen",
  "choroby": [
   "ucisk_rdzenia",
   "mielopatia_szyjna",
   "rwa_kulszowa",
   "zespol_ogona_konskiego",
   "stenoza_ledzwiowa",
   "jamistosc_rdzenia",
   "chiari"
  ],
  "hasla": [
   "Rdzeń kręgowy i korzenie",
   "Drogi czuciowe",
   "Mapa czucia"
  ],
  "sl": [
   [
    "Trzy piętra",
    "Szyja: ręce i nogi. Klatka piersiowa: nogi i opaska na tułowiu. Lędźwie: już nie rdzeń, tylko korzenie. Rdzeń kończy się na wysokości L1–L2."
   ],
   [
    "Czerwone flagi",
    "Krocze bez czucia, zatrzymany mocz, obie nogi, gorączka, nowotwór w wywiadzie, ból w nocy. Każda z nich to rezonans dziś, a nie za tydzień."
   ],
   [
    "Wiotko, choć powinno być sztywno",
    "W ostrym uszkodzeniu rdzenia nogi są przez pierwsze dni wiotkie i bez odruchów. Nie dajcie się nabrać na nerwy obwodowe: szukajcie poziomu czucia i pełnego pęcherza."
   ],
   [
    "Kiedy nie operować",
    "Rwa kulszowa zwykle mija sama. Zwężenie na obrazie bez objawów zostawiamy w spokoju. Nożem leczy się pacjenta, a nie zdjęcie."
   ]
  ],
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
   },
   {
    "tytul": "Cervical Spondylosis and Spondylotic Cervical Myelopathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/cervical-spondylosis-and-spondylotic-cervical-myelopathy",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Lumbosacral Radiculopathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbosacral-radiculopathy",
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
    "tytul": "Lumbar Spinal Stenosis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-10",
    "url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbar-spinal-stenosis",
    "dostep": "2026-12-24"
   },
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
  ]
 },
 {
  "id": "g_guzy",
  "grupa": "guzy",
  "who": "rad",
  "t": "Guzy: miejsce, wiek, pierścień",
  "fig": "g_guzy",
  "choroby": [
   "glejak",
   "przerzuty_mozgu",
   "oponiak",
   "chloniak_oun",
   "gruczolak_przysadki",
   "nerwiak_przedsionkowy",
   "guz_kregoslupa"
  ],
  "hasla": [
   "TK czy MR w neurologii",
   "Glikokortykosteroidy",
   "Wgłobienie"
  ],
  "sl": [
   [
    "Wewnątrz czy na zewnątrz",
    "Oponiak uciska mózg z zewnątrz i opiera się o oponę. Glejak rośnie w środku i nacieka. Przerzuty lubią granicę kory i często jest ich kilka."
   ],
   [
    "Pierścień na obrazie",
    "Zmiana świeci na obwodzie, a środek jest ciemny. Ropień, przerzut, glejak albo toksoplazmoza. Pomagają dyfuzja, gorączka, stan odporności i biopsja."
   ],
   [
    "Uwaga na steroid",
    "Zmniejsza obrzęk i chory wstaje z łóżka. Ale chłoniak po steroidzie potrafi zniknąć z obrazu i z biopsji. Jeśli stan na to pozwala, najpierw pobierzcie wycinek."
   ],
   [
    "Ciche objawy",
    "Niedosłuch w jednym uchu, zmiana charakteru, obijanie się o framugi. Guz rzadko zaczyna się od bólu głowy z podręcznika, a obrzęk tarczy ma mniejszość chorych."
   ]
  ],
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
   },
   {
    "tytul": "Meningiomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/meningiomas",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Primary Brain Lymphomas",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/primary-brain-lymphomas",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Pituitary Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/pituitary-tumors",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Vestibular Schwannoma",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-07",
    "url": "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/vestibular-schwannoma",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Spinal Tumors",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-05",
    "url": "https://www.msdmanuals.com/professional/oncology/central-nervous-system-tumors/spinal-tumors",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_urazy",
  "grupa": "urazy",
  "who": "prof",
  "t": "Uraz głowy: kto się pogorszy",
  "fig": "g_urazy",
  "choroby": [
   "wstrzasnienie_mozgu",
   "krwiak_nadtwardowkowy",
   "ostry_krwiak_podtwardowkowy",
   "przewlekly_krwiak_podtwardowkowy",
   "stluczenie_mozgu",
   "dai"
  ],
  "hasla": [
   "Skala Glasgow (GCS)",
   "Wgłobienie",
   "Leki obniżające ciśnienie śródczaszkowe"
  ],
  "sl": [
   [
    "Kształt krwi",
    "Soczewka: nad oponą, krew tętnicza, pędzi. Sierp: pod oponą, krew żylna. Ciemny sierp u seniora: krwiak sprzed tygodni."
   ],
   [
    "Tempo",
    "Godziny: krwiak nadtwardówkowy. Tygodnie: przewlekły podtwardówkowy, o którego początku nikt nie pamięta. Od pierwszej sekundy w śpiączce przy prawie ładnym obrazie: uraz aksonalny."
   ],
   [
    "Patrz na trend",
    "Jeden wynik GCS to zdjęcie, a kolejne to film. Spadek o dwa punkty, nierówne źrenice, wymioty albo senność: wracamy pod tomograf."
   ],
   [
    "Pułapki",
    "Zapach alkoholu niczego nie tłumaczy, dopóki nie ma obrazu. Leki przeciwkrzepliwe robią z błahego upadku poważny uraz. Steroid w urazie głowy szkodzi."
   ]
  ],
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
  ]
 },
 {
  "id": "g_metaboliczne",
  "grupa": "metaboliczne",
  "who": "vas",
  "t": "Metabolizm i trucizny: mózg jako czujnik",
  "fig": "g_metab",
  "choroby": [
   "hipoglikemia",
   "hiponatremia",
   "demielinizacja_osmotyczna",
   "wernicke",
   "encefalopatia_watrobowa",
   "niedobor_b12",
   "metanol",
   "tlenek_wegla"
  ],
  "hasla": [
   "EEG",
   "Rysunek zegara i spirali",
   "Układ autonomiczny"
  ],
  "sl": [
   [
    "Symetria",
    "Trucizna i zły skład krwi działają na cały mózg naraz. Splątanie, senność, trzepotanie rąk, ale zwykle bez niedowładu połowy ciała. Wyjątek: hipoglikemia potrafi udać udar."
   ],
   [
    "Pierwsze pięć minut",
    "Cukier z palca, sód, gazometria. Podejrzenie niedoboru tiaminy: podajemy ją od razu, przed glukozą lub razem z nią. Czekanie na wynik kosztuje pamięć."
   ],
   [
    "Wspólny dom, wspólny powód",
    "Kilka osób z bólem głowy bez gorączki: tlenek węgla. Kilka osób z zamglonym widzeniem po imprezie: metanol. Zawsze pytajcie, kto jeszcze choruje."
   ],
   [
    "Nie naprawiaj za szybko",
    "Mózg przyzwyczaił się do niskiego sodu. Gwałtowna poprawa wyniku niszczy most, a objawy przychodzą po kilku dniach, gdy wszyscy już odetchnęli."
   ]
  ],
  "zrodla": [
   {
    "tytul": "Hypoglycemia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-12",
    "url": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Hyponatremia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyponatremia",
    "dostep": "2026-12-24"
   },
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
    "tytul": "Portosystemic Encephalopathy",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-08",
    "url": "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/portosystemic-encephalopathy",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Vitamin B12 Deficiency",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-b12-deficiency",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Subacute Combined Degeneration",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-03",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/subacute-combined-degeneration",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Symptoms and Treatment of Specific Poisons",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/symptoms-and-treatment-of-specific-poisons",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Carbon Monoxide Poisoning (G.F. O'Malley, R. O'Malley)",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-04",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning",
    "dostep": "2026-12-22"
   },
   {
    "tytul": "Electroencephalography",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-06",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-tests-and-procedures/electroencephalography-eeg",
    "dostep": "2026-12-24"
   }
  ]
 },
 {
  "id": "g_nasladowcy",
  "grupa": "nasladowcy",
  "who": "rad",
  "t": "Naśladowcy: kiedy to nie to",
  "fig": "g_nasl",
  "choroby": [
   "majaczenie",
   "zaburzenia_czynnosciowe",
   "psychoza",
   "choroba_zeba",
   "infekcja_wirusowa",
   "upojenie_alkoholowe",
   "bppv"
  ],
  "hasla": [
   "Rysunek zegara i spirali",
   "Odruchy i klonus",
   "TK czy MR w neurologii"
  ],
  "sl": [
   [
    "Majaczenie to pytanie",
    "Godziny lub dni, uwaga ucieka, wieczorem gorzej. To nie rozpoznanie, tylko pytanie: co je wywołało? Lek, zakażenie, pełny pęcherz, niski sód."
   ],
   [
    "Czynnościowe nie znaczy zmyślone",
    "Szukajcie dodatnich objawów, takich jak objaw Hoovera albo drżenie, które znika przy odwróceniu uwagi. Rozpoznania nie stawia się dlatego, że obraz jest prawidłowy."
   ],
   [
    "Zanim zadzwonisz do psychiatry",
    "Pierwsza psychoza z gorączką, napadem, wahaniem przytomności lub ruchami mimowolnymi jest neurologiczna, dopóki nie wykażecie, że jest inaczej."
   ],
   [
    "Proste przyczyny",
    "Ząb udaje neuralgię, grypa zapalenie opon, a kryształek w uchu udar pnia. Zawroty trwające sekundy przy obrocie w łóżku: ucho. Zawroty ciągłe z dwojeniem: pień."
   ]
  ],
  "zrodla": [
   {
    "tytul": "Delirium",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/delirium",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Functional Neurological Symptom Disorder",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-06",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/somatic-symptom-and-related-disorders/functional-neurological-symptom-disorder",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Schizophrenia",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-01",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/schizophrenia-and-related-disorders/schizophrenia",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Pulpitis",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/dental-disorders/common-dental-disorders/pulpitis",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Influenza",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-08",
    "url": "https://www.msdmanuals.com/professional/infectious-diseases/respiratory-viruses/influenza",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Alcohol Toxicity and Withdrawal",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2026-11",
    "url": "https://www.msdmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcohol-toxicity-and-withdrawal",
    "dostep": "2026-12-24"
   },
   {
    "tytul": "Benign Paroxysmal Positional Vertigo",
    "wydawca": "MSD Manual Professional Edition",
    "aktualizacja": "2025-10",
    "url": "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/benign-paroxysmal-positional-vertigo",
    "dostep": "2026-12-24"
   }
  ]
 }
];
