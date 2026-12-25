# -*- coding: utf-8 -*-
"""Etap 20: sceny 512x320 i portrety 192x192 zamiast 320x200 i 96x96.
Kopiuje wybrane pliki z art/raw/hd/pal do assets/, poprawia drobne usterki
i uaktualnia assets/manifest.json oraz zbiór HDART w index.html."""
import json, pathlib, re
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAL = ROOT / 'art' / 'raw' / 'hd' / 'pal'
ASS = ROOT / 'assets'

SCENY = ['epi_ces','epi_tn','epi_co','epi_mg','epi_nph','epi_pit','epi_tc','epi_nmdar',
         'epi_okno','epi_korytarz','epi_puste','epi_oiom','epi_noc',
         'kryzys_oddech','kryzys_telefon',
         'er_young_f','er_mid_f','er_mid_m','er_old_f','er_old_m',
         'scene_er','scene_title','scene_hall','scene_icu',
         'scene_cellar','scene_dorm','scene_kitchen_co','scene_garage','scene_garden','scene_home_bath','scene_kitchen']
PORTRETY = {  # port_<id>  ->  plik w art/raw/hd/pal
 'port_ces_pacjent':'p_ces_pacjent','port_ces_brat':'p_ces_brat','port_ces_zona':'p_ces_zona_b',
 'port_tn_pacjentka':'p_tn_pacjentka','port_tn_corka':'p_tn_corka','port_tn_dentysta':'p_tn_dentysta',
 'port_co_pac':'p_co_pac','port_co_maz':'p_co_maz','port_co_corka':'p_co_corka','port_co_sasiad':'p_co_sasiad',
 'port_mg_pacjent':'p_mg_pacjent','port_mg_zona':'p_mg_zona','port_mg_kierownik':'p_mg_kierownik',
 'port_nph_pac':'p_nph_pac','port_nph_corka':'p_nph_corka','port_nph_zona':'p_nph_zona','port_nph_siostra':'p_nph_siostra',
 'port_pit_pacjent':'p_pit_pacjent','port_pit_zona':'p_pit_zona','port_pit_kierowniczka':'p_pit_kierowniczka',
 'port_tc_pacjentka':'p_tc_pacjentka','port_tc_corka':'p_tc_corka','port_tc_weterynarz':'p_tc_weterynarz','port_tc_neurolog':'p_tc_neurolog',
 'port_bot_pacjent':'p_bot_pacjent','port_bot_zona':'p_bot_zona','port_bot_tesciowa':'p_bot_tesciowa','port_bot_realizator':'p_bot_realizator',
 'port_nmdar_pacjentka':'p_nmdar_pacjentka','port_nmdar_matka':'p_nmdar_matka','port_nmdar_kinga':'p_nmdar_kinga','port_nmdar_psychiatra':'p_nmdar_psychiatra',
}
EXTRA = {'epi_bot':'t_epi_bot_2'}   # kadr wybrany w próbie stylu

def bez_ramki(im):
    """ucina jasną ramkę, jeśli generator ją dorysował, i skaluje z powrotem"""
    px = im.load(); w, h = im.size
    rog = px[2, 2]
    if sum(rog[:3]) < 600:
        return im
    m = 0
    while m < 12 and sum(px[m, h // 2][:3]) > 600:
        m += 1
    if not m:
        return im
    return im.crop((m, m, w - m, h - m)).resize((w, h), Image.NEAREST)

def main():
    nowe = {}
    for n in SCENY + list(EXTRA):
        src = PAL / ((EXTRA.get(n) or 's_' + n) + '.png')
        im = Image.open(src).convert('RGB')
        im.save(ASS / (n + '.png'))
        nowe[n] = im.size
    for cel, src in PORTRETY.items():
        im = bez_ramki(Image.open(PAL / (src + '.png')).convert('RGB'))
        im.save(ASS / (cel + '.png'))
        nowe[cel] = im.size
    # manifest (pliki w repo mają końce wierszy CRLF)
    mf = ASS / 'manifest.json'
    man = json.loads(mf.read_text(encoding='utf8'))
    poz = man['assets']
    for ident, (w, h) in nowe.items():
        wpis = poz.setdefault(ident, {'file': ident + '.png', 'frames': 1})
        wpis['size'] = [w, h]
        wpis['source'] = 'retrodiffusion rd_pro__default (etap 20: wyzsza rozdzielczosc)'
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf8', newline='\r\n')
    # HDART w index.html
    idx = ROOT / 'index.html'
    t = idx.read_text(encoding='utf8')
    lista = ','.join("'%s'" % n for n in SCENY + list(EXTRA))
    t2, ile = re.subn(r"const HDART=new Set\(\[[^\]]*\]\)", "const HDART=new Set([%s])" % lista, t, count=1)
    assert ile == 1, 'nie znalazłem HDART w index.html'
    idx.write_text(t2, encoding='utf8', newline='')
    print('%d scen, %d portretów, HDART: %d pozycji' % (len(SCENY) + len(EXTRA), len(PORTRETY), len(SCENY) + len(EXTRA)))

if __name__ == '__main__':
    main()
