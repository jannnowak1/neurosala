# Neurosala

Symulator neurochirurgii w stylu gier VGA z lat 90. Badasz pacjenta, czytasz klisze TK, decydujesz i operujesz: sam wybierasz narzędzia z tacki, tniesz, wiercisz, odsysasz i tamujesz krwawienie, a pacjent na stole żyje w czasie rzeczywistym. Jest sala wykładowa, encyklopedia i mentorka (dr Halina Zaręba).

Projekt hobbystyczny, inspirowany mechaniką klasycznych symulatorów chirurgii z przełomu lat 80. i 90. Cała grafika, kod i teksty są własne.

**Gra edukacyjna. Pacjenci są fikcyjni, a procedury uproszczone; gra nie służy do podejmowania decyzji medycznych.**

## Jak grać
Otwórz `index.html` w przeglądarce (Chrome, Edge, Firefox). Nic nie trzeba instalować. Po włączeniu GitHub Pages gra będzie też dostępna z linku.

## Struktura
```
index.html          gra (jeden plik; grafiki z assets/ będą ładowane obok)
CLAUDE.md           plan pracy i zasady dla agenta
art/STYLE.md        opis stylu graficznego
art/palette.hex     paleta gry (64 kolory)
art/assets.json     lista grafik z promptami
art/masks/          maski stref do klikania (+ legendy)
art/raw/            surowe wyniki generatorów (poza repo)
assets/             obrobione grafiki używane przez grę
tools/              potok: paleta, arkusze animacji, maski, podgląd
reference/          lokalne materiały referencyjne (poza repo)
review/             arkusze podglądu z contact.py (poza repo)
```

## Potok grafiki
```
pip install -r tools/requirements.txt
python tools/palettize.py art/raw/scene_er_v2.png -o assets/scene_er.png --size 320 200
python tools/sheet.py pack art/raw/pupil/*.png -o assets/anim_pupil_left.png --fps 12
python tools/hitmask.py art/masks/scene_er.png
python tools/contact.py assets/*.png -o review/podglad.png
```

## Generatory
Grafiki powstają w Retro Diffusion i PixelLab przez ich serwery MCP w Claude Code. Klucze API trzymasz tylko u siebie w konfiguracji MCP, nigdy w repo.
