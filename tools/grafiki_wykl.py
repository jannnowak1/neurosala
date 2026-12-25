"""Sale wykładowe 320x200 (gra pokazuje je x2, tak jak postacie): art/raw/lec/ -> assets/ + manifest."""
import json, pathlib, subprocess, sys
from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/lec', R / 'assets'
WYBOR = {'scene_lecture': 'prof_0', 'scene_lec_rad': 'rad_1', 'scene_lec_sim': 'vas_1'}

if __name__ == '__main__':
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(RAW / f'{z}.png') for z in WYBOR.values()], '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    for n, z in WYBOR.items():
        im = Image.open(RAW / 'pal' / f'{z}.png').convert('RGB')
        if n == 'scene_lecture':      # odblask lampy po paletyzacji był brązową plamą na tablicy
            ImageDraw.Draw(im).rectangle((120, 26, 170, 110), fill=im.getpixel((200, 60)))
        im.save(A / f'{n}.png')
        man['assets'][n] = {'file': n + '.png', 'frames': 1, 'size': list(im.size), 'source': 'retrodiffusion rd_pro__default 320x200: tools/grafiki_wykl.py'}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    print(len(WYBOR), 'sale')
