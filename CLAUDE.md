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
