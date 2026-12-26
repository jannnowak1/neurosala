"""Etap 26: klasyczne operacje krwiaków z bliska. Z art/raw/op4/ do assets/ + manifest."""
import json, pathlib, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/op4', R / 'assets'
from zageszcz import gesty
RAW = gesty(RAW)  # grube obrazy dostają krawędzie w pełnej gęstości
(RAW / 'pal').mkdir(exist_ok=True)
BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]


def h(s):
    return [tuple(int(x[i:i + 2], 16) for i in (0, 2, 4)) for x in s.split()]


CIALO = h('000000 14142a 2a2a2a 3b0709 661014 9a1a1e 8a5a48 b0786a c08a70 d6a38c e2b496 f2d4bc ece2c8 d9c39a c8b890 8e7a58')
KREW = h('000000 14142a 3b0709 661014 9a1a1e 8a4b5e b0786a f2d4bc')
# sposób użycia: nazwa -> (plik źródłowy, ziarno, zawężona paleta, dla których pikseli)
WYBOR = {'kl_kosc': ('kosc', 2601, CIALO, lambda r, g, b: r > g + 40), 'kl_opona': ('opona_0', 2602, CIALO, None), 'kl_skrzep': ('zakrzep', 2605, KREW, None),
         'kl_przekroj': ('przekroj', 2604, None, None), 'kl_krwiak': ('krwiak', 2604, None, None)}


def przygotuj():
    k = Image.open(RAW / 'kosc_1.png').convert('RGB')
    s = k.copy()
    s.paste(k, (-4, 0))      # środek kości dokładnie na osi, bo dla lewej strony obraz jest odbijany
    s.save(RAW / 'kosc.png')
    im = Image.open(RAW / PRZEKROJ).convert('RGB')
    p, m = im.load(), Image.new('L', im.size)
    q = m.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b = p[x, y]
            if KRWIAK(x, y, r, g, b):
                q[x, y] = 255
    m = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
    ImageDraw.floodfill(m, (145, 125), 128)      # tylko obszar połączony z krwiakiem
    m = m.point(lambda v: 255 if v == 128 else 0)
    kr = im.copy()
    kr.putalpha(m)
    kr.save(RAW / 'krwiak.png')
    # po wypłukaniu: jasny, przejrzysty płyn w tym samym miejscu
    pl = Image.new('RGB', im.size, (44, 110, 130))
    d = ImageDraw.Draw(pl)
    for i in range(0, 512, 9):
        d.line([i, 0, i - 60, 332], fill=(72, 146, 164), width=3)
    im.paste(pl.filter(ImageFilter.GaussianBlur(3)), (0, 0), m)
    im.save(RAW / 'przekroj.png')


PRZEKROJ = 'glowa_1.png'


def KRWIAK(x, y, r, g, b):
    return 128 < x < 215 and 45 < y < 178 and r < 130 and r > b + 14 and g < 70


def wezsza(z, kolory, gdzie, sila=22):
    im, po = Image.open(RAW / f'{z}.png').convert('RGB'), Image.open(RAW / 'pal' / f'{z}.png').convert('RGBA')
    p, o, pam = im.load(), po.load(), {}
    for y in range(im.height):
        for x in range(im.width):
            r, g, b = p[x, y]
            if gdzie and not gdzie(r, g, b):
                continue
            d = round((BAYER[(y & 3) * 4 + (x & 3)] / 15 - .5) * sila)
            k = (r + d, g + d, b + d)
            if k not in pam:
                pam[k] = min(kolory, key=lambda c: 3 * (c[0] - k[0]) ** 2 + 5 * (c[1] - k[1]) ** 2 + 2 * (c[2] - k[2]) ** 2)
            o[x, y] = (*pam[k], 255)
    po.save(RAW / 'pal' / f'{z}.png')


if __name__ == '__main__':
    przygotuj()
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(RAW / f'{w[0]}.png') for w in WYBOR.values()], '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    for n, (z, ziarno, pal, gdzie) in WYBOR.items():
        if pal:
            wezsza(z, pal, gdzie)
        im = Image.open(RAW / 'pal' / f'{z}.png').convert('RGBA' if n == 'kl_krwiak' else 'RGB')
        im.save(A / f'{n}.png')
        man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(im.size), 'seed': ziarno, 'source': 'retrodiffusion rd_pro (etap 26): tools/grafiki_op4.py'}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    print(len(WYBOR), 'grafik')
