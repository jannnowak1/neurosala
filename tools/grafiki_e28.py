# -*- coding: utf-8 -*-
"""Etap 28: cztery epilogi w pełnej gęstości (stare miały piksel 2x2). Surowe: art/raw/e28/<nazwa>_0.png.
Zdejmuje też białą ramkę generatora ze scene_kitchen_co (brzeg uzupełniony sąsiednimi pikselami, współrzędne stref bez zmian).
Uruchamiaj po grafiki_512.py i grafiki_e18.py, bo one wstawiają stare wersje."""
import json, pathlib, subprocess, sys
from PIL import Image

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/e28', R / 'assets'
ZIEL = [(31, 74, 46), (47, 106, 64), (78, 138, 90), (134, 200, 144), (232, 240, 216)]
OPIS = {'epi_bot': (28001, 'Epilog: powrót do radia, teściowa za szybą'), 'epi_tc': (28002, 'Epilog: ogród domu opieki, córka i Burek'),
        'epi_co': (28003, 'Epilog: rodzina, czujnik na ścianie i Kropka'), 'epi_wer': (28004, 'Epilog: kuchnia restauracji po zamknięciu')}


def zielen(a, b):
    """jak w grafiki_e23.py: zielone piksele dostają zieleń z palety zamiast brązu"""
    jas = lambda c: .3 * c[0] + .59 * c[1] + .11 * c[2]
    pa, pb = a.load(), b.load()
    for y in range(a.height):
        for x in range(a.width):
            r, g, m = pa[x, y]
            if g > r * 1.04 and g > m * 1.15 and max(r, g, m) - min(r, g, m) > 14 and jas((r, g, m)) > 26:
                j = jas((r, g, m)); pb[x, y] = min(ZIEL, key=lambda c: abs(jas(c) - j)) if j > 38 else (15, 60, 60)
    return b


def ramka(im):
    """jasny, jednolity brzeg -> kopia najbliższego piksela obrazu"""
    p, (W, H) = im.load(), im.size
    bialy = lambda L: sum(min(c) > 225 for c in L) > .97 * len(L)
    x0 = next(x for x in range(W) if not bialy([p[x, y] for y in range(H)])); x1 = next(x for x in range(W - 1, 0, -1) if not bialy([p[x, y] for y in range(H)]))
    y0 = next(y for y in range(H) if not bialy([p[x, y] for x in range(x0, x1 + 1)])); y1 = next(y for y in range(H - 1, 0, -1) if not bialy([p[x, y] for x in range(x0, x1 + 1)]))
    x0, y0, x1, y1 = [v + d * (v not in (0, W - 1, H - 1)) for v, d in ((x0, 1), (y0, 1), (x1, -1), (y1, -1))]
    print('ramka', x0, y0, x1, y1)
    o = im.copy(); q = o.load()
    for y in range(H):
        for x in range(W): q[x, y] = p[min(max(x, x0), x1), min(max(y, y0), y1)]
    return o


subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(RAW / f'{n}_0.png') for n in OPIS], '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
mf = A / 'manifest.json'; man = json.loads(mf.read_text(encoding='utf-8'))
for n, (seed, op) in OPIS.items():
    zielen(Image.open(RAW / f'{n}_0.png').convert('RGB'), Image.open(RAW / f'pal/{n}_0.png').convert('RGB')).save(A / f'{n}.png')
    man['assets'][n].update(source='retrodiffusion rd_pro__default (etap 28)', seed=seed, notes=op)
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
f = A / 'scene_kitchen_co.png'; ramka(Image.open(f).convert('RGB')).save(f)
