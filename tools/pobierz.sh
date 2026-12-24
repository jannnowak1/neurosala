#!/usr/bin/env bash
# Pobiera wynik zadania PixelLab (adresy pobierania nie wymagają klucza) i nakłada paletę gry.
#   bash tools/pobierz.sh <nazwa> <job_id> <ile_wariantów>
# Surowe: art/raw/<nazwa>_vN.png, w palecie: art/raw/pal/<nazwa>_vN.png
n="$1"; j="$2"; k="${3:-1}"
for ((i=0;i<k;i++)); do
  curl -sSf "https://api.pixellab.ai/mcp/images/$j/download?index=$i" -o "art/raw/${n}_v$i.png" &
done
wait
python tools/palettize.py $(ls art/raw/${n}_v*.png) art/raw/${n}_v0.png -o art/raw/pal/ --dither none >/dev/null && ls art/raw/pal/${n}_v*.png
