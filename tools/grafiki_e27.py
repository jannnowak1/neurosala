# -*- coding: utf-8 -*-
"""Etap 27 (partia A): grafiki przypadków met, gca, n2o, cjd. Surowe: art/raw/e27/<nazwa>_<wariant>.png.
Paletyzuje wybrane warianty, poprawia dwa szczegóły, rysuje trzy schematyczne skany 256x256, dopisuje manifest, ARTN i HDART."""
import json, math, pathlib, random, re, subprocess, sys
from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/e27', R / 'assets'
BK, WH, G1, G2, G3, DK = (0, 0, 0), (242, 242, 228), (200, 200, 212), (144, 144, 168), (88, 88, 120), (46, 46, 78)
WYBOR = {'er_met': 1, 'er_gca': 1, 'er_n2o': 1, 'er_cjd': 0, 'scene_met': 1, 'scene_gca': 0, 'scene_n2o': 1, 'scene_cjd': 1}
ZIEL = [(31, 74, 46), (47, 106, 64), (78, 138, 90), (134, 200, 144), (232, 240, 216)]


def zielen(a, b):
    """Jak w grafiki_e23.py: zielone piksele dostają zieleń z palety zamiast brązu."""
    jas = lambda c: .3 * c[0] + .59 * c[1] + .11 * c[2]
    pa, pb = a.load(), b.load()
    for y in range(a.height):
        for x in range(a.width):
            r, g, m = pa[x, y]
            if g > r * 1.04 and g > m * 1.15 and max(r, g, m) - min(r, g, m) > 14:
                j = jas((r, g, m))
                if j > 26:
                    pb[x, y] = min(ZIEL, key=lambda c: abs(jas(c) - j)) if j > 38 else (15, 60, 60)
    return b


def popraw(n, im):
    d = ImageDraw.Draw(im)
    if n == 'epi_met':  # stolarz ma wąsy na portrecie i w izbie
        for y, x0, x1 in ((115, 172, 177), (116, 170, 179), (117, 169, 180), (118, 168, 173), (118, 177, 180)):
            d.line([(x0, y), (x1, y)], fill=(92, 58, 36))
        d.line([(170, 118), (179, 118)], fill=(40, 26, 24)); d.point([(168, 119), (169, 118), (180, 118)], fill=(40, 26, 24))
    if n == 'scene_gca':  # napis na nogach maszyny: zostaje sama kratka
        for x in range(291, 326):
            u = (x - 290.6) / 32.6
            y0, y1 = 270 + 19.5 - 7.6 * u, 270 + 25.5 - 7 * u
            d.line([(x, math.ceil(y0)), (x, int(y1))], fill=(56, 40, 36) if x % 6 == 0 else (184, 140, 92))
    if n == 'port_n2o_bruno':  # biała ramka od generatora
        im = im.crop((4, 4, 188, 188)).resize((192, 192), 0)
    return im


def usg():
    """USG tętnicy skroniowej w przekroju: przepływ w środku, wokół ciemna obwódka obrzękniętej ściany."""
    im, los = Image.new('RGB', (256, 256)), random.Random(3)
    p = im.load()
    for y in range(20, 236):
        for x in range(28, 228):
            q = math.hypot(x - 128, (y - 124) * 1.1)
            f = .55 + .25 * math.sin(y / 9 + math.sin(x / 31) * 1.5) + .12 * math.sin(x / 13 + y / 23) - y / 700 + los.uniform(-.22, .22)
            if q < 13: c = (212, 20, 26) if los.random() < .75 else (242, 90, 60)
            elif q < 27: c = BK if los.random() < .8 else DK
            elif q < 31: c = G1 if los.random() < .7 else G2
            elif y < 30: c = G1 if y % 4 < 2 else G2
            else: c = G1 if f > .85 else G2 if f > .6 else G3 if f > .36 else DK if f > .12 else BK
            p[x, y] = c
    return im


def szyja():
    """MR szyi, przekrój poprzeczny (przód u góry): w rdzeniu jasna odwrócona litera V w sznurach tylnych."""
    im, los = Image.new('RGB', (256, 256)), random.Random(5)
    p = im.load()
    for y in range(256):
        for x in range(256):
            q = math.hypot((x - 128) / 112, (y - 128) / 100)
            if q > 1: continue
            v = .5 + .2 * math.sin(x / 7 + math.sin(y / 11) * 2) + los.uniform(-.12, .12)
            p[x, y] = G1 if q > .96 else G2 if q > .9 else G3 if v > .5 else DK
    d = ImageDraw.Draw(im)
    for s in (-1, 1):  # mięśnie, naczynia, wyrostki
        d.ellipse([128 + s * 62 - 17, 62, 128 + s * 62 + 17, 92], fill=DK, outline=G3)
        d.ellipse([128 + s * 66 - 8, 68, 128 + s * 66 + 8, 84], fill=BK, outline=G2)
        d.polygon([(128 + s * 44, 112), (128 + s * 84, 122), (128 + s * 80, 138), (128 + s * 40, 146)], fill=G2, outline=BK)
        d.line([(128 + s * 44, 146), (128 + s * 6, 186)], fill=BK, width=9); d.line([(128 + s * 44, 146), (128 + s * 6, 186)], fill=G2, width=5)
    d.ellipse([112, 34, 144, 56], fill=BK, outline=G2)
    d.rounded_rectangle([88, 64, 168, 108], 16, fill=G2, outline=BK, width=3)
    d.polygon([(118, 184), (138, 184), (133, 214), (123, 214)], fill=G2, outline=BK)
    d.ellipse([84, 108, 172, 168], fill=BK); d.ellipse([87, 111, 169, 165], fill=WH)       # płyn wokół rdzenia
    d.ellipse([94, 117, 162, 158], fill=G3, outline=DK)
    for s in (-1, 1):  # istota szara
        d.line([(128 + s * 3, 136), (128 + s * 14, 128)], fill=G2, width=5); d.line([(128 + s * 13, 130), (128 + s * 19, 146)], fill=G2, width=3)
        d.line([(128, 138), (128 + s * 8, 153)], fill=WH, width=5)                         # odwrócona litera V
    return im


def dwi():
    """MR w dyfuzji: jasna wstążka kory, wyraźniejsza po lewej stronie chorego (na obrazie po prawej)."""
    b = Image.open(A / 'scan_mr_wernicke.png').convert('RGB')
    s, im = b.load(), Image.new('RGB', b.size)
    p, W = im.load(), b.width
    jas = lambda c: sum(c) / 3
    wn = lambda x, y: math.hypot((x - 128) / 78, (y - 128) / 101)
    for y in range(W):
        for x in range(W):
            q, j = wn(x, y), jas(s[x, y])
            if q > 1: p[x, y] = DK if j > 170 else BK; continue
            p[x, y] = BK if j < 30 else G3 if j > 110 else DK
            if .7 < q < .99 and j >= 60:
                blisko = any(0 <= x + a < W and 0 <= y + c < W and jas(s[x + a, y + c]) < 30 for a in (-4, 0, 4) for c in (-4, 0, 4))
                kat = math.degrees(math.atan2(y - 128, x - 128))
                if blisko and (x > 132 and -80 < kat < 62): p[x, y] = WH if (x + y) % 5 else G1
                elif blisko and x < 124 and -165 < kat < -105: p[x, y] = G1 if (x + y) % 2 else G2
    return im


SKANY = {'scan_usg_skron': usg, 'scan_mr_szyja': szyja, 'scan_mr_dwi': dwi}


def main():
    nazwy = sorted({f.stem.rsplit('_', 1)[0] for f in RAW.glob('*_[0-9].png')})
    tmp = RAW / 'wyb'; tmp.mkdir(exist_ok=True)
    for n in nazwy:
        popraw(n, Image.open(RAW / f'{n}_{WYBOR.get(n, 0)}.png').convert('RGB')).save(tmp / f'{n}.png')
    for n, f in SKANY.items(): f().save(tmp / f'{n}.png')
    nowe = nazwy + list(SKANY)
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(tmp / f'{n}.png') for n in nowe], '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    for n in nowe:
        zielen(Image.open(tmp / f'{n}.png').convert('RGB'), Image.open(RAW / 'pal' / f'{n}.png').convert('RGB')).save(A / f'{n}.png')
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    for n in nowe:
        man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(Image.open(A / (n + '.png')).size),
                            'source': 'kod: tools/grafiki_e27.py' if n in SKANY else 'retrodiffusion rd_pro__default (etap 27)'}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    t = (R / 'index.html').read_bytes().decode('utf-8')
    for lista, wyb in ((r'(const ARTN=\[)', nowe), (r'(const HDART=new Set\(\[)', [n for n in nowe if n.startswith(('er_', 'epi_', 'scene_'))])):
        i = re.search(lista, t).end(); kon = t.index(']', i)
        t = t[:kon] + ''.join(f",'{n}'" for n in wyb if f"'{n}'" not in t[i:kon]) + t[kon:]
    (R / 'index.html').write_bytes(t.encode('utf-8'))
    print(len(nowe), 'grafik')


main()
