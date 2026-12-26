# -*- coding: utf-8 -*-
"""Etap 28 (partia B): grafiki przypadków rop (ropień) i chl (chłoniak) oraz operacji igłowej. Surowe: art/raw/e30/<nazwa>_<wariant>.png.
Sceny, portrety i zbliżenia: paleta gry. Widoki z sali: palety tkanek z grafiki_e29.py. Cztery skany 256x256 i ikona igły: kod.
Uruchamiaj po grafiki_e29.py i grafiki_e27.py (korzysta z ich skanów)."""
import json, math, pathlib, random, re, subprocess, sys
from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/e30', R / 'assets'
BK, WH, G1, G2, G3, DK = (0, 0, 0), (242, 242, 228), (200, 200, 212), (144, 144, 168), (88, 88, 120), (46, 46, 78)
WYBOR = {'er_rop': 2}
ZIEL = [(31, 74, 46), (47, 106, 64), (78, 138, 90), (134, 200, 144), (232, 240, 216)]
src = (R / 'tools/grafiki_e29.py').read_text(encoding='utf-8')
e29 = {'__file__': str(R / 'tools/grafiki_e29.py')}
exec(src[:src.index('def komory')], e29)  # palety i funkcja pal


def zielen(a, b):
    """Jak w grafiki_e23.py: zielone piksele dostają zieleń z palety zamiast brązu."""
    jas = lambda c: .3 * c[0] + .59 * c[1] + .11 * c[2]
    pa, pb = a.load(), b.load()
    for y in range(a.height):
        for x in range(a.width):
            r, g, m = pa[x, y]
            if g > r * 1.04 and g > m * 1.15 and max(r, g, m) - min(r, g, m) > 14:
                j = jas((r, g, m))
                if j > 26: pb[x, y] = min(ZIEL, key=lambda c: abs(jas(c) - j)) if j > 38 else (15, 60, 60)
    return b


def popraw(n, im):
    if n == 'epi_rop':  # trębacz ma siwe włosy i bródkę, jak w izbie i na portrecie
        p = im.load()
        for y in range(84, 104):
            for x in range(236, 252):
                r, g, b = p[x, y]
                if r + g + b < 200 and x - 236 < 14 - (y - 84) * .3 and not (x > 246 and y > 92): v = 118 + (r + g + b) // 3 // 2; p[x, y] = (v, v, v + 6)
    return im


def szary(baza, mapa):
    im = Image.open(A / f'{baza}.png').convert('RGB'); p = im.load()
    for y in range(256):
        for x in range(256): p[x, y] = mapa(p[x, y], x, y)
    return im


wn = lambda x, y: math.hypot((x - 128) / 78, (y - 128) / 101)
JAS = [BK, DK, G3, G2, G1, WH]


def ciem(c, x, y):
    """wnętrze mózgu o stopień ciemniejsze: na tym tle widać kontrast"""
    if wn(x, y) > .99: return c
    i = min(range(6), key=lambda k: abs(sum(JAS[k]) - sum(c)))
    return JAS[max(0, i - 1)]


def plama(im, cx, cy, rx, ry, f, los, nier=.06):
    p = im.load()
    for y in range(int(cy - ry * 1.4), int(cy + ry * 1.4) + 1):
        for x in range(int(cx - rx * 1.4), int(cx + rx * 1.4) + 1):
            a = math.atan2(y - cy, x - cx)
            q = math.hypot((x - cx) / rx, (y - cy) / ry) * (1 + nier * math.sin(a * 3 + 1) + nier * .6 * math.sin(a * 5))
            c = f(q, x, y, los)
            if c: p[x, y] = c


ROP = (90, 78)


def ropien():
    im = szary('scan_ax_normal', ciem); los = random.Random(8)
    plama(im, *ROP, 34, 36, lambda q, x, y, l: DK if q < 1 and (q < .8 or l.random() < .6) else None, los, .1)
    plama(im, *ROP, 20, 21, lambda q, x, y, l: BK if q < .8 and l.random() < .8 else DK if q < .8 else WH if q < 1 else None, los, .03)
    return im


def ropien_dwi():
    im = szary('scan_ax_normal', lambda c, x, y: (DK if sum(c) > 500 else BK) if wn(x, y) > 1 else BK if sum(c) < 100 else G3 if sum(c) > 400 else DK)
    plama(im, *ROP, 18, 19, lambda q, x, y, l: WH if q < .9 else G1 if q < 1 and l.random() < .7 else None, random.Random(9), .03)
    return im


def chloniak(maly=0):
    im = szary('scan_ax_normal', ciem); los = random.Random(10)
    if maly:
        plama(im, 108, 92, 12, 13, lambda q, x, y, l: G1 if q < 1 and (x + y) % 2 and l.random() < .55 else None, los, .1); return im
    plama(im, 104, 88, 36, 32, lambda q, x, y, l: DK if q < 1 and l.random() < .75 else None, los, .1)
    f = lambda q, x, y, l: (WH if l.random() < .86 else G1) if q < .9 else G1 if q < 1 else None
    plama(im, 104, 90, 19, 20, f, los, .1); plama(im, 124, 80, 16, 8, f, los, .05); plama(im, 143, 84, 8, 7, f, los, .08)
    return im


def igla():
    im = Image.new('RGBA', (32, 32)); d = ImageDraw.Draw(im)
    d.line([(3, 28), (21, 10)], fill=(20, 20, 42, 255), width=4); d.line([(4, 27), (21, 10)], fill=(200, 200, 212, 255), width=2)
    d.line([(6, 25), (9, 22)], fill=(20, 20, 42, 255), width=1)                       # okienko przy czubku
    d.polygon([(18, 9), (22, 5), (27, 10), (23, 14)], fill=(20, 20, 42, 255)); d.polygon([(20, 9), (22, 7), (25, 10), (23, 12)], fill=(63, 174, 156, 255))
    d.line([(25, 7), (29, 3)], fill=(20, 20, 42, 255), width=4); d.line([(25, 7), (28, 4)], fill=(144, 144, 168, 255), width=2)
    return im


SKANY = {'scan_mr_ropien': ropien, 'scan_dwi_ropien': ropien_dwi, 'scan_mr_chloniak': chloniak, 'scan_mr_znikl': lambda: chloniak(1)}
SALA = ['iga_ropa', 'iga_tkanka']


def main():
    nazwy = sorted({f.stem.rsplit('_', 1)[0] for f in RAW.glob('*_[0-9].png')} - set(SALA))
    tmp = RAW / 'wyb'; tmp.mkdir(exist_ok=True)
    for n in nazwy: popraw(n, Image.open(RAW / f'{n}_{WYBOR.get(n, 1)}.png').convert('RGB')).save(tmp / f'{n}.png')
    for n, f in SKANY.items(): f().save(tmp / f'{n}.png')
    nowe = nazwy + list(SKANY)
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(tmp / f'{n}.png') for n in nowe], '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    for n in nowe: zielen(Image.open(tmp / f'{n}.png').convert('RGB'), Image.open(RAW / 'pal' / f'{n}.png').convert('RGB')).save(A / f'{n}.png')
    for n in SALA: e29['pal'](Image.open(RAW / f'{n}_1.png')).convert('RGB').save(A / f'{n}.png')
    e29['pal'](Image.open(R / 'art/raw/e29/shu_mozg_1.png'), plyn=1).convert('RGB').save(A / 'iga_mozg.png')
    igla().save(A / 'icon_biopsy_needle.png')
    wsz = nowe + SALA + ['iga_mozg']
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    for n in wsz + ['icon_biopsy_needle']:
        man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(Image.open(A / (n + '.png')).size),
                            'source': 'kod: tools/grafiki_e30.py' if n in SKANY or n.startswith('icon') else 'retrodiffusion rd_pro__default (etap 28)'}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    t = (R / 'index.html').read_bytes().decode('utf-8')
    for lista, wyb in ((r'(const ARTN=\[)', wsz), (r'(const HDART=new Set\(\[)', [n for n in nowe if n.startswith(('er_', 'epi_', 'scene_', 'close_'))])):
        i = re.search(lista, t).end(); kon = t.index(']', i)
        t = t[:kon] + ''.join(f",'{n}'" for n in wyb if f"'{n}'" not in t[i:kon]) + t[kon:]
    (R / 'index.html').write_bytes(t.encode('utf-8'))
    print(len(wsz), 'grafik')


main()
