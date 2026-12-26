"""Etap 24: obrazy operacji przysadki i mikrodekompresji. Paletyzuje wybrane warianty z art/raw/op2/ do assets/
i dopisuje manifest. Listę ARTN w index.html uzupełniono ręcznie. Uruchamiać z katalogu repo."""
import json, pathlib, subprocess, sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/op2', R / 'assets'
from zageszcz import gesty
RAW = gesty(RAW)  # grube obrazy dostają krawędzie w pełnej gęstości
WYBOR = {'tss_nos': (['nos_0'], 2401), 'tss_zatoka': (['zatoka_0'], 2403), 'tss_siodlo': (['siodlo_0'], 2404),
         'tss_guz': (['frag_0', 'frag_1', 'frag_2'], 2412), 'tss_plytka': (['plytka_kosc'], 0), 'mvd_kosc': (['kosc_0'], 2405), 'mvd_kat': (['kat_0'], 2402),
         'mvd_plytka': (['plytka'], 2407), 'mvd_teflon': (['teflon'], 2408),
         'icon_glue': (['klej'], 2409), 'icon_graft': (['graft'], 2410), 'icon_endoscope': (['endo'], 2411)}


def h(s):
    return [tuple(int(x[i:i + 2], 16) for i in (0, 2, 4)) for x in s.split()]


# śluzówka i kość: bez fioletów i pomarańczy, które zwykła paletyzacja wrzuca w różowe cienie; guz: same śliwkowe odcienie
SLUZ = h('000000 14142a 2a2a2a 3b2a1f 3b0709 661014 8a5a48 b0786a c08a70 d6a38c e2b496 f2d4bc ece2c8 d9c39a c8b890 8e7a58')
GRUCZOL = h('661014 9c5a2a bd6b38 c4803e e0a85e f4cc8c ff5a4e d6a38c')
GUZ = h('14142a 2e2e4e 3b0709 661014 5a3a8a 8a4b5e b0786a d6a38c')
BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]


def plytka_kosci(w=308, h=274):
    """Przeszczep zamykający dno siodła: namalowana kość z kosc_1, przycięta do owalu okna, z cieniem na brzegu."""
    k = Image.open(RAW / 'kosc_1.png').convert('RGB').crop((196, 88, 320, 248)).rotate(90, expand=True).resize((w, h), Image.LANCZOS)
    m = Image.new('L', (w, h))
    ImageDraw.Draw(m).ellipse([1, 1, w - 2, h - 2], fill=255)
    # światło z lewej góry: jasny owal przesunięty, rozmyty
    s = Image.new('L', (w, h), 150)
    ImageDraw.Draw(s).ellipse([6, 4, w - 34, h - 32], fill=255)
    k = ImageChops.multiply(k, Image.merge('RGB', [s.filter(ImageFilter.GaussianBlur(17))] * 3))
    k.putalpha(m)
    k.save(RAW / 'plytka_kosc.png')


def wezsza(z, kolory, sila=26, gruczol=None):
    im = Image.open(RAW / f'{z}.png').convert('RGBA')
    p, pam = im.load(), {}
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = p[x, y]
            if a < 128:
                p[x, y] = (0, 0, 0, 0)
                continue
            d = round((BAYER[(y & 3) * 4 + (x & 3)] / 15 - .5) * sila)
            zb = GRUCZOL if gruczol and gruczol(x, y) and r > 200 and r - b > 70 else kolory
            k = (r + d, g + d, b + d, zb is GRUCZOL)
            if k not in pam:
                pam[k] = min(zb, key=lambda c: 3 * (c[0] - k[0]) ** 2 + 5 * (c[1] - k[1]) ** 2 + 2 * (c[2] - k[2]) ** 2)
            p[x, y] = (*pam[k], 255)
    im.save(RAW / 'pal' / f'{z}.png')


plytka_kosci()
pliki = [str(RAW / f'{z}.png') for zz, _ in WYBOR.values() for z in zz]
subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *pliki, '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
wezsza('nos_0', SLUZ)
wezsza('zatoka_0', SLUZ)
wezsza('siodlo_0', SLUZ, gruczol=lambda x, y: ((x - 213) / 52) ** 2 + ((y - 253) / 34) ** 2 < 1)
wezsza('plytka_kosc', SLUZ[6:], 18)
for i in range(3):
    wezsza(f'frag_{i}', GUZ, 34)
mf = A / 'manifest.json'
man = json.loads(mf.read_text(encoding='utf-8'))
for n, (zz, ziarno) in WYBOR.items():
    kl = [Image.open(RAW / 'pal' / f'{z}.png').convert('RGBA') for z in zz]
    im = Image.new('RGBA', (sum(k.width for k in kl), kl[0].height))
    x = 0
    for k in kl:
        im.paste(k, (x, 0))
        x += k.width
    if im.width == 512:
        im = im.convert('RGB')
    im.save(A / f'{n}.png')
    man['assets'][n] = {'file': n + '.png', 'frames': len(kl), 'size': list(im.size), 'seed': ziarno,
                        'source': f"retrodiffusion {'rd_pro' if im.width == 512 else 'rd_core'}__default (etap 24)" if ziarno else 'z obrazu mvd (kosc_1): tools/grafiki_op2.py'}
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
print(len(WYBOR), 'grafik')
