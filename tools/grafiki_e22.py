"""Etap 22: grafiki nowych przypadków. Paletyzuje art/raw/e22/*.png do assets/, rysuje schematyczne skany,
dopisuje manifest oraz listy ARTN i HDART w index.html. Uruchamiać z katalogu repo."""
import json, pathlib, re, subprocess, sys
from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/e22', R / 'assets'
WH, G1, G2, G3, DK = (242, 242, 228), (200, 200, 212), (144, 144, 168), (88, 88, 120), (46, 46, 78)


def wernicke():
    """MR: symetryczny jasny sygnał w przyśrodkowej części wzgórz, po obu stronach III komory."""
    im = Image.open(A / 'scan_ax_normal.png').convert('RGB')
    p = im.load()
    for y in range(128):
        for x in range(128):
            if ((x - 64) / 40) ** 2 + ((y - 64) / 53) ** 2 < 1:
                p[x, y] = {G1: G2, WH: G2, G2: G3}.get(p[x, y], p[x, y])
    for y in range(57, 75):
        for x in range(50, 79):
            for cx in (59, 69):
                r = ((x - cx) / 4.6) ** 2 + ((y - 65) / 7.5) ** 2
                if p[x, y] != (0, 0, 0) and (r < .7 or (r < 1.3 and (x + y) % 2)):
                    p[x, y] = WH
    return im


def angio():
    """Angio-TK szyi, obraz czołowy: lewa tętnica szyjna wewnętrzna (na obrazie po prawej) zwężona, z krwią w ścianie."""
    im = Image.new('RGB', (128, 128))
    d = ImageDraw.Draw(im)
    d.polygon([(38, 0), (90, 0), (96, 26), (92, 70), (108, 104), (124, 127), (4, 127), (20, 104), (36, 70), (32, 26)], fill=DK)
    for i in range(8):  # trzony kręgów
        y = 20 + i * 13
        d.rectangle([53, y, 75, y + 9], fill=G3)
        d.line([53, y, 75, y], fill=G2)
        d.line([53, y + 9, 75, y + 9], fill=G2)
    d.line([(34, 24), (41, 34), (47, 38)], fill=G2, width=3)
    d.line([(94, 24), (87, 34), (81, 38)], fill=G2, width=3)

    def rura(pts, w, kol=WH):
        for (x0, y0, a), (x1, y1, b) in zip([(*q, v) for q, v in zip(pts, w)], [(*q, v) for q, v in zip(pts[1:], w[1:])]):
            n = max(abs(y1 - y0), abs(x1 - x0), 1) * 2
            for i in range(n + 1):
                t = i / n
                x, y, s = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, (a + (b - a) * t) / 2
                d.rectangle([round(x - s), round(y), max(round(x - s), round(x + s) - 1), round(y)], fill=kol)
    for z in (-1, 1):
        X = lambda v: 64 + z * v
        rura([(X(12), 127), (X(18), 100), (X(20), 74)], [6, 6, 7])
        rura([(X(19), 76), (X(15), 60), (X(14), 30), (X(18), 14)], [4, 3, 3, 2])
        rura([(X(15), 52), (X(10), 48)], [2, 1])
    rura([(44, 76), (41, 60), (41, 34), (44, 4)], [5, 5, 5, 4])
    rura([(84, 76), (87, 62), (87, 34), (84, 22)], [6, 10, 9, 5], G3)   # krew w ścianie
    rura([(84, 76), (86, 64), (85, 50), (85, 34), (84, 22), (84, 4)], [6, 3, 1.5, 1.5, 3, 4])
    return im


def main():
    pliki = sorted(RAW.glob('*.png'))
    if pliki:
        subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *map(str, pliki), '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    for f in pliki:
        Image.open(RAW / 'pal' / f.name).convert('RGB').save(A / f.name)
    wernicke().save(A / 'scan_mr_wernicke.png')
    angio().save(A / 'scan_angio_szyja.png')
    nowe = [f.stem for f in pliki] + ['scan_mr_wernicke', 'scan_angio_szyja']
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    for n in nowe:
        man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(Image.open(A / (n + '.png')).size),
                            'source': 'kod: tools/grafiki_e22.py' if n.startswith('scan') else 'retrodiffusion rd_pro__default (etap 22)'}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    t = (R / 'index.html').read_bytes().decode('utf-8')
    for lista, wyb in ((r'(const ARTN=\[)', nowe), (r'(const HDART=new Set\(\[)', [n for n in nowe if n[:3] in ('er_', 'epi')])):
        i = re.search(lista, t).end()
        kon = t.index(']', i)
        t = t[:kon] + ''.join(f",'{n}'" for n in wyb if f"'{n}'" not in t[i:kon]) + t[kon:]
    (R / 'index.html').write_bytes(t.encode('utf-8'))
    print(len(nowe), 'grafik')


main()
