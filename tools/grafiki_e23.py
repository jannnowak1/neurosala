"""Etap 22, druga część: grafiki siedmiu przypadków. Paletyzuje art/raw/e23/*.png do assets/, rysuje schematyczne skany,
dopisuje manifest oraz listy ARTN i HDART w index.html. Uruchamiać z katalogu repo."""
import json, math, pathlib, random, re, subprocess, sys
from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/e23', R / 'assets'
BK, WH, G1, G2, G3, DK = (0, 0, 0), (242, 242, 228), (200, 200, 212), (144, 144, 168), (88, 88, 120), (46, 46, 78)


def baza(mr=False):
    im = Image.open(A / 'scan_ax_normal.png').convert('RGB')
    if mr:
        p = im.load()
        for y in range(128):
            for x in range(128):
                if ((x - 64) / 40) ** 2 + ((y - 64) / 53) ** 2 < 1:
                    p[x, y] = {G1: G2, WH: G2, G2: G3}.get(p[x, y], p[x, y])
    return im


def kolo(im, cx, cy, r, kol, dith=None):
    p = im.load()
    for y in range(int(cy - r - 3), int(cy + r + 4)):
        for x in range(int(cx - r - 3), int(cx + r + 4)):
            q = math.hypot(x - cx, y - cy)
            if q <= r:
                p[x, y] = kol
            elif dith and q <= r + 3 and (x + y) % 2:
                p[x, y] = dith


def tk_zatoka():
    """TK bez kontrastu: gęsta (jasna) zatoka strzałkowa z tyłu."""
    im = baza()
    ImageDraw.Draw(im).polygon([(64, 109), (59, 118), (69, 118)], fill=WH)
    return im


def mrv():
    """Wenografia MR z boku: zatoka strzałkowa górna bez przepływu (sam kropkowany ślad)."""
    im = Image.new('RGB', (128, 128))
    d = ImageDraw.Draw(im)
    d.ellipse([12, 8, 118, 104], outline=DK)

    def luk(pts, w, kol=WH):
        d.line(pts, fill=kol, width=w, joint='curve')
    for i in range(0, 70, 2):
        a = math.radians(205 + i * 2)
        x, y = 65 + 49 * math.cos(a), 56 + 44 * math.sin(a)
        if i % 4 == 0:
            d.point((round(x), round(y)), fill=G3)
    luk([(40, 40), (58, 33), (76, 38), (88, 50)], 2, G1)      # zatoka strzałkowa dolna
    luk([(88, 50), (99, 63), (108, 74)], 4)                   # zatoka prosta
    luk([(108, 74), (96, 80), (82, 82), (74, 92), (70, 108), (68, 122)], 5)  # poprzeczna, esowata, żyła szyjna
    luk([(62, 60), (74, 56), (88, 50)], 2, G1)                # żyła wielka mózgu
    luk([(52, 74), (66, 78), (82, 82)], 2, G2)
    return im


def zanik():
    """MR: zanik kory czołowej i skroniowej, szerokie bruzdy z przodu, większe komory."""
    im = baza(True)
    p = im.load()
    for k in range(-5, 6):
        a = math.radians(-90 + k * 13)
        for t in range(0, 11):
            q = 1 - t * .028
            x, y = 64 + 38 * q * math.cos(a), 64 + 51 * q * math.sin(a)
            for dx in (0, 1):
                p[round(x) + dx, round(y)] = BK
    d = ImageDraw.Draw(im)
    for z in (-1, 1):
        d.line([(64 + z * 36, 66), (64 + z * 24, 60)], fill=BK, width=3)
        d.polygon([(64 + z * 4, 60), (64 + z * 6, 42), (64 + z * 13, 36), (64 + z * 11, 54)], fill=BK)
    return im


CYS = [(48, 92, 4), (82, 40, 3), (44, 52, 3), (86, 74, 3), (70, 96, 2)]


def mr_cys():
    """MR: torbiele z główką larwy; ta w prawym płacie potylicznym z obrzękiem."""
    im = baza(True)
    kolo(im, 48, 92, 9, G1, G1)
    for x, y, r in CYS:
        kolo(im, x, y, r + 1, G3)
        kolo(im, x, y, r, BK)
        im.putpixel((x, y), WH)
        if r > 2:
            im.putpixel((x + 1, y), WH)
    return im


def tk_cys():
    im = baza()
    for x, y, r in CYS:
        kolo(im, x, y, r, DK)
    for x, y in ((80, 92), (52, 34), (74, 60), (40, 70), (88, 56)):
        kolo(im, x, y, 1.5, WH)
    return im


def mr_czolo():
    """MR po kontraście: jedna zmiana wzmacniająca się na brzegu w prawym płacie czołowym (na obrazie po lewej)."""
    im = baza(True)
    kolo(im, 48, 34, 7, DK, DK)
    kolo(im, 48, 34, 5, WH)
    kolo(im, 48, 34, 3, G3)
    return im


def eus():
    """Ultrasonografia endoskopowa: mały, ciemny, dobrze odgraniczony guzek w trzustce."""
    im = Image.new('RGB', (128, 128))
    p = im.load()
    los = random.Random(7)
    for y in range(128):
        for x in range(128):
            q, a = math.hypot(x - 64, y - 6), math.degrees(math.atan2(y - 6, x - 64))
            if 12 < q < 116 and 28 < a < 152:
                n = los.randrange(9)
                w = 40 + 8 * math.sin(x / 17)
                p[x, y] = (G2 if n < 4 else G3) if w < y < w + 42 else (G3 if n < 3 else DK if n < 7 else BK)
            elif q <= 12 and y > 6:
                p[x, y] = G1 if q > 10 else BK
    kolo(im, 78, 62, 8, G1)
    kolo(im, 78, 62, 7, DK)
    d = ImageDraw.Draw(im)
    d.line([(40, 98), (60, 94), (84, 96), (100, 92)], fill=BK, width=5)
    return im


ZIEL = [(31, 74, 46), (47, 106, 64), (78, 138, 90), (134, 200, 144), (232, 240, 216)]


def zielen(surowa, pal):
    """Paleta nie ma oliwkowych zieleni i liście wychodzą brązowe: zielone piksele dostają najbliższą jasnością zieleń z palety."""
    a, b = Image.open(surowa).convert('RGB'), Image.open(pal).convert('RGB')
    if a.size != b.size:
        return b
    jas = lambda c: .3 * c[0] + .59 * c[1] + .11 * c[2]
    pa, pb = a.load(), b.load()
    for y in range(a.height):
        for x in range(a.width):
            r, g, m = pa[x, y]
            if g > r * 1.04 and g > m * 1.15 and max(r, g, m) - min(r, g, m) > 14:
                j = jas((r, g, m))
                pb[x, y] = min(ZIEL, key=lambda c: abs(jas(c) - j)) if j > 38 else (15, 60, 60) if j > 26 else pb[x, y]
    return b


SKANY = {'scan_tk_zatoka': tk_zatoka, 'scan_mrv': mrv, 'scan_mr_zanik': zanik, 'scan_mr_cys': mr_cys,
         'scan_tk_cys': tk_cys, 'scan_mr_czolo': mr_czolo, 'scan_eus_trzustka': eus}


def main():
    pliki = sorted(RAW.glob('*.png'))
    if pliki:
        subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *map(str, pliki), '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    for f in pliki:
        zielen(f, RAW / 'pal' / f.name).save(A / f.name)
    for n, f in SKANY.items():
        f().save(A / (n + '.png'))
    nowe = [f.stem for f in pliki] + list(SKANY)
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    for n in nowe:
        man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(Image.open(A / (n + '.png')).size),
                            'source': 'kod: tools/grafiki_e23.py' if n in SKANY else 'retrodiffusion rd_pro__default (etap 22)'}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    t = (R / 'index.html').read_bytes().decode('utf-8')
    for lista, wyb in ((r'(const ARTN=\[)', nowe), (r'(const HDART=new Set\(\[)', [n for n in nowe if n.startswith(('er_', 'epi_', 'scene_'))])):
        i = re.search(lista, t).end()
        kon = t.index(']', i)
        t = t[:kon] + ''.join(f",'{n}'" for n in wyb if f"'{n}'" not in t[i:kon]) + t[kon:]
    (R / 'index.html').write_bytes(t.encode('utf-8'))
    print(len(nowe), 'grafik')


main()
