# Neurosala: instrukcja dla agenta

Hobbystyczna gra przeglądarkowa: symulator neurochirurgii w stylu gier VGA z lat 90., inspirowany mechaniką *Life & Death II: The Brain* (1990). Gramy we dwóch, nie na sprzedaż. Język gry i komunikacji z Janem: **polski**. Prompty do generatorów: **angielski**.

Obecna gra to jeden plik `index.html`. Cała grafika jest rysowana kodem (canvas + paleta z ditheringiem). Celem jest zastąpienie jej prawdziwym pixel artem i dodanie mechanik badania i operacji z oryginału.

## Zasady (obowiązują zawsze)

1. **Prawa autorskie.** Nie używamy niczego z oryginalnej gry: żadnych zrzutów, sprite'ów, tekstów ani dźwięków w repo. Zrzuty z oryginału mogą leżeć tylko lokalnie w `reference/` (folder jest w `.gitignore`) i służą wyłącznie do porównania **poziomu detalu, rozdzielczości, liczby kolorów i tempa animacji**. Nigdy nie podajemy ich generatorowi jako obrazu wejściowego (img2img, style reference, inpainting) i nigdy nie przerysowujemy kadrów 1:1. Nazwy „Life & Death” nie używamy w grze.
2. **Budżet.** Przed każdą partią generowania sprawdź koszt (Retro Diffusion ma darmowe szacowanie kosztu w MCP). Limit bez pytania: 3 USD na partię i 10 USD na serwis łącznie. Powyżej zapytaj Jana.
3. **Klucze API** są tylko w konfiguracji MCP / zmiennych środowiskowych Jana. Nigdy nie zapisuj ich w repo, logach ani commitach.
4. **Medycyna.** Treść medyczna musi zgadzać się z aktualnymi wytycznymi (patrz encyklopedia w `index.html`). Grafika bez drastyczności: realistyczna, ale schematyczna, jak w atlasie.
5. **Commity** małe i opisowe, po polsku: `grafika: izba przyjęć (wariant 2)`, `potok: paleta`. Surowe wyniki z generatora (`art/raw/`) nie trafiają do repo, tylko obrobione pliki w `assets/`.

## Narzędzia

- **Retro Diffusion** (MCP `retrodiffusion`): sceny, zbliżenia, warstwy pola operacyjnego, ikony narzędzi. Najlepsza jakość statycznego pixel artu.
- **PixelLab** (MCP `pixellab`): postacie i animacje (źrenica, ręka, młoteczek, profesor, mentorka), inpainting kolejnych warstw pola operacyjnego.
- **Potok w Pythonie** (`tools/`, wymaga `pip install -r tools/requirements.txt`):
  - `palettize.py`: wymusza wspólną paletę `art/palette.hex` na każdej grafice.
  - `sheet.py`: tnie arkusz na klatki albo skleja klatki w atlas + JSON.
  - `hitmask.py`: sprawdza maski stref do klikania (kolor = strefa) i zapisuje legendę JSON.
  - `contact.py`: arkusz podglądu wielu grafik w powiększeniu ×3 do przeglądu.
- Każdą wygenerowaną grafikę **obejrzyj** (Read na PNG) i oceń wg listy kontrolnej poniżej, zanim przejdziesz dalej.

## Styl

Szczegóły w `art/STYLE.md`. W skrócie: ekran 320×200, VGA, paleta 64 kolorów, czyste piksele bez antyaliasingu, kontur ciemny, światło z lewej góry, chłodne szpitalne zielenie i błękity + ciepła skóra i czerwienie. Interfejs jak w obecnej grze (wypukłe szare przyciski, pikselowe fonty).

## Etapy

Pracuj etap po etapie. Po każdym etapie: commit, `git push`, krótkie podsumowanie dla Jana z arkuszem podglądu (`contact.py`) i pytanie, czy iść dalej.

### Etap 1: próba stylu (budżet ~1 USD)
1. Sprawdź, czy oba serwery MCP odpowiadają (lista narzędzi, saldo, szacowanie kosztu).
2. Wygeneruj 3 próbki z `art/assets.json`: `scene_er`, `close_eye`, `or_skin`, po 2–3 warianty każdej, w Retro Diffusion.
3. Przepuść przez `palettize.py`, zrób arkusz `contact.py`, pokaż Janowi.
4. Zapisz wybrane ustawienia (model, styl, rozmiar, prompt bazowy, dithering) w `art/STYLE.md` w sekcji „Ustalone ustawienia”. Od tej pory trzymaj się ich.

### Etap 2: grafiki statyczne
Wszystkie pozycje z `assets.json` o `"stage": 2` (lokacje, ikony narzędzi, portrety). Maks. 3 próby na grafikę. Zapis: `assets/<id>.png` + wpis w `assets/manifest.json`.

### Etap 3: animacje badania i postacie (PixelLab)
Pozycje `"stage": 3`: oko ze zwężającą się źrenicą, ręka unoszona i opadająca (wersja zdrowa i z niedowładem), młoteczek, stopa przy objawie Babińskiego, profesor przy tablicy, mentorka mówiąca. Klatki → `sheet.py` → atlas.

### Etap 4: pole operacyjne w warstwach
Pozycje `"stage": 4`. Najpierw baza `or_skin`, potem każda kolejna warstwa przez **inpainting na tej samej bazie**, żeby geometria się zgadzała (ucho, kontur głowy, okno kostne w tym samym miejscu). Wszystkie warstwy 320×208, ten sam kadr.

### Etap 5: wpięcie w grę
1. Ładowanie atlasów i manifestu w `index.html` (grafiki jako pliki obok, nie base64).
2. Zastąpienie rysowania kodem prawdziwymi grafikami, z zachowaniem logiki gry.
3. Strefy klikania z masek (`art/masks/`, `hitmask.py`), odczyt koloru piksela maski.
4. Nowe mechaniki badania jak w oryginale:
   - latarka prowadzona myszą nad okiem, przytrzymanie przycisku → płynne zwężenie źrenicy (prawa leniwie, lewa szybko);
   - próba opadania ręki: chwyć rękę (przytrzymaj), unieś ruchem w górę, puść → ręka opada; po stronie niedowładu szybciej;
   - młoteczek z zamachem, odruch;
   - kreślenie podeszwy (przeciągnięcie) → paluch w górę po lewej;
   - ucisk na ból przy ocenie GCS.
5. Sprawdź całe przejście przypadku w przeglądarce (np. Playwright) na wszystkich poziomach trudności.

### Etap 6: publikacja
GitHub Pages z gałęzi `main`, katalog główny. Link dla Jana i kolegi.

## Lista kontrolna jakości grafiki
- [ ] Czytelna w 320×200 przy powiększeniu ×3: od razu widać, co to jest.
- [ ] Tylko kolory z `art/palette.hex` (po `palettize.py`).
- [ ] Brak rozmytych krawędzi, brak „AI-owych” artefaktów (dodatkowe palce, zniekształcony tekst, symetria twarzy).
- [ ] Spójna perspektywa i światło z resztą zestawu.
- [ ] Brak tekstu w grafice (napisy robi gra).
- [ ] Nic nie przypomina konkretnego kadru z oryginału.
- [ ] Medycznie wiarygodne: strona prawa/lewa, położenie ucha, kształt cięcia, tętnica oponowa środkowa nad uchem.

## Druga faza: więcej przypadków (od 2026-12-21)

Cel Jana: przypadki z mieszanymi objawami, żeby nie istniał jeden algorytm; rozbudowana encyklopedia z łatwą nawigacją przy każdym przypadku; więcej wykładowców z różnymi animacjami (stary profesor z lampą naftową + dwie nowoczesne postacie, dobierane do przypadku i badania).

Zasada projektowa: **każdy przypadek łamie jakiś nawyk z innego**. Przykłady: w krwiaku nadtwardówkowym nie otwiera się opony, w podtwardówkowym trzeba; w urazie steroidy szkodzą, w guzie z obrzękiem są wskazane; w urazie nie obniża się ciśnienia, w niezabezpieczonym tętniaku tak; w urazie badaniem z wyboru jest TK, w guzie rezonans z kontrastem; nie każdy krwiak się operuje.

### Etap 7: silnik przypadków
Refaktor `index.html`: dane przypadku (`CASES`) zamiast stałych: pacjent, wywiad, wyniki badań przy łóżku, zlecenia i ich wyniki, obraz TK/MR (proceduralny), rozpoznania, decyzje, procedura na sali (kraniotomia z oponą zamkniętą/otwartą, otwory + dren, drenaż komorowy), pytania na OIOM-ie, wykłady i hasła encyklopedii przypisane do przypadku. Przypadek 1 ma działać jak dotąd.

### Etap 8: nowe przypadki
1. Krwiak nadtwardówkowy, uraz (jest).
2. Ostry krwiak podtwardówkowy lewostronny u 74-latki na warfarynie: odwrócenie antykoagulacji (koncentrat czynników zespołu protrombiny + wit. K) przed operacją, afazja, kraniotomia z otwarciem opony.
3. Przewlekły krwiak podtwardówkowy u 81-latka (upadki tygodnie temu, splątanie, niedowład, aspiryna): dwa otwory trepanacyjne, płukanie, dren podtwardówkowy; kraniotomia to błąd.
4. Mały krwiak nadtwardówkowy u 19-latki po alkoholu (GCS obniżony przez alkohol, krwiak < 30 cm³, bez przesunięcia): leczenie zachowawcze i kontrolne TK; operacja to błąd.
5. Krwotok podpajęczynówkowy z tętniaka, ostre wodogłowie: drenaż komorowy, nimodypina, angio-TK, zabezpieczenie tętniaka (koiling), ciśnienie skurczowe < 160.
6. Guz płata czołowego z napadem padaczkowym: rezonans z kontrastem, deksametazon, lek przeciwpadaczkowy, operacja planowa.

### Etap 9: wykładowcy i grafiki
Trzech wykładowców (prof. Wiesław Krajewski: stara sala, lampa naftowa, kreda; neuroradiolożka z nowoczesną salą i ekranem; młody neurochirurg naczyniowy w pracowni symulacji). Kilka animacji na postać. Nowe sceny izby przyjęć dla pacjentów, sale wykładowe, baza pola operacyjnego do drenażu komorowego.

### Etap 10: encyklopedia i wykłady
Encyklopedia z tagami przypadków: zakładka „Ten przypadek”, linki z karty pacjenta i wykładów, „zobacz też”, wyszukiwarka. Wykłady do każdego przypadku, wykładowca dobrany do tematu.

### Etap 18: dramat, głosy i ryzyko (od 2026-12-24)
1. **Głosy.** Grają nagrania (etap 21), okna ustawień głosów już nie ma. Głosu przeglądarki w rozgrywce nie ma (tylko strona `#wymowa`): kwestia bez nagrania jest niema i trafia do `VOICE.brak`. Słowa, które syntezator czyta źle, dopisuj do słownika `PRON`, a trudne wyrazy do `TRUDNE` (strona testowa `index.html#wymowa`).
2. **Poziomy w trybie detektywa** (`KDIFF`): Nauka bez konsekwencji; Rezydent (`risk: 1`) — złe badanie albo zwłoka pogarsza stan chorego; Specjalista (`risk: 2`) — chory może umrzeć, a w trakcie badania pojawia się nagły objaw z kilkoma sekundami na jedną właściwą czynność.
3. **Dane.** Każde szkodliwe badanie i każdy nagły objaw ma wpis w `data/choroby.js` (`szkodzi`, `nagle`) ze źródłem z listy `zrodla` tej choroby. W przypadku: `zlecenia.*.ryz` (z `zanim`: dowody, które zabezpieczają badanie), `nagly`, `zwloka`, `leczenie[].smierc`, `niesmiertelny`.
4. **Epilogi.** `sceny.{dobry,zly,smierc}` = grafika (`img`), efekt (`fx`: snieg, kurz, lampa, noc, cisza) i dialog `d: [[kto, tekst]]`; `kto` to `kruk`, `tekst`, rezydent, `pac` albo id osoby z przypadku. Zły i śmiertelny epilog poważny, bez drastyczności.
5. **Kontrola.** `python tools/check_data.py` sprawdza też `ryz`, `nagly` i sceny; grafiki dodaje `tools/grafiki_e18.py`.

## Trzecia faza: tryb detektywa (od 2026-12-22)

Pełny projekt: **`docs/TRYB-DETEKTYWA.md`**. Przeczytaj go przed każdym etapem z tej fazy. Zakres: neurologia i neurochirurgia. Mechanika przygodowa (rozmowy, przedmioty, tablica hipotez), nie symulacja laboratorium. Grafika dalej pixel art z Retro Diffusion i PixelLab.

Dodatkowe zasady tej fazy:
- **Postacie własne.** Doc. Ignacy Kruk i jego zespół to nasze postacie. Nie używamy imion, nazw, powiedzonek, wyglądu ani fabuł odcinków z seriali (tabela „Granice” w `docs/TRYB-DETEKTYWA.md`).
- **Źródła medyczne obowiązkowe.** Każdy rekord w `data/choroby.js` i każdy przypadek ma pole `zrodla` z linkami, które naprawdę otworzyłeś. Bez źródła nie dodajesz. Nie wymyślasz wartości laboratoryjnych. Dawek leków nie podajesz.
- **Gra działa bez serwera.** Dane jako pliki `.js` ustawiające zmienne globalne (`window.CHOROBY`, `window.PRZYPADKI_D`), ładowane zwykłym `<script src>`.

### Etap 11: baza chorób
`data/choroby.js` z rekordami według schematu z punktu 5 projektu, najpierw dla chorób z przypadków 1–12 z listy. Encyklopedia czyta z bazy (zachowaj dotychczasowe hasła). Arkusz kontrolny: tabela choroba → liczba źródeł → data dostępu.

### Etap 12: nowe badania przy łóżku
Mechaniki z punktu 3 projektu: nerwy czaszkowe, rozszerzona latarka (reakcja na zbliżanie, zespół Hornera), próba z lodem, męczliwość, móżdżek i chód, mapa czucia, lampa szczelinowa, dno oka, punkcja lędźwiowa z ryzykiem. Każda mechanika „fizyczna” (przeciąganie, przytrzymanie), jak latarka i próba opadania ręki. Grafiki i animacje według `art/assets.json` (dopisz nowe pozycje).

### Etap 13: tablica różnicowa i zespół
Ekran gabinetu Kruka: tablica z hipotezami i dowodami (przeciąganie dowodów pod hipotezy, skreślanie), skrzynka dowodów, odprawa z trzema rezydentami (każdy proponuje hipotezę zgodnie ze swoim charakterem), mechanika „olśnienia”. Postacie: Kruk i trójka rezydentów jako sprite'y z kilkoma klatkami (PixelLab).

### Etap 14: rozmowy i wizyty domowe
Drzewka dialogowe, ukrywane informacje i przedstawianie dowodu w rozmowie. Scena wizyty domowej point-and-click z maską stref (`hitmask.py`). Dni i godziny dyżuru, rozwój choroby między dniami.

### Etap 15: pierwsze trzy przypadki detektywistyczne
Z tabeli w projekcie: 1 (tlenek węgla), 9 (miastenia) i 12 (wodogłowie normotensyjne, z operacją: zastawka). Każdy grywalny od przyjęcia do epilogu na wszystkich poziomach trudności; przejście sprawdzone w przeglądarce.

### Etap 16: sala operacyjna, więcej realizmu
Panel kroplówek i leków z własnymi ikonami, reakcje anestezjologa, EtCO₂ i ciśnienie śródczaszkowe na monitorze, błędy płynowe (np. 5% glukoza w urazie mózgu). Nowe procedury dla przypadków z tabeli (zastawka, mikrodekompresja, odbarczenie przysadki, odbarczenie kanału kręgowego).

### Etap 17: grafiki badań w trybie detektywa
1. Zaległe grafiki etapu 12 (`popupEyes`, `popupFace`, `popupFN`, `popupGait`, `popupSens`, `popupSlit`, `popupFundus`, `popupLP`) zamiast rysowania kodem. Mechanika bez zmian; ruchome warstwy (tęczówki, powieka, ręka w próbie palec–nos) dalej składa kod.
2. Nowe badania z animacją: pola widzenia, objawy oponowe, odruch dwugłowy i skokowy z klonusem, próba Romberga, spirala i zegar, karty do nazywania, liczenie do 50 i spirometr, USG pęcherza, połykanie wody. W `data/choroby.js` pole `przy_lozku` (`b` badanie, `t` typowy wynik, `zrodlo`); każda choroba ma własną spiralę i zegar.
3. Wyniki jako obrazy: pole `obraz` w zleceniu przypadku (`kObraz`: skan, EMG, EEG, płyn mózgowo-rdzeniowy).
4. Sceny wizyt (`wizyta`, `wizyty`), zbliżenia do obserwacji Kruka (`zblizenie`), gabinet, pracownie.

Grafiki składa `tools/etap17_grafiki.py`, dane sprawdza `python tools/check_data.py`. Skany i rysunki pacjentów są schematyczne, nie diagnostyczne.

### Etap 20: wyższa rozdzielczość grafik (od 2026-12-24)
1. **Sceny 512×320** (gabinet Kruka 512×192): izby przyjęć, epilogi, kryzysy, wizyty domowe, hol, OIOM, sale wykładowe, ekran tytułowy. Gra dalej liczy wszystko w układzie logicznym 320×200: lista `HDART` w `index.html` mówi, które grafiki są w podwójnej skali, `scCv`/`bgi`/`hdS` skalują płótno, `pt()` zwraca współrzędne logiczne, więc maski stref (`art/masks/`, 320×200) i kliknięcia zostają bez zmian.
2. **Portrety 192×192** zamiast 96×96 (`port_*`), kadr liczony z `naturalWidth`.
3. **Siatka części ciała** w klasycznej izbie (`patientSVG`) ma osobne wymiary dla każdej grafiki: tabela `POZA` (opis nad nią). Zbliżenia w kryzysie: `ZOOMHD[id] = {g: głowa, n: nogi, z: źrenica}` w pikselach grafiki. Po każdej nowej izbie przyjęć sprawdź nakładkę (`tools/` + arkusz podglądu) i popraw oba wpisy.
4. **Skrypty:** `tools/grafiki_512.py` (paletyzacja, kopiowanie do `assets/`, manifest z CRLF, wpis do `HDART`), `tools/maski_512.py` (prostokąty stref → maski → `hitmask.py`).
5. Pacjent w izbie przyjęć zawsze w kadrze z góry, głowa u góry na osi, stopy odkryte: inaczej siatka części ciała nie pasuje.

### Etap 21: nagrane głosy (od 2026-12-24)
1. Wszystkie stałe kwestie mają nagrania z ElevenLabs (model v3): `assets/glosy/<skrót tekstu>.mp3`, spis w `data/glosy.js`. Gra odtwarza zwykłe pliki, więc działa u każdego bez klucza. Kwestii mówionych nie składa się w locie (liczby pokazuje monitor), bo nie da się ich nagrać; `glosy.py` zatrzyma się na takiej kwestii anestezjologa. `glosy.py` dopisuje też `?v=` do plików danych w `index.html`: uruchom go po każdej zmianie w `data/`, inaczej przeglądarka może trzymać stary plik.
2. **Po każdej zmianie kwestii albo nowym przypadku:** `python tools/glosy.py` (szacunek), potem `--generuj`. Zmiana jednej litery w kwestii zmienia skrót i wymaga nowego nagrania.
3. Obsada: `tools/glosy_obsada.json`, każda postać ma własny głos. Rodzime polskie głosy, bez podrabiania prawdziwych osób. Dźwięk czysty, tylko z wyrównaną głośnością (decyzja Jana).
4. Klucz tylko w zmiennej `ELEVENLABS_API_KEY`, nigdy w grze ani w repo. Oryginały w `art/raw/glosy/`, poza repo.

### Etap 22: kolejne przypadki detektywa (od 2026-12-24)
1. Gotowe: `wil` (choroba Wilsona), `szy` (rozwarstwienie tętnicy szyjnej), `wer` (encefalopatia Wernickego), `bor` (neuroborelioza), `kzm` (kleszczowe zapalenie mózgu z surowego mleka), `zyl` (zakrzepica zatok żylnych), `kil` (kiła układu nerwowego), `ins` (insulinoma), `cys` (wągrzyca mózgu), `oph` (*Ophidascaris robertsi*). Razem 19 przypadków.
2. Klucze w `bedmap` muszą pasować do tekstu, który silnik naprawdę zapisuje (np. źrenice: „zespół Hornera L”). Sprawdza to dopiero przejście przypadku w przeglądarce, `check_data.py` tego nie widzi.
3. Poziomy przypadków są tylko 1–4: przypadek z `poziom: 5` nie pokaże się w menu. W rozmowie jedna odpowiedź daje jeden dowód (`daje` to napis, nie lista).
4. Grafiki: surowe pliki do `art/raw/e22/` albo `art/raw/e23/`, potem `python tools/grafiki_e22.py` lub `tools/grafiki_e23.py` (paleta, manifest, `ARTN`, `HDART`, schematyczne skany). Paleta nie ma zieleni liści: `zielen()` w `grafiki_e23.py` kieruje zielone piksele do zieleni z palety, żeby rośliny nie były brązowe.
5. Nowa izba przyjęć wymaga wpisu w `ZOOMHD`, nowa wizyta: prostokątów w `tools/maski_512.py` i linii `<script src="assets/<scena>.hit.js">` w `index.html`.

### Etap 23: operacja w „Lokatorze” (od 2026-12-25)
1. Tryb sali `lar` (`oph_op`): własna sekwencja 18 kroków w tabeli `LAS` (narzędzie, widok, podpowiedź), obsługa w `larDown`/`larMove`/`larTick`, rysunek w `drawLar`. Wszystkie widoki 512×332 (skóra to `or_skin`, reszta `lar_*`) (`tools/grafiki_lar.py`, surowe w `art/raw/lar/`).
2. Współrzędne (`LAB` okno kostne, `LAC` ognisko na korze, `LAO` jama, `LAS_` szalka) są w pikselach obrazu: po podmianie grafiki trzeba je sprawdzić.
3. Larwę rysuje kod (`larWorm`), bo musi się ruszać i wysuwać za kleszczykami. Kwestie z głosem na sali: `larMow('kto','tekst')`, zbiera je `tools/glosy.py`.
4. Nowy zabieg najlepiej budować tak samo: malowane widoki i tabela kroków zamiast dokładania wyjątków do silnika kraniotomii.

### Etap 24: operacja przysadki i mikrodekompresja (od 2026-12-25)
1. Wspólny silnik kroków `SEQ[tryb]`: krok to `[narzędzie, widok, podpowiedź, {r, ...}]`, rodzaje `klik`, `razy`, `punkty`, `slad`, `plyn`, `wyjmij`, `unies`. Obsługa `opDown`/`opMove`/`opTick`, pomyłki zależne od miejsca w `opBad`, rysunek w `drawOp`, tacka w `TRAY`. Tryb `lar` korzysta z tych samych pomocników, ale ma własną obsługę.
2. Kolejność kroków według stron Mayfield Brain & Spine (źródła w `pit_op` i `tn_op`).
3. Grafiki: `tools/grafiki_op2.py`. Różowa śluzówka i guz mają zawężoną paletę (`wezsza`), bo zwykła paletyzacja dawała fiolet i pomarańcz w cieniach.

### Etap 25: zastawka i kręgosłup (od 2026-12-25)
1. Tryby `shunt` (`nph_op`) i `spine` (`ces_op`) też działają na `SEQ`; stary kod usunięty. Rysuje je `drawOp3`. Silnik kraniotomii obsługuje już tylko krwiaki, otwory i drenaż komorowy.
2. Nowe pola kroku: `kol` z `kd` (dopuszczalne zejście z toru) i `km` (komunikat błędu), `U` (punkt i kierunek dla `unies`), `out` i `R` (dla `wyjmij`), `at` (dla `razy`).
3. Worek oponowy to osobna warstwa (`spi_worek` na `spi_tlo`), którą `opWorek` przesuwa razem z korzeniami. Komory na przekroju powiększa `tools/grafiki_op3.py` (`komory`).
4. Źródła: MedlinePlus (zastawka), Mayfield i RJAH (krążek). Nacięcia żółtego więzadła i końcowej kontroli elewatorem te źródła nie opisują.

### Etap 26: klasyczne operacje krwiaków (od 2026-12-25)
1. Krwiaki (`edh`, `asdh`, `csdh` i kraniotomie bez trybu) zachowują własny silnik z dowolnym wyborem miejsca otworów i strony. Po założeniu haków pole rysuje `drawKl` w malowanym widoku 512×332; `KLP` przelicza punkt gry (800×520) na obraz, `fieldPt` odwrotnie. `KLO` to owal kości na `kl_kosc`: po podmianie grafiki trzeba go sprawdzić. Dla lewej strony obraz jest odbijany.
2. Drenaż komorowy (`evd`) działa na `SEQ`, z krokami wspólnymi z zastawką.
3. Płukanie przewlekłego krwiaka widać w przekroju (`KLW`, `kl_przekroj` + warstwa `kl_krwiak`).
4. Grafiki: `tools/grafiki_op4.py`. Test: `review/test/klas.py`.

### Sale wykładowe (od 2026-12-25)
1. Sale `scene_lecture`, `scene_lec_rad`, `scene_lec_sim` mają 512×320, wykładowcy `lek_*` klatki 128×160 w tej samej gęstości. Płótno 1024×640, układ logiczny 640×400 (skala 1,6), bez `HDART`.
2. `LECT[kto]`: `at` to położenie postaci, `st` środek stóp (cień), `tab` wnętrze tablicy, wszystko w układzie logicznym. Kolejność klatek: `RUCH` i `RUCH2`.
3. Rysunek sam dopasowuje się do tablicy (`figBox`). Grafiki: `tools/grafiki_wykl.py`, podgląd: `review/test/wykl.py`.

### Gabinet Kruka (od 2026-12-25)
1. `scene_office` ma 512×192 (w `HDART`), układ logiczny 320×120. Kruk to `kruk_kawa` (ta sama postać co w przerwie na kawę), rezydenci `char_*` mają klatki 128×160, stopy na y=153; miejsca na podłodze w `KMIEJ`, cień `cien`, tablica na tle x 107–212, y 13–67.
2. Portret dr Zaręby `char_mentor` 128×128 (5 min), ikony `ico_*` 64×64, sylwetka `map_body` 240×320 malowana w całości: `drawNeuro` podświetla okolicę mieszaniem kolorów, kształty okolic dalej są w kodzie i muszą pasować do obrazu.
3. Zespół na sali (`scene_team` 320×192, klatki 128×192). Wszystko składa `tools/grafiki_reszta.py`; `grafiki_gab.py` i `grafiki_tm.py` robią stare, mniejsze wersje. Podgląd: `review/test/gab2.py`, `mapa.py`.

### Narzędzia pod wskaźnikiem (od 2026-12-25)
`LTIP` w `index.html` podaje dla każdej ikony narzędzia, gdzie na niej jest czubek (i czy ją odbić), żeby wypadł w środku krzyżyka. Nowe narzędzie na sali albo podmieniona ikona = nowy wpis. Podgląd: `review/test/kursor.py` (wszystkie operacje), `czubek.py` (wszystkie narzędzia i portrety w epilogach).

### Pracownie, skany i skóra głowy (od 2026-12-25)
1. `tools/grafiki_reszta.py`: `scene_mri/eeg/emg/lightbox` 512×320 (w `HDART`), `scene_or` 512×320, `or_skin`, `or_skin_hair`, `or_tss` 512×332, `or_pas` (pas obłożenia nad głową przy krwiakach), zespół na sali, wszystkie skany 256×256.
2. Pole operacyjne ma jeden układ 512×332 także na skórze: `LAT`, `LAP`, `MVT`, `MVP`, `KOT`, `KOP`, `DRE` i odległości `d` są w pikselach obrazu.
3. Współrzędne `w` skanu w przypadkach dalej liczą się w układzie 128×128. Po przerysowaniu skanu porównaj go z opisem: generator lubi osłabić zmianę chorobową, dlatego `angio`, `mrv` i `zanik` rysuje kod.
4. `tools/etap17_grafiki.py`, `grafiki_e22.py` i `grafiki_e23.py` robią stare skany 128×128: po ich uruchomieniu uruchom `grafiki_reszta.py`. Tak samo po `grafiki_tm.py`.
5. Podgląd: `review/test/reszta.py`, operacje: `lar.py`, `op2.py`, `klas.py`.

### Próba palec–nos (od 2026-12-25)
Pacjent to `bad_fncialo` (tułów bez bliższej ręki: m, k, sm, sk) i `bad_fnreka` (ramię, przedramię, rękaw w skali ×4, obracane w grze w barku i łokciu). Punkty w `FNP`, rysunek `fnPac`; lewa ręka to odbicie całej sceny. Ta sama postać jest w liczeniu do 50. Grafiki: `tools/grafiki_bad3.py`, podgląd: `review/test/fn.py`.

### Termin w pilnych przypadkach (od 2026-12-25)
`kTerm` pokazuje nad tablicą, ile zostało do końca dnia `pilne` (albo do dnia przed `zwloka.od`). Każda czynność zabierająca czas idzie przez `kStop(godziny, czynność)`, która pyta, gdy przekroczyłaby termin. Nową czynność kosztującą czas podłącz tak samo.

### Rozmowy (od 2026-12-25)
Powitanie (węzeł `start`) pada raz na przypadek. Po odpowiedzi lista pytań zostaje na ekranie (`kPyt`), pytania pogłębiające pojawiają się pod zadanym, więc odnośniki powrotne do `s` w danych nie są pokazywane.

### Leczenie wspomagające i licznik przy łóżku (od 2026-12-25)
1. Zły epilog daje tylko brak leczenia **kluczowego** (`ok: 1`): przyczynowego albo ratującego życie, albo decyzja, która mu przeczy. Leki objawowe, nadzór i zalecenia na później to zawsze `pom`. Zbędny lek, który o niczym nie rozstrzyga, ma `maly: true` i scenę `skutek: {img, fx, d}` (−25 pkt, epilog dobry). Każde zalecenie z osobna sprawdza `review/test/zasady.py`. Zalecenie, którego pominięcie nie tłumaczy złego epilogu, ma `pom: true` i własną scenę `brak: {img, fx, d}` (skutek i naprawa przez zespół), graną przed dobrym epilogiem. Punkty przepadają tak samo. Pilnuje tego `check_data.py`.
2. Zegar jest wszechobecny: pasek `kBedCz` stoi pod menu w gabinecie, a `openM` wstawia go do każdego okienka (rozmowa, wizyta, wynik), aż do zatwierdzenia leczenia. Przy łóżku `kBedCz` pokazuje pozostały czas i koszt ostatniego badania, także w okienku badania. Czas przy łóżku zabieraj tylko przez `kBedMin(minuty)` albo `bAdv`. Kontekst `BCTX` znika po wyjściu od łóżka i na wizycie.
3. Podgląd: `review/test/epi_pom.py`, `czas.py`; tryby `pom` i `klucz` w `t2.js`.

### Cofanie (od 2026-12-25)
1. Klasyczne przypadki: `snapshot(nazwa)` woła się **przed** zmianą stanu (zlecenie, decyzja, zalecenie na OIOM-ie, błąd); `undo` wraca o krok, najwyżej 5 kroków. Limit z `DIFF.undos`: Nauka bez limitu, Rezydent 3, Specjalista 0.
2. Gabinet Kruka: rozpoznanie cofa się bez kosztu do chwili zatwierdzenia leczenia (`kBackBoard`), ostatnie zlecenie cofa `kUndo` (czas, stan, dowody), dopóki nic innego nie zajęło czasu.
3. OIOM kończy się przyciskiem „Zakończ leczenie i zobacz wynik”, nie sam po ostatniej odpowiedzi.

### Badania przy łóżku w wyższej rozdzielczości (od 2026-12-25)
1. Postać wybiera `kogo()`: `m`, `k`, `sm`, `sk` (płeć i próg 60 lat). Każda ma komplet grafik `bad_{twarz,chod,romb,pije,spiro,cialo}_<postać>`, a `bad_klatka` jest dla `m` i `k`. Numery klatek opisuje nagłówek `tools/grafiki_bad.py`.
2. Te grafiki mają podwójną gęstość: okienko otwiera się z `sc=2` (ostatni argument `animBox`), a rysuje je `f2`. Układ logiczny i współrzędne kliknięć zostają bez zmian. Tło: `TL` (gęste) albo `TL1` (zwykłe).
3. Wynik pokazuje się dopiero po wykonaniu badania: `poBad` albo `bedDone`, nigdy w tekście startowym. Napisy na obrazie przez `plk` (plakietka, sama mieści się w kadrze) albo `dymek`.
4. Porażenia twarzy malowane są w `bad_twarz_por`: obustronne obwodowe (`sm`) i ośrodkowe po prawej (`sk`). Inne połączenia składa kod z połówek, więc do nowego przypadku lepiej domalować klatki.
5. Zbliżenia (kolano, dwugłowy, skokowy, klonus, podeszwa, ręka, oczy, lampa) mają 256 pikseli szerokości i rysuje je `klat` na całe okienko; składa je `tools/grafiki_bad2.py` (surowe w `art/raw/hd2/`). Kolano: `bad_kolano` to podudzie obrócone o `KAT` stopni, `bad_mlot` to osobna warstwa młoteczka, wysokość wyrzutu liczy kod. Oczy: `bad_oczy` bez tęczówek, `bad_tecz`, szpary powiekowe w `SZP` (wypisuje je skrypt do `szpary.json`; po zmianie grafiki przepisz je do `index.html`).
6. Najtaniej w PixelLab: cztery klatki kluczowe na jednym arkuszu 512x512 w `edit_image`, potem `animate_image` od pierwszej do ostatniej klatki.
7. Testy: `review/test/bad.py <katalog> [m|k|sm|sk]` (zrzuty wszystkich badań) i `review/test/dow.py` (dowody w każdym przypadku).

8. Leżanka, źrenice, dno oka, punkcja, probówki, USG, palec–nos, karty, kartka, spirometr i zbliżenia Kruka (`close_*`, w `HDART`): `tools/grafiki_bad3.py` (surowe w `art/raw/hd2/`). `wr` rysuje całą grafikę w prostokącie układu okienka. Źrenice: `bad_oko` nie ma źrenicy, wielkość i odblask rysuje kod w `popupPupils`. Leżanka `bad_lez_<postać>`: klatki 0–6 kark, 8–14 Brudziński, 16–21 Kernig.
9. Porażenia twarzy (`bad_twarz_por`) są domalowane dla wszystkich czterech postaci: obwodowe i ośrodkowe po lewej, po prawej ich odbicie; obustronne obwodowe ma tylko `sm`. Klatki 0–3 składa `grafiki_bad.py`, resztę dokłada `grafiki_bad3.py`, więc po pierwszym uruchom też drugi. Przedmioty (igła, manometr, termometr, ołówek, zasłonka, lupa) to osobne grafiki, a poziom płynu i rtęci rysuje kod.

### Strony ciała w zbliżeniach (od 2026-12-26)
Kolano, stopa (podeszwa, skokowy, klonus) są narysowane jako **prawe**, ręka i dwugłowy jako **lewe**; drugą stronę robi odbicie (`odb`, ostatni argument `klat`). Rozpoznasz stronę po paluchu, kciuku i kostce bocznej. Kolano: 21 klatek co 2° (`KAT` w grze i w `grafiki_bad2.py` muszą być takie same), druga noga w tle, młoteczek 7 klatek. Podgląd: `review/test/bad.py`.

### Przerwa na kawę (od 2026-12-25)
`kFlash`: korytarz `scene_coffee` 512×192 (w `HDART`), Kruk `kruk_kawa` 112×160 i zbliżenie `kruk_zbliz` 256×192, po 9 klatek. Grafiki: `tools/grafiki_bad3.py`, podgląd: `review/test/kawa.py`. W gabinecie jest ta sama postać.

### Etap 27: dziesięć kolejnych przypadków, partia A (od 2026-12-26)
1. Gotowe: `met` (metanol), `gca` (olbrzymiokomórkowe zapalenie tętnic), `n2o` (niedobór B12 po podtlenku azotu), `cjd` (choroba Creutzfeldta-Jakoba). Razem 23. Plan partii B i C: `docs/BUDZET-10-PRZYPADKOW.md`. Grafiki: `tools/grafiki_e27.py` (surowe w `art/raw/e27/`), przejścia: `review/test/run2.py`, zrzuty: `review/test/e27.py`.
2. Nowe typy tarczy na dnie oka: `przekrwiona`, `blada_obrzek`.

### Etap 28: partia B, operacja igłowa i kroplówki (od 2026-12-26)
1. Gotowe: `rop` (ropień mózgu od zęba) i `chl` (pierwotny chłoniak, który znika po steroidzie). Razem 25. Grafiki: `tools/grafiki_e30.py` (surowe w `art/raw/e30/`).
2. Operacja igłowa: tryby `aspi` (`rop_op`) i `biop` (`chl_op`) na `SEQ`, pięć pierwszych kroków wspólnych z zastawką (`igKr`). Widok `prze` to przekrój `iga_mozg`; ropień, zmianę, igłę i strzykawkę rysuje kod. Współrzędne w pikselach obrazu: `IGC` cel, `IGP` tor, `STZ` tłok, `IGQ` probówki, `IGW` wycinki, `IGS` szkiełko.
3. Kroplówki: przedostatni slajd każdego wykładu o operacji (`PLYNY` i pole `leki` w `data/operacje.js`; nowa operacja musi je mieć). W operacjach `SEQ` i `lar` ciśnienie raz spada po znieczuleniu (`o.dip`: 1 trwa, 2 wyrównane), pomaga `nacl` albo `nora`, krew nie. Niewyrównane do końca = błąd w `finishClose`.
4. Testy: `op2.py <katalog> rop chl`, `wykl_op.py aspi biop`, dowolny zrzut: `echo "<js>" | review/test/zq.py <nazwa> [--en]`. Do `run2.py` i `runen.py` podaj pełną ścieżkę katalogu, w którym leży kopia `t2.js`.

### Etap 29: partia C, odbarczenie Chiariego i limit błędów (od 2026-12-26)
1. Gotowe: `chi` (Chiari z jamistością), `lgi` (zapalenie limbiczne anty-LGI1), `myo` (dystrofia miotoniczna), `fnd` (niedowład czynnościowy). Razem 29. Grafiki: `tools/grafiki_e31.py` (surowe w `art/raw/e31/`).
2. Nowe badania i pola `bed`: `napad` (`P`/`L`, obserwacja `popupPatrz`), `uscisk` (`popupUscisk`, miotonia), `hoover` (`P`/`L`, strona słabej nogi, `popupHoover`), `czucie.wzor: 'peleryna'` (ból i zimno bez dotyku), chód `wleczony`. Są tylko u Kruka, nie w klasycznej izbie. Wyniki `kObraz`: EMG `miotonia`, EKG `blok`.
3. Operacja `dek` (`chi_op`): 11 kroków na `SEQ`, stałe `DK*` w pikselach obrazu, widoki `dek_*`.
4. **Limit błędów** (życzenie Jana): `DIFF.spec.lim = 3`. Trzeci błąd na sali kończy operację (`opLimit`), dokańcza ją dr Zaręba, wynik najwyżej 30, u Kruka zły epilog. Liczą się tylko błędy od wejścia na salę (`s.m0`).
5. Ćwiczenia operacji mają wybór poziomu nad listą (`cwD`, `opCwicz(cid, lv)`), nie zmieniają rekordu ani zapisu.
6. Przypadek z `niesmiertelny` i nagłym objawem potrzebuje `nagly.skutek: 'trwale'` albo sceny śmierci (`check_data.py`).
7. Teksty ogólne w tłumaczeniu są wspólne („Give him water”): przy kobiecie dopisz własne tłumaczenie w `lang/en/<przypadek>.json`.

### Głos Kruka (od 2026-12-26)
Kruk jest sarkastyczny i mocny (życzenie Jana). Drwi z papierów, pośpiechu, rutyny i zespołu, **nigdy z cierpiącego chorego**. W złych i śmiertelnych epilogach jest poważny. Każda kwestia w gabinecie i na przerwie na kawę niesie prawdziwą wskazówkę, a docinek może odwoływać się tylko do faktów z przypadku. Bez powiedzonek z seriali.

### Medale za oszczędną diagnostykę (od 2026-12-26)
1. `kProg(P)` liczy próg z danych: badania dające dowody z `wymaga`, to, co musi je poprzedzać (`ryz.zanim`), plus 4 na badanie neurologiczne. Złoto do progu, srebro do +2, brąz do +5; szkodliwe badanie zostawia najwyżej brąz. Medal tylko za dobry epilog i komplet `wymaga`. Premia 30, 20, 10 pkt.
2. Liczą się badania przy łóżku i zlecenia, nie rozmowy ani wizyty. Zlecenie, które jest leczeniem albo zgłoszeniem, dostaje `bezl: 1`.
3. Najlepszy medal zapisuje `save.med` i pokazuje menu. W klasycznych przypadkach o błędach mówi kolor gwiazdek. Grafiki: `tools/grafiki_medal.py`, test: `review/test/medal.py`.

### Sceny na całe okno (od 2026-12-26)
Epilog i przyjęcie: klasa `scena`, płótno w skali 3,2 (dwa razy gęściej niż grafika) i wygładzanie przy zmniejszaniu, więc piksele są równe przy każdej szerokości okna; wysokość dobrana tak, żeby nie przewijać. Portret w epilogu 128 px. Każda scena epilogu musi mieć 512×320 i być w `HDART`. Podgląd: `review/test/epirozdz.py <przyrostek>`.

### Wersja angielska (od 2026-12-26)
1. Polska gra jest źródłem, angielską buduje skrypt: `python -X utf8 tools/angielski.py` składa `en/index.html` i `en/data/*.js` ze słowników `lang/en/*.json` (tekst polski → angielski), `lang/en_html.json` (statyczny HTML) i łatek w samym skrypcie (`LATY`, `SLOWA`, `BEDMAP`). Plików w `en/` nie zmieniaj ręcznie.
2. **Po każdej zmianie polskiego tekstu** uruchom skrypt: kończy się błędem i listą, gdy brakuje tłumaczenia albo łatka nie ma już swojego miejsca. Krótkich polskich słów bez znaków diakrytycznych może nie zauważyć, dlatego potem `review/test/runen.py` (przejścia, wypisuje polskie resztki jako `PL`) i `enk.py` (klasyczne, wykłady, encyklopedia), zrzuty `enz.py`.
3. Nagrania: `python tools/glosy.py --en`, potem `--en --generuj`; obsada w `tools/glosy_obsada_en.json`. Od 2026-12-29 (życzenie Jana) wszyscy mówią po amerykańsku, Kruk też: żadnego polskiego akcentu. Postacie mają się różnić głosem, wiekiem i temperamentem. Do szukania głosów: `tools/glosy_szukaj.py`.
4. Styl: amerykańska pisownia i słownictwo; po dopisaniu tłumaczeń uruchom `python -X utf8 tools/ang_us.py`, potem `angielski.py`. Bez dawek. Zapis gry w toku jest osobny (`neurosalaGryEn`), rekordy wspólne.

5. Imiona, nazwiska i miejsca są po angielsku: tabela `lang/en_imiona.txt` (polskie=angielskie), nakładana na gotowy tekst. Każda nowa postać potrzebuje tam wpisu. „Pani Ireno” zamienia się samo na „Mrs Orchard” (`zwroty`). Kruk zostaje Krukiem.

### Epilogi w pełnej gęstości (od 2026-12-26)
`epi_bot`, `epi_tc`, `epi_co`, `epi_wer`: `tools/grafiki_e28.py` (uruchom po `grafiki_512.py` i `grafiki_e18.py`). Śnieg i gwiazdy w epilogu rysują się tylko na szybach z tabeli `EPOK`: nowa scena z oknem i efektem `snieg` albo `noc` potrzebuje wpisu.

### Operacje od A do Z i prowadzenie w Nauce (od 2026-12-26)
1. Wykłady o operacjach: teksty w `data/operacje.js` (`OPERACJE`, `PRZYGOTOWANIE`), lista operacji `OPS`, okno `opWyklad`. Pokaz każdego kroku (`opKlatka`) to prawdziwy rysunek z sali na próbnym stanie gry: `opStan` buduje stan przed krokiem, `opRuch` prowadzi narzędzie. Zmiana liczby lub kolejności kroków w `SEQ`, `LAS` albo w klasycznej operacji = zmiana w `data/operacje.js` i `OPK`.
2. Wykład o operacji jest **zawsze dostępny i darmowy, na każdym poziomie** (życzenie Jana): z menu, z sali i przed operacją u Kruka. Z poziomem znikają tylko podpowiedzi: karta kroku (`opKrok`), celowniki (`opCel`, `larRing`), otwieranie wykładu na bieżącym kroku. Wyjątek: biopsja z „Lokatora” otwiera się po dojściu do operacji, bo zdradza rozwiązanie.
3. „Ćwicz” (`opCwicz`) uruchamia samą operację na poziomie Nauka z flagą `s.cw`: bez zapisu partii i bez rekordu.
4. Klasyczna izba: strefy ciała w `POZA`, osobno dla każdej grafiki, w pikselach 512×320. Po zmianie grafiki pacjenta uruchom `review/test/strefy.py`.
5. Testy: `review/test/wykl_op.py` (każdy krok, arkusze `review/wo_*.png`), `prow.py` (karta kroku a stan operacji, ćwiczenie), oba także z `--en`.

### Gęstość pikseli (od 2026-12-26)
Plik 512×320 może mieć w środku dwa razy grubszy piksel (tak było z `er_met`). Po wygenerowaniu sceny porównaj ją z inną w tej samej skali (`review/test/lozko.py`). Sceny z pacjentem rysują się na płótnie 1024×640 z wygładzaniem (`hdS(n)*2`), więc piksele są równe przy każdej szerokości okna.

### Widoki sali w pełnej gęstości (od 2026-12-26)
1. `tools/grafiki_e29.py` (surowe w `art/raw/e29/`): nowe `lar_kosc`, `lar_kora`, `lar_ognisko`, `mvd_kosc`, `shu_brzuch`, `shu_mozg`; `mvd_kat` i `spi_worek` to stare kadry zagęszczone kodem. Uruchamiaj go po `grafiki_lar.py` i `grafiki_op2.py`–`op4.py`. Paleta jest dzielona na tkanki, obłożenia, stal i płyn (`pal`), dzięki temu naczynia są czerwone, a nie pomarańczowe.
2. `tools/zageszcz.py`: obraz z pikselem 2×2 dostaje krawędzie w pełnej gęstości bez zmiany kadru i współrzędnych, za darmo. Używaj go, zanim zapłacisz za nową grafikę tylko z powodu grubego piksela. `grubosc()` mierzy: ok. 0,5 pełna gęstość, powyżej 0,65 gruby piksel.
3. Opis, który w RD Pro zwykle dawał pełną gęstość: „Surgical atlas view from directly above, full-bleed to all edges: … Highly detailed, fine one-pixel linework, delicate shading, realistic medical illustration, no text”. Kadry symetryczne i głębokie (kąt, worek) i tak wychodziły grube.

### Dialogi (od 2026-12-29)
1. Kwestie przypadków pisze się w `tools/dialogi/<przypadek>.txt` (`id | PL | EN`, w nawiasach kwadratowych gra aktorska dla modelu v3), a pozostałe w `tools/dialogi_sala.txt`. Kolejność: `dialogi.py [przypadek]`, `ang_us.py`, `angielski.py`, `glosy.py`. Tekst ze znacznikami leży w `lang/gra.json`.
2. Ludzie mówią jak ludzie: majster inaczej niż profesor, chory inaczej niż rodzina. Kruk mówi wprost, przenośnia tylko wtedy, gdy jest dowcipem zrozumiałym od razu.
3. W wierszu `K` nie używaj cudzysłowów „ ” ani “ ”, bo ucinają kwestię: po polsku » «, po angielsku ‘ ’.
4. Przed nagraniem przeczytaj **każdą** kwestię w obu językach: gramatyka, płeć, wiek i region mówiącego, sens w tym przypadku. Po angielsku uważaj na dosłowne tłumaczenia („putting her down” znaczy usypianie zwierzęcia), litry i kilogramy, polskie imiona zwierząt.
5. `glosy.py --watki=N`: ile nagrań naraz (dwa języki jednocześnie: 3 i 2).
6. **Bez kabaretu** (uwaga Jana, 2026-12-30): chory i rodzina mówią poważnie i po ludzku, ze strachem, wstydem, unikami. Kwestia nie kończy się puentą, żart najwyżej raz na przypadek i z charakteru postaci. Pytania gracza jak w rozmowie, z dopytywaniem (węzeł pod węzłem). Wzór: `met`. Głosy rozmowne, nie lektorskie.

### Dźwięki i tło (od 2026-12-29)
1. `tools/dzwieki.py` nagrywa w ElevenLabs efekty i tła (40 kredytów za sekundę) i składa `data/dzwieki.js` (base64, bo gra działa też z dysku). Wspólne dla obu języków.
2. `SND.play('klucz')` gra nagranie, a gdy go brak, starą syntezę. Tło wybiera się samo po grafice sceny na ekranie: tabela `AMBN`. Nowa scena spoza wzorców dostaje „dom”. Pod głosem tło cichnie.
3. Przycisk dźwięku ma trzy stany: wszystko, bez tła, cisza. Test: `review/test/dzwiek.py [--en]`.

### Głosy wykładów (od 2026-12-29)
1. Każdy slajd wykładu i każdy krok operacji ma nagranie. Tekst składa `wykT` w `index.html`; `tools/wyklady.js` bierze tę funkcję i spis wykładów prosto z gry, a `glosy.py` nagrywa. Obsada: klucz `wyklady` (`prof`, `rad`, `vas`) w obu plikach obsady.
2. Skróty (TK, GCS, cm³, L4/L5) mają zapis do mowy w `SKROTY` w `glosy.py`. Nowy skrót w wykładzie dopisz tam.
3. `glosy.py` i `wyklady.js` szukają linii zaczynających się od `const LEC=[`, `const OPS={`, `const wykT=` oraz dwóch linii z `LEC.push`: nie dziel ich na kilka.
4. Przycisk „Wyłącz głos” dotyczy tylko wykładów (localStorage `neurosalaWyklad`). Test: `review/test/wykl_glos.py [--en]`.

### Telefon (od 2026-12-29)
1. Układ telefonu to klasa `.tel` na `<html>` (`.poz` poziomo, `.dotyk` ekran dotykowy, `.okno` otwarte okienko), blok CSS „TELEFON” i blok JS „TELEFON” w `index.html`. Komputer zostaje bez zmian.
2. Gabinet ma trzy zakładki na dole (`kZak`: `s` śledztwo, `t` tablica, `z` zespół). Dowód: stuknięcie otwiera arkusz `kArk` z przyciskami ZA i PRZECIW, a palcem wyciąga się kartę ze skrzynki; przypiętą kartę trzeba przytrzymać.
3. Na sali dotyk celuje, a narzędzie działa po puszczeniu (`opTrzyma` mówi, które działa od razu); nad palcem jest `lupa`. Pole i tacka muszą się mieścić na jednym ekranie.
4. Zdania o myszy i kursorze podmienia tabela `DOTK`. Nowa podpowiedź „kliknij i przytrzymaj przycisk myszy” potrzebuje tam wpisu, także w angielskim słowniku.
5. Testy: `review/test/tel_palec.py [WxH] [--en]` (prawdziwy dotyk), `tel_bad.py` (każde badanie i operacja w 360×640), `tel_ekrany.py <przyrostek> [WxH]`, `mysz.py` (komputer).

## Czwarta faza: wiedza (od 2026-12-24)

### Etap 19: baza ok. 100 chorób, encyklopedia i wykłady
1. **Braki:** każda hipoteza użyta w `data/przypadki_d.js` ma pełny rekord w `data/choroby.js`.
2. **Kontrola:** `python tools/arkusz_chorob.py` kończy się błędem, gdy hipoteza, dowód lub odprawa wskazuje chorobę spoza bazy. Uruchamiaj go **przed każdym commitem z przypadkami lub chorobami** (tabela na ekran: `--tabela`).
3. **Baza:** ok. 100 chorób partiami po ok. 10, w grupach (`grupa`): `naczyniowe`, `napady_bole`, `zapalne`, `infekcje`, `zwyrodnieniowe`, `nerwowo_miesniowe`, `rdzen`, `guzy`, `urazy`, `metaboliczne`, `nasladowcy`. Schemat jak dotąd plus `grupa` i `ciekawostka`.
4. **Encyklopedia:** hasła chorób powstają z bazy w stałym układzie (czym jest, objawy, badania, z czym się myli, leczenie, ciekawostka), z kategoriami, wyszukiwarką i „zobacz też”. Działy anatomia, badania i leki (grupy i działanie, bez dawek) są w `data/wiedza.js` (`HASLA`).
5. **Tablica:** karta hipotezy i propozycja rezydenta mają przycisk „W encyklopedii”.
6. **Wykłady:** po jednym na grupę (`WYKLADY_GRUP` w `data/wiedza.js`), wykładowca dobrany do tematu, rysunek na tablicy lub ekranie. „Przypomnij sobie wykład” na tablicy otwiera wykład grupy przypiętej hipotezy.
7. **Odprawa i wskazówki:** trzy pierwsze hipotezy wiszą od razu, kolejne czekają na kliknięcie świecącej ODPRAWY (darmowa; bez nowin odprawa kosztuje godzinę). Na poziomie Nauka, na próbę, dowody za i przeciw wybranej hipotezie mrugają, z zastrzeżeniem, że może być różnie.

Źródła obowiązkowe i naprawdę otwarte, bez dawek i bez wymyślonych wartości laboratoryjnych.
