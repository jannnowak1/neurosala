"""Anestezjolog i pielęgniarka 64x96 (skala Kruka) i tło okienka ZESPÓŁ 160x96: art/raw/tm/ -> assets/ + manifest."""
import json, pathlib, subprocess, sys
from PIL import Image

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/tm', R / 'assets'
ZESP = {'char_anesthetist': ('ane', 13301, 13311), 'char_nurse': ('pie', 13302, 13312)}

if __name__ == '__main__':
    for z, *_ in ZESP.values():
        at = Image.new('RGBA', (512, 96))
        for i in range(8):
            at.paste(Image.open(RAW / f'a_{z}_{i}.png').convert('RGBA'), (i * 64, 0))
        at.save(RAW / f'atlas_{z}.png')
    pl = [str(RAW / 'tlo_1.png')] + [str(RAW / f'atlas_{z[0]}.png') for z in ZESP.values()]
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *pl, '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    mf = A / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf-8'))
    im = Image.open(RAW / 'pal/tlo_1.png').convert('RGB')
    im.save(A / 'scene_team.png')
    man['assets']['scene_team'] = {'file': 'scene_team.png', 'frames': 1, 'size': list(im.size), 'source': 'retrodiffusion rd_pro__default 160x96 (wariant 1): tools/grafiki_tm.py'}
    for n, (z, s1, s2) in ZESP.items():
        Image.open(RAW / f'pal/atlas_{z}.png').convert('RGBA').save(A / f'{n}.png')
        (A / f'{n}.json').write_text('{"frame": [64, 96], "count": 8, "cols": 8, "fps": 4}', encoding='utf-8')
        man['assets'][n].update(size=[64, 96], frames=8, fps=4, source=f'pixellab create_image_pro seed {s1} (styl: char_kruk) + animate_image seed {s2}: tools/grafiki_tm.py')
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
