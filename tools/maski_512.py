# -*- coding: utf-8 -*-
"""Nowe maski stref do scen wizyt w rozdzielczości 512x320.

Maski zostają w układzie logicznym 320x200 (gra przelicza kliknięcie na ten układ),
więc prostokąty podane niżej to współrzędne logiczne odczytane z nowych grafik.
Kolejność na liście ma znaczenie: późniejsza strefa zamalowuje wcześniejszą.
"""
import json, pathlib, subprocess, sys
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parent.parent
MASKI = ROOT / 'art' / 'masks'

KOLORY = ['#ff0000','#00ff00','#0000ff','#ffff00','#00ffff','#ff00ff','#ff8000','#8000ff',
          '#00ff80','#0080ff','#80ff00','#ff0080','#808000','#008080','#800080','#c0c0c0']

STREFY = {
 'scene_cellar': [
   ('kalendarz',[20,45,24,36]), ('polki',[60,37,171,75]), ('piec',[241,116,50,50]),
   ('garnek',[247,87,28,25]), ('pudla',[37,112,44,69]), ('kosz',[181,159,38,28]),
   ('odpadki',[284,147,28,41]), ('sloik',[163,102,20,24]), ('widelec',[138,122,24,12]),
   ('wieczko',[180,118,22,12])],
 'scene_dorm': [
   ('okno',[95,14,48,60]), ('lozko_mai',[6,100,70,78]), ('lozko_kingi',[162,125,157,74]),
   ('sztaluga',[81,53,41,72]), ('krzeslo',[119,94,31,41]), ('szuflada',[153,59,34,59]),
   ('lustro',[203,25,38,59]), ('kalendarz',[242,44,20,34]), ('notes',[196,95,34,16])],
 'scene_kitchen_co': [
   ('okno',[100,16,53,100]), ('rura',[34,6,25,78]), ('kaloryfer',[106,125,38,34]),
   ('stol',[181,134,94,47]), ('drzwi',[284,12,29,176]), ('pranie',[162,91,47,66]),
   ('palniki',[41,122,50,13]), ('czajnik',[72,103,19,22]), ('kratka',[164,24,20,16]),
   ('kalendarz',[205,55,22,32])],
 'scene_garage': [
   ('auto',[0,87,134,78]), ('narzedzia',[212,53,69,60]), ('okno',[281,37,31,72]),
   ('krzeslo',[244,125,56,62]), ('rura',[169,47,22,56]), ('piecyk',[159,103,35,50]),
   ('drewno',[187,128,44,38])],
 'scene_garden': [
   ('siatka',[237,59,50,50]), ('warzywa',[237,122,80,34]), ('truskawki',[146,155,154,45]),
   ('buda',[6,122,47,50]), ('pies',[44,144,44,34]), ('konewka',[103,116,31,25]),
   ('rekawice',[84,70,16,22]), ('tropy',[120,152,26,30]), ('miska',[94,176,26,22])],
 'scene_home_bath': [
   ('okno',[62,22,41,72]), ('terma',[22,37,38,78]), ('wanna',[19,122,138,59]),
   ('pralka',[219,112,63,63]), ('pudelko',[248,95,24,24]), ('kratka',[122,26,22,18]),
   ('lampa',[172,25,16,31]), ('pies',[187,166,47,28])],
 'scene_kitchen': [
   ('okno',[178,34,53,69]), ('lodowka',[256,44,53,144]), ('kuchenka',[37,106,72,75]),
   ('kosz',[6,140,31,47]), ('sloiki',[81,31,53,37]), ('kalendarz',[150,53,20,28]),
   ('talerz',[180,142,38,16]), ('sloik',[159,126,22,26])],
 'scene_bor': [
   ('grzyby',[77,5,94,50]), ('okno',[60,37,67,70]), ('kalendarz',[16,83,26,38]),
   ('apteczka',[6,28,26,18]), ('kosz',[80,98,34,34]), ('pies',[160,156,61,36]), ('kalosze',[285,135,29,37])],
 'scene_kzm': [
   ('sery',[13,62,76,66]), ('palnik',[86,76,53,34]), ('butelki',[146,91,65,37]),
   ('zeszyt',[198,42,24,42]), ('koza',[253,90,34,61]), ('banka',[20,145,29,50])],
 'scene_zyl': [
   ('lozko',[13,50,198,125]), ('medale',[21,0,102,70]), ('butelka',[217,66,15,32]),
   ('pigulki',[224,97,20,11]), ('plan',[245,113,33,49]), ('torba',[186,132,54,39]), ('buty',[132,157,47,33])],
 'scene_kil': [
   ('lustro',[66,12,137,80]), ('frak',[206,10,60,112]), ('fotel',[227,84,84,111]),
   ('koperty',[29,68,45,42]), ('pulpit',[154,74,61,46]), ('walizka',[15,130,82,68]), ('batuta',[81,178,57,20])],
 'scene_ins': [
   ('lodowka',[9,24,123,140]), ('okno',[197,13,87,86]), ('kurtka',[243,95,68,90]),
   ('leki',[136,86,22,15]), ('budzik',[159,86,24,16]), ('slodycze',[129,105,102,30]), ('butelki',[39,165,69,25])],
 'scene_cys': [
   ('kanapa',[56,94,148,70]), ('tablica',[16,30,80,57]), ('swinia',[140,45,61,22]),
   ('lustro',[237,39,72,128]), ('plecak',[13,122,58,68]), ('mapa',[182,150,65,44]), ('rysunki',[146,159,40,19])],
 'scene_oph': [
   ('jezioro',[154,81,92,50]), ('pyton',[175,3,55,55]), ('liscie',[83,93,53,37]),
   ('kran',[227,110,36,78]), ('wylinka',[130,160,63,33]), ('kosz',[10,142,55,54])],
 'scene_met': [
   ('butelki',[0,83,115,90]), ('tablica',[259,20,46,61]), ('zlew',[205,70,62,60]), ('skrzynka',[183,122,34,32]),
   ('tort',[275,97,40,55]), ('kanister',[149,102,33,49])],
 'scene_gca': [
   ('manekin',[42,34,42,130]), ('toaletka',[84,60,48,60]), ('poduszka',[32,152,44,36]), ('leki',[155,30,52,56]),
   ('kalendarz',[208,42,23,37]), ('maszyna',[172,87,64,50]), ('talerz',[128,104,46,44])],
 'scene_n2o': [
   ('naboje',[24,166,272,34]), ('balony',[50,80,124,76]), ('butla',[12,92,24,84]), ('lodowka',[247,96,69,92]),
   ('tasma',[250,26,60,76]), ('prysznic',[193,20,46,118]), ('syfon',[132,103,27,60])],
 'scene_cjd': [
   ('szafa',[44,17,99,117]), ('biurko',[44,134,160,60]), ('zegar',[180,15,48,150]), ('zdjecie',[153,40,25,38]),
   ('magnetofon',[129,96,45,43]), ('lampa',[90,103,32,44]), ('filizanka',[209,176,26,18])],
 'scene_rop': [
   ('mundury',[18,35,28,68]), ('stolik',[0,108,58,45]), ('kosz',[272,153,42,42]), ('pulpit',[149,78,38,40]),
   ('trabka',[113,128,52,24]), ('futeral',[148,151,50,43]), ('helm',[103,25,45,26]), ('dyplomy',[94,51,62,20]),
   ('lustro',[191,26,33,46]), ('beben',[223,65,38,30])],
 'scene_chl': [
   ('szafa',[20,40,68,125]), ('koperta',[266,150,46,24]), ('notes',[242,136,50,24]), ('tabletki',[297,134,10,18]),
   ('stol',[92,125,107,50]), ('golab',[220,38,27,46]), ('chusty',[113,60,44,36]), ('okno',[167,42,50,56]),
   ('plakat',[249,62,26,34]), ('roslina',[286,86,30,36])],
 'scene_chi': [
   ('okienko',[49,30,85,70]), ('polka',[141,3,71,47]), ('garnek',[112,62,126,138]), ('rekawice',[139,122,33,60]), ('deska',[34,128,88,40]), ('apteczka',[6,103,47,39]), ('zlew',[241,56,79,44]), ('talerz',[225,169,44,30]), ('stolek',[269,128,47,66])],
 'scene_lgi': [
   ('stojacy',[6,12,58,182]), ('kukulki',[62,16,126,87]), ('stol',[66,69,137,126]), ('okno',[185,26,54,75]), ('kalendarz',[244,45,31,44]), ('kapelusz',[278,44,42,36]), ('imbryk',[222,94,59,61]), ('lozko',[234,116,86,72]), ('trybiki',[56,175,25,19])],
 'scene_myo': [
   ('drzwi',[6,38,44,137]), ('wieszak',[59,59,33,97]), ('portrety',[125,50,84,51]), ('kredens',[128,91,73,56]), ('album',[124,121,92,85]), ('fotel',[211,94,45,64]), ('telewizor',[256,84,43,60]), ('kolyska',[245,131,61,68]), ('plakaty',[300,128,20,53])],
 'scene_fnd': [
   ('kask',[31,50,24,30]), ('balkon',[66,28,73,75]), ('rower',[5,94,83,72]), ('medale',[147,41,42,40]), ('lustro',[204,39,45,72]), ('stolik',[138,122,81,56]), ('mata',[189,147,95,52]), ('wozek',[259,92,61,64]), ('kot',[281,150,39,31]), ('buty',[53,170,42,27])],
}

def main():
    for scena, lista in STREFY.items():
        im = Image.new('RGB', (320, 200), (0, 0, 0))
        d = ImageDraw.Draw(im)
        legenda = {}
        for i, (nazwa, (x, y, w, h)) in enumerate(lista):
            kol = KOLORY[i]
            legenda[kol] = nazwa
            d.rectangle([x, y, x + w - 1, y + h - 1], fill=kol)
        p = MASKI / (scena + '.png')
        im.save(p)
        (MASKI / (scena + '.legend.json')).write_text(
            json.dumps(legenda, ensure_ascii=False, indent=1), encoding='utf8')
        subprocess.run([sys.executable, str(ROOT / 'tools' / 'hitmask.py'), str(p)], check=True)

if __name__ == '__main__':
    main()
