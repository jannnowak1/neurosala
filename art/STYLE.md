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
(uzupełnia agent po etapie 1: model, styl, rozmiar generowania, sposób skalowania, prompt bazowy, dithering)
