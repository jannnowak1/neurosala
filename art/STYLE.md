# Styl graficzny Neurosali

## Założenia
- **Ekran logiczny 320×200** (pole operacyjne 320×208), wyświetlany w powiększeniu całkowitym (×3, ×4) z `image-rendering: pixelated`.
- **Paleta** z `art/palette.hex` (64 kolory). Każda grafika przechodzi przez `tools/palettize.py`.
- **Dithering** uporządkowany lub ręczny tylko na dużych gradientach (ściany, cienie, skóra głowy). Postacie i ikony bez ditheringu.
- **Kontur** ciemny (`#14142a` lub ciemniejszy odcień danego koloru), 1 piksel. Światło z lewej góry.
- **Kolorystyka:** szpitalne zielenie i błękity (ściany, obłożenia), ciepła skóra, czerwienie krwi w 4–5 odcieniach, beż kości, stal narzędzi.
- **Bez tekstu** w grafikach. Napisy i etykiety rysuje gra.
- **Bez drastyczności:** realizm jak w atlasie anatomicznym, nie horror.

## Prompt bazowy (punkt wyjścia, do dopracowania w etapie 1)
`early 1990s VGA DOS adventure game pixel art, 320x200, limited 64 color palette, clean hand-placed pixels, dark 1px outlines, soft light from top-left, muted hospital greens and blues, no text, no UI`

Negatyw: `blurry, anti-aliased, 3d render, photo, gradient banding, text, watermark, gore, extra fingers`

## Kadry
- **Lokacje** (hol, izba, sala, OIOM, sala wykładowa): widok z perspektywy pierwszej osoby, lekko z góry, jak w przygodówkach point-and-click.
- **Pacjent na izbie:** widok z góry na łóżko, głowa u góry ekranu.
- **Zbliżenia badania:** jeden obiekt na środku, ciemne tło, duży (oko ~120 px szerokości).
- **Pole operacyjne:** widok z góry na prawą stronę głowy pacjenta leżącego z głową obróconą w lewo. Ucho na dole w środku, przód głowy po prawej stronie kadru. Obłożenia chirurgiczne w kolorze morskim dookoła.

## Ustalone ustawienia
Ustalone w etapie 1 (2026-12-20) na podstawie próbek `scene_er`, `close_eye` i `or_skin` z modeli RD Lite, Core i Pro. Od teraz się ich trzymamy.

**Model i styl (Retro Diffusion):**
| Rodzaj grafiki | Styl | Koszt |
|---|---|---|
| Lokacje 320×200, pole operacyjne 320×208 | `rd_pro__default` | 0,26 USD |
| Zbliżenia badania, ikony, małe sprite'y | `rd_core__default` | 0,10 USD |
| Szybkie szkice kompozycji (nie do gry) | `rd_lite__default` | 0,05 USD |

Dlaczego tak: Pro najlepiej trzyma kadr i anatomię. Tylko on pokazał całego pacjenta ze stopami i poprawnie ułożył głowę na polu operacyjnym (ucho na dole w środku, twarz w prawo). Core dał najbardziej „VGA-owe” oko, a Pro malował oko zbyt malarsko, z makijażem. Lite myli kadry, więc nadaje się tylko do szkiców.

**Rozmiar:** generujemy od razu w rozmiarze docelowym z `assets.json` (320×200, 320×208, 160×96…). Bez `upscale_output_factor` i bez skalowania w potoku: `palettize.py` dostaje obraz 1:1.

**Prompt bazowy** (dokleja się prompt z `assets.json`):
`early 1990s VGA DOS adventure game scene: <prompt>, muted hospital green and teal tones, dark outlines, soft light from top-left, no text, no UI`
- Do zbliżeń zamiast „adventure game scene” wpisujemy `early 1990s VGA DOS game, medical illustration:`, a do pola operacyjnego `early 1990s VGA DOS game, surgical atlas view from directly above:`.
- Nie piszemy „pixel art” ani „transparent background”, bo styl RD sam to robi. Negatywy są ignorowane przez model v2, więc ich nie podajemy. Krew i drastyczność ograniczamy w treści promptu (`clean and not gory`).
- Stronę ciała podajemy jawnie względem obrazu, np. `bruise on the left side of the image at his right temple`. Bez tego model daje siniak symetrycznie.
- Gdy maska potrzebuje stref całego ciała: `whole body visible from head to bare feet`.
- Ziarno (`seed`) stałe na grafikę i zapisane w `assets/manifest.json`, żeby dało się odtworzyć wynik.
- Sprite'y na przezroczystym tle: `on a plain white background` + `remove_bg=true`.

**Paleta i dithering:**
- Nie używamy `input_palette` w RD. Test na `or_skin` dał zielone obłożenia i czerwone plamy przy szyi. Kolory wymusza dopiero `palettize.py`.
- `palettize.py --dither none` jako domyślne. Floyd-Steinberg tylko wyjątkowo, bo sieje szum na całych ścianach. Dithering, którego chcemy, robi już sam generator na gradientach.
- W etapie 1 zmieniliśmy paletę: 9 kolorów, których nie używa `index.html`, zastąpiła rampa morska (teal) do obłożeń i strojów (`0f3c3c 116466 1d8a80 3fae9c`), szpitalne szarozielenie (`477a6c 699687 8d9685`), jasny szaroniebieski `acc8ce` i pomarańcz jodyny `bd6b38`. Średni błąd koloru na próbkach spadł z 2245 do 1000.

**Ograniczenia, o których trzeba pamiętać:**
- Pro rysuje izbę w lekkim rzucie z góry pod kątem (¾), a nie idealnie pionowo. To akceptujemy, bo jest czytelne i pasuje do przygodówek.
- Kolor tęczówki model ignoruje (zawsze wychodzi brązowa). Dla gry to bez znaczenia.
- Wywołanie Pro trwa 1–3 min. W MCP dawaj `timeout_seconds: 300` albo używaj zadań asynchronicznych (`start_inference_job`), po 2 naraz (limit slotów API).

**Ikony 32×32 (etap 2):** `rd_core__default`, prompt bez bazowego wstępu: `<opis przedmiotu>, lying diagonally, dark 1px outline, soft light from top-left, on a plain white background` + `remove_bg=true`. Białe przedmioty (dymek, zszywacz) dostają `on a plain light grey background`. Tańszy `rd_craft__item` (0,03 USD) rysuje prościej i bez konturu, ale przydaje się jako zapas: młoteczek wyszedł w nim lepiej niż w Core.

**Lokacje (etap 2), wnioski:** przy sali operacyjnej trzeba wprost napisać, że odsłonięta jest tylko ogolona głowa (`head held in a metal head clamp`), bo inaczej model odsłania brzuch. Przy płaskich elementach, na które gra coś nakłada (przeglądarka klisz), pisz `straight frontal view … facing the viewer squarely, edges perfectly horizontal and vertical`.

**Badania i wyniki (etap 17), PixelLab:** `create_image_pro` w rozmiarze docelowym, prompt od `early 1990s VGA DOS game, medical illustration …`. Kolejne stany tej samej postaci przez `edit_image` z dopiskiem `Keep everything else identical`, ruch przez `animate_image` (6–8 klatek); z animacji bierzemy tylko klatki z poprawną anatomią. Skany (TK, MR) najpierw przez `tools/szarosc.py`, żeby zostały w szarej części palety. Strona prawa pacjenta jest po lewej stronie obrazu. Drobne elementy, których model nie rysuje dobrze (lisie tropy, kolor płynu w probówkach, asymetria komór), poprawiamy ręcznie i opisujemy w manifeście.

**Ładniejsze sceny (po etapie 17), Retro Diffusion Pro:** `rd_pro__default` daje wyraźnie lepsze światło i czytelność przedmiotów niż PixelLab przy lokacjach, portretach z bliska i przekrojach anatomicznych. Przedmiot, który jest dowodem w sprawie, trzeba sprawdzić na wyniku: model pominął ziemię pod paznokciami i dziury w podeszwach, więc te dwie grafiki zostały z PixelLab. Wybór wariantów, poprawki i strefy klikania zapisuje `tools/grafiki_rd.py`.

**Portrety rozmówców:** 96×96, `rd_pro__default`, plik `port_<przypadek>_<osoba>.png`; okno rozmowy bierze go samo po nazwie. Wspólny szkielet promptu: „dialogue portrait, head and shoulders, facing the viewer slightly from the side: … plain dark teal background, soft light from top-left, dark outlines”. Nowa osoba w przypadku = nowy portret i wpis w `ARTN`.

**Ikony metody Kruka:** `rd_craft__item`, 32×32 (0,03 USD za sztukę), `ico_<id>.png`. Mapa układu nerwowego: tułów z grafiki `map_body.png`, powiększona głowa i strefy klikania z kodu (`drawNeuro`).
