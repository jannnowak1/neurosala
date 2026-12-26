# -*- coding: utf-8 -*-
"""Etap 29: widoki z sali operacyjnej w pełnej gęstości (stare miały piksel 2x2). Surowe: art/raw/e29/.
Zamiast jednej palety trzy zakresy tej samej palety gry: tkanki bez pomarańczy i fioletu, obłożenia zielone, stal szara.
Uruchamiaj po grafiki_lar.py, grafiki_op2.py, grafiki_op3.py i grafiki_op4.py, bo one wstawiają stare wersje."""
import json, pathlib, sys
from PIL import Image, ImageFilter

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/e29', R / 'assets'
h = lambda s: [tuple(int(x[i:i + 2], 16) for i in (0, 2, 4)) for x in s.split()]
TKANKI = h('000000 2a2a2a 3b2a1f 3b0709 661014 9a1a1e 8a5a48 b0786a c08a70 d6a38c e2b496 f2d4bc ece2c8 d9c39a c8b890 8e7a58 5a3a24 f4cc8c e0a85e f2f2e4')
OBLOZ = h('000000 14142a 0a2e3a 0f3c3c 116466 477a6c 699687 a8b8a0 1d8a80 174f62 acc8ce')
STAL = h('000000 14142a 2a2a2a 404850 5e5e5e 6a747c 9090a8 c8c8d4 c7d4da f2f2e4 ffffff')
OPONA = h('14142a 2e2e4e 585878 4e7898 9090a8 7fa9c4 acc8ce c8c8d4 c7d4da f2f2e4 ffffff')
PLYN = h('000000 14142a 0a2e3a 0f3c3c 174f62 116466 2a7a92 3fae9c 58aec4 9fd4e0')
BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
# nazwa: (surowy plik, ziarno, siła rastra)
WYBOR = {'lar_kosc': ('lar_kosc_0', 29001), 'lar_kora': ('lar_kora_0', 29002), 'lar_ognisko': ('lar_ognisko_1', 29013), 'mvd_kosc': ('mvd_kosc_0', 29004), 'shu_brzuch': ('shu_brzuch_0', 29007)}


def pal(im, sila=14, plyn=0, opona=0, szary=0):
    im = im.convert('RGBA'); p, pam = im.load(), {}
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = p[x, y]
            if a < 128: p[x, y] = (0, 0, 0, 0); continue
            sz = max(r, g, b) - min(r, g, b)
            z = 3 if plyn and g > r + 8 and b > r + 8 else 1 if g > r + 12 and b > r + 6 else 2 if sz < 26 and b >= r - 8 or sz < szary else 0
            if opona: z = 4 if b >= r - 6 else 0
            d = round((BAYER[(y & 3) * 4 + (x & 3)] / 15 - .5) * sila)
            k = (r + d, g + d, b + d, z)
            if k not in pam: pam[k] = min((TKANKI, OBLOZ, STAL, PLYN, OPONA)[z], key=lambda c: 3 * (c[0] - k[0]) ** 2 + 5 * (c[1] - k[1]) ** 2 + 2 * (c[2] - k[2]) ** 2)
            p[x, y] = (*pam[k], 255)
    return im


def komory(im, cx=256, cy=192, rx=150, ry=112, s=.6):
    """wodogłowie: środek przekroju powiększony, brzeg bez zmian"""
    im = im.convert('RGB'); out = im.copy(); p, q = im.load(), out.load()
    def w(x, y):
        a, b = int(x), int(y); u, v = x - a, y - b
        return tuple(round((p[a, b][i] * (1 - u) + p[a + 1, b][i] * u) * (1 - v) + (p[a, b + 1][i] * (1 - u) + p[a + 1, b + 1][i] * u) * v) for i in range(3))
    for y in range(cy - ry, cy + ry):
        for x in range(cx - rx, cx + rx):
            r = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
            if r < 1: k = s + (1 - s) * r; q[x, y] = w(cx + (x - cx) * k, cy + (y - cy) * k)
    return out


def bez_szwu(im, box=(226, 122, 366, 174)):
    """kasuje poziomy szew: okno kostne nie może leżeć nad zatoką strzałkową"""
    im = im.convert('RGB'); k = im.crop(box); g = k.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7)); p, q = k.load(), g.load()
    for y in range(k.height):
        for x in range(k.width):
            if sum(q[x, y]) - sum(p[x, y]) > 14: p[x, y] = q[x, y]
    im.paste(k, box[:2]); return im


def zapisz(n, im, seed, src='retrodiffusion rd_pro__default (etap 29)'):
    im.save(A / f'{n}.png')
    man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(im.size), 'source': src, 'seed': seed}


mf = A / 'manifest.json'; man = json.loads(mf.read_text(encoding='utf-8'))
for n, (z, seed) in WYBOR.items(): zapisz(n, pal((bez_szwu if n == 'lar_kosc' else lambda x: x)(Image.open(RAW / f'{z}.png'))).convert('RGB'), seed)
zapisz('shu_mozg', pal(komory(Image.open(RAW / 'shu_mozg_1.png')), plyn=1).convert('RGB'), 29016)
# kadry ze starych surowych, zagęszczone kodem (tools/zageszcz.py), więc współrzędne w grze bez zmian
zapisz('mvd_kat', pal(Image.open(R / 'art/raw/op2/gest/kat_0.png'), szary=30).convert('RGB'), 2402, 'retrodiffusion (etap 24), zagęszczone')
zapisz('spi_worek', pal(Image.open(R / 'art/raw/op3/gest/worek.png'), opona=1), 2504, 'retrodiffusion (etap 25), zagęszczone')
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
print(len(WYBOR) + 3, 'grafik')
