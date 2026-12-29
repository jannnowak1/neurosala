"""Efekty i tła dźwiękowe z ElevenLabs (sound effects). Wymaga ffmpeg i klucza ELEVENLABS_API_KEY (albo .env).
  python -X utf8 tools/dzwieki.py              czego brakuje i ile kredytów (40 za sekundę), nic nie wysyła
  python -X utf8 tools/dzwieki.py --generuj    nagrywa brakujące i składa data/dzwieki.js
Nazwa efektu = klucz SND.play w index.html: nagranie zastępuje syntezę, a gdy go brak, gra synteza.
Tła (amb_*) wybiera AMBN w index.html po nazwie grafiki sceny. Zmieniony opis nagrywa się od nowa. Oryginały w art/raw/dzwieki/ (poza repo).
Dźwięki są w pliku .js jako base64, bo gra ma działać także otwarta z dysku, bez serwera."""
import base64, hashlib, json, os, pathlib, re, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import glosy  # wczytuje klucz z .env

R = pathlib.Path(__file__).resolve().parent.parent
RAW = R / 'art/raw/dzwieki'
TLA = {
    'izba': 'Quiet hospital emergency department ambience at night, soft heart monitor beeps far away, distant muffled footsteps and a cart rolling, air vent hum, no speech, no alarm',
    'sala': 'Operating room ambience, ventilator breathing slowly in and out, soft air conditioning, faint clink of metal instruments, no speech, no beeps',
    'oiom': 'Intensive care unit at night, ventilator rhythm, soft steady monitor in the distance, low electronic hum, no speech, no alarm',
    'korytarz': 'Empty hospital corridor at night, vending machine compressor hum, fluorescent light buzz, distant door closing, no speech',
    'gabinet': 'Old quiet study at night, slow wall clock ticking, faint radiator, soft wind outside the window, no speech, no music',
    'dom': 'Quiet lived-in kitchen interior, old refrigerator hum, faint clock, muffled street far outside, no speech',
    'natura': 'Countryside garden in the morning, gentle birdsong, light breeze in leaves, one distant dog, no speech',
    'miasto': 'Quiet small town street, distant light traffic, a bicycle passing, a streetcar bell far away, sparrows, no speech',
    'zegary': 'Clockmaker workshop, many antique clocks ticking at different speeds together, calm, no chimes, no speech',
    'kuchnia': 'Busy small restaurant kitchen, soup pot bubbling, gentle sizzling, soft clatter of plates, no speech',
    'noc': 'Steady soft rain on a window at night, distant low thunder, empty room, melancholic, no speech, no music',
    'rezonans': 'Inside MRI scanner room, rhythmic loud knocking and buzzing of an MRI machine heard through a wall, cold head pump chirping',
    'orkiestra': 'Orchestra tuning up quietly in a concert hall before the show, strings and brass warming up, distant, no speech, no applause',
}
EF = {
    'drill': (0.9, 'surgical cranial drill burr drilling into bone, short burst, close'),
    'krani': (0.8, 'high speed craniotome bone saw cutting bone, short burst, close'),
    'suck': (2.0, 'surgical suction tube sucking fluid, continuous gurgling hiss, steady, close'),
    'zap': (0.5, 'bipolar electrocautery, short electric sizzle on wet tissue'),
    'splash': (0.8, 'syringe squirting saline irrigation onto a wet surface, short'),
    'crunch': (0.5, 'small bone piece snapped by a bone rongeur, short crunch'),
    'clip': (0.5, 'small metal surgical clip snapping shut, single click'),
    'clink': (0.6, 'steel surgical instrument placed on a metal tray, single clink'),
    'staple': (0.5, 'skin stapler firing once, single mechanical click'),
    'stitch': (0.5, 'suture thread pulled through fabric, single quick pull'),
    'screw': (0.7, 'tiny screwdriver tightening a small metal screw, short ratchet'),
    'scalpel': (0.5, 'scalpel blade slicing once, very soft short swish'),
    'mlot': (0.5, 'rubber reflex hammer tapping a knee once, soft dull tap'),
    'light': (0.5, 'penlight button click, single'),
    'rustle': (0.7, 'hospital bed sheet and gown rustling, short'),
    'scratch': (0.5, 'pencil drawing a quick line on paper, short'),
    'kartka': (0.5, 'index card pinned onto a cork board, paper and pin tap'),
    'thud': (0.7, 'arm falling limp onto a mattress, single soft thud'),
    'telefon': (2.2, 'old desk telephone ringing twice, ring tone, interior'),
    'drzwi': (1.6, 'three knocks on a wooden apartment door, then the door opens with a creak'),
    'karetka': (2.4, 'hospital automatic doors open and a stretcher rolls in quickly on tiles, no speech, no siren'),
}
TS = 10.0


def nazwa(k, t, s): return RAW / f'{k}_{hashlib.md5(f"{t}|{s}".encode()).hexdigest()[:8]}.mp3'


def zrob(x):
    k, s, t, petla, f = x
    q = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128',
        data=json.dumps({'text': t, 'duration_seconds': s, 'prompt_influence': 0.5, 'loop': petla, 'model_id': 'eleven_text_to_sound_v2'}).encode(),
        headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(q, timeout=180) as o: f.write_bytes(o.read()); return int(o.headers.get('character-cost') or 0)
    except urllib.error.HTTPError as e: print('BŁĄD', k, e.code, e.read()[:200]); return 0


def main():
    W = [('amb_' + k, TS, t, True) for k, t in TLA.items()] + [(k, s, t, False) for k, (s, t) in EF.items()]
    W = [(*w, nazwa(w[0], w[2], w[1])) for w in W]
    brak = [w for w in W if not w[4].exists()]
    print(f'{len(W)} dźwięków, brakuje {len(brak)}, ok. {round(sum(w[1] for w in brak) * 40)} kredytów')
    if '--generuj' not in sys.argv: return
    RAW.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(3) as ex: print('koszt w kredytach:', sum(ex.map(zrob, brak)))
    o = {}
    for k, s, t, petla, f in W:
        if not f.exists(): continue
        fl = 'highpass=f=110,highpass=f=110,loudnorm=I=-24:TP=-3' if petla else 'silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-18:TP=-2'
        m = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', fl, '-ar', '44100' if not petla else '32000', '-ac', '1', '-b:a', '56k' if petla else '64k', '-f', 'mp3', '-'], capture_output=True, check=True).stdout
        o[k] = base64.b64encode(m).decode()
    p = R / 'data/dzwieki.js'
    p.write_text('/* efekty i tła, tworzy tools/dzwieki.py */\nwindow.DZWIEKI={\n' + ',\n'.join(f'"{k}":"{v}"' for k, v in o.items()) + '};\n', encoding='utf-8', newline='\n')
    h = hashlib.md5(p.read_bytes()).hexdigest()[:8]
    i = R / 'index.html'; s = i.read_bytes().decode('utf-8')
    i.write_bytes(re.sub(r"data/dzwieki\.js\?v=\w*", f'data/dzwieki.js?v={h}', s).encode('utf-8'))
    print(len(o), 'dźwięków,', p.stat().st_size // 1024, 'KB')


if __name__ == '__main__': main()
