"""Etap 23: obrazy sali operacyjnej do przypadku „Lokator” (otwarta biopsja). Paletyzuje wybrane warianty z art/raw/lar/
do assets/ i dopisuje manifest. Listę ARTN w index.html uzupełniono ręcznie. Uruchamiać z katalogu repo."""
import json, pathlib, subprocess, sys
from PIL import Image

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/lar', R / 'assets'
from zageszcz import gesty
RAW = gesty(RAW)  # grube obrazy dostają krawędzie w pełnej gęstości
WYBOR = {'lar_kosc': ('kosc_1', 2301), 'lar_kora': ('kora_1', 2302), 'lar_ognisko': ('ogn_1', 2303),
         'lar_szalka': ('szalka_0', 2304), 'lar_opona': ('opona_0', 2305)}

subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *(str(RAW / f'{z}.png') for z, _ in WYBOR.values()),
                '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
mf = A / 'manifest.json'
man = json.loads(mf.read_text(encoding='utf-8'))
for n, (z, ziarno) in WYBOR.items():
    im = Image.open(RAW / 'pal' / f'{z}.png').convert('RGB')
    im.save(A / f'{n}.png')
    man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(im.size), 'source': 'retrodiffusion rd_pro__default (etap 23)', 'seed': ziarno}
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
print(len(WYBOR), 'grafik')
