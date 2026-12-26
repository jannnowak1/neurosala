"""Etap 25: obrazy zastawki komorowo-otrzewnowej i odbarczenia kręgosłupa. Z art/raw/op3/ do assets/ + manifest.
Komory są powiększane (wodogłowie), worek oponowy wycinany na osobną warstwę, żeby dało się go odsunąć."""
import json, math, pathlib, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/op3', R / 'assets'
from zageszcz import gesty
RAW = gesty(RAW)  # grube obrazy dostają krawędzie w pełnej gęstości
(RAW / 'pal').mkdir(exist_ok=True)
WYBOR = {'shu_mozg': (['mozg_w'], 2501), 'shu_cialo': (['cialo_1'], 2502), 'shu_brzuch': (['brzuch_1'], 2506), 'shu_zastawka': (['zastawka'], 2509),
         'spi_rtg': (['rtg_0'], 2503), 'spi_plecy': (['plecy'], 2507), 'spi_luk': (['luk_1'], 2505), 'spi_tlo': (['tlo'], 2504), 'spi_worek': (['worek'], 2504),
         'spi_dysk': (['dysk_0', 'dysk_1', 'dysk_2'], 2510)}
SAC = [(203, 0), (311, 0), (314, 60), (322, 110), (330, 155), (318, 200), (308, 250), (306, 300), (204, 300), (202, 250), (190, 205), (180, 160), (190, 110), (200, 60)]
KORZEN = [[(222, 160), (226, 200), (160, 262), (146, 262), (134, 236), (170, 214)], [(292, 158), (286, 196), (350, 260), (376, 262), (378, 236), (340, 208)]]


def komory():
    im = Image.open(RAW / 'mozg_0.png').convert('RGB')
    out, p = im.copy(), im.load()
    q, cx, cy, rx, ry = out.load(), 256, 196, 128, 104
    for y in range(cy - ry, cy + ry):
        for x in range(cx - rx, cx + rx):
            r = math.hypot((x - cx) / rx, (y - cy) / ry)
            if r < 1:
                k = .5 + .5 * r * r
                q[x, y] = p[round(cx + (x - cx) * k), round(cy + (y - cy) * k)]
    out.save(RAW / 'mozg_w.png')


def worek():
    im = Image.open(RAW / 'worek_0.png').convert('RGB')
    m = Image.new('L', im.size)
    d = ImageDraw.Draw(m)
    for w in (SAC, *KORZEN):
        d.polygon(w, fill=255)
    s = im.copy()
    s.putalpha(m)
    s.save(RAW / 'worek.png')
    # dno kanału pod workiem: ciemna czerwień, w połowie wysokości jasny pierścień krążka
    b = Image.new('RGB', im.size, (64, 18, 16))
    e = ImageDraw.Draw(b)
    e.ellipse([150, 112, 362, 226], fill=(120, 72, 48))
    e.ellipse([160, 118, 352, 214], fill=(196, 158, 112))
    e.ellipse([176, 124, 330, 190], fill=(222, 194, 150))
    b = b.filter(ImageFilter.GaussianBlur(7))
    g = m.filter(ImageFilter.MaxFilter(5))
    im.paste(b, (0, 0), g)
    im.save(RAW / 'tlo.png')


BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
PAL = [tuple(int(w.strip().lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)) for w in (R / 'art/palette.hex').read_text().split() if len(w.strip().lstrip('#')) == 6]


def h(s):
    return [tuple(int(x[i:i + 2], 16) for i in (0, 2, 4)) for x in s.split()]


# mięśnie czerwone, a nie brązowe: zwykła paletyzacja wybiera brązy i pomarańcze
MIESNIE = h('000000 14142a 2a2a2a 3b0709 661014 9a1a1e 8a5a48 b0786a d6a38c f2d4bc ece2c8 d9c39a c8b890 8e7a58 9090a8 c8c8d4 f2f2e4 46467a 5a5a5a c4803e e0a85e f4cc8c')
ZIELONE = [c for c in PAL if c[1] >= c[0] and c[2] >= c[0] - 12]


def wezsza(z, kolory, sila=22, gdzie=None):
    im, po = Image.open(RAW / f'{z}.png').convert('RGBA'), Image.open(RAW / 'pal' / f'{z}.png').convert('RGBA')
    p, o, pam = im.load(), po.load(), {}
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = p[x, y]
            if a < 128 or (gdzie and not gdzie(x, y, r, g, b)):
                continue
            d = round((BAYER[(y & 3) * 4 + (x & 3)] / 15 - .5) * sila)
            k = (r + d, g + d, b + d)
            if k not in pam:
                pam[k] = min(kolory, key=lambda c: 3 * (c[0] - k[0]) ** 2 + 5 * (c[1] - k[1]) ** 2 + 2 * (c[2] - k[2]) ** 2)
            o[x, y] = (*pam[k], 255)
    po.save(RAW / 'pal' / f'{z}.png')


komory()
worek()
pliki = [str(RAW / f'{z}.png') for zz, _ in WYBOR.values() for z in zz]
subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *pliki, '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
wezsza('luk_1', MIESNIE)
wezsza('tlo', MIESNIE)
wezsza('cialo_1', ZIELONE, 16, lambda x, y, r, g, b: y < 125 and g >= r)
wezsza('plecy', ZIELONE, 16, lambda x, y, r, g, b: g >= r)
mf = A / 'manifest.json'
man = json.loads(mf.read_text(encoding='utf-8'))
for n, (zz, ziarno) in WYBOR.items():
    kl = [Image.open(RAW / 'pal' / f'{z}.png').convert('RGBA') for z in zz]
    im = Image.new('RGBA', (sum(k.width for k in kl), kl[0].height))
    x = 0
    for k in kl:
        im.paste(k, (x, 0))
        x += k.width
    if im.width == 512 and n != 'spi_worek':
        im = im.convert('RGB')
    im.save(A / f'{n}.png')
    man['assets'][n] = {'file': n + '.png', 'frames': len(kl), 'size': list(im.size), 'seed': ziarno, 'source': 'retrodiffusion (etap 25): tools/grafiki_op3.py'}
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
print(len(WYBOR), 'grafik')
