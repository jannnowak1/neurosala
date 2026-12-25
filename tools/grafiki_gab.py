"""Gabinet Kruka 320x120 i rezydenci 64x96 w skali Kruka: art/raw/gab/ -> assets/ + manifest."""
import json, pathlib, subprocess, sys
from PIL import Image

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/gab', R / 'assets'
ZESP = {'char_nowicka': ('now', 13202, 13212), 'char_zielinski': ('zie', 13203, 13213), 'char_lis': ('lis', 13204, 13214)}

if __name__ == '__main__':
    for z, *_ in ZESP.values():      # klatka 0 = spoczynek, 1-7 = mówienie
        at = Image.new('RGBA', (512, 96))
        for i in range(8):
            at.paste(Image.open(RAW / f'a_{z}_{i}.png').convert('RGBA'), (i * 64, 0))
        at.save(RAW / f'atlas_{z}.png')
    pl = [str(RAW / 'gab_0.png')] + [str(RAW / f'atlas_{z[0]}.png') for z in ZESP.values()]
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *pl, '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    im = Image.open(RAW / 'pal/gab_0.png').convert('RGB')
    p, ziel = im.load(), im.getpixel((160, 40))
    for y in range(14, 67):          # tablica jednolicie zielona, bez plamy po paletyzacji
        for x in range(108, 212):
            p[x, y] = ziel
    im.save(A / 'scene_office.png')
    man['assets']['scene_office'] = {'file': 'scene_office.png', 'frames': 1, 'size': list(im.size), 'source': 'retrodiffusion rd_pro__default 320x120 (wariant 0): tools/grafiki_gab.py'}
    for n, (z, s1, s2) in ZESP.items():
        Image.open(RAW / f'pal/atlas_{z}.png').convert('RGBA').save(A / f'{n}.png')
        (A / f'{n}.json').write_text('{"frame": [64, 96], "count": 8, "cols": 8, "fps": 6}', encoding='utf-8')
        man['assets'][n].update(size=[64, 96], frames=8, source=f'pixellab create_image_pro seed {s1} (styl: char_kruk) + animate_image seed {s2}: tools/grafiki_gab.py')
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    print('gabinet i', len(ZESP), 'postacie')
