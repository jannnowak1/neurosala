"""Próbki głosów ElevenLabs dla ról z gry (GLROLE w index.html) + strona do odsłuchu w review/glosy/.
Klucz tylko ze zmiennej ELEVENLABS_API_KEY. Gotowych plików nie generuje drugi raz.
  python tools/glosy_probki.py            szacunek liczby znaków, nic nie wysyła
  python tools/glosy_probki.py --generuj  wysyła"""
import html, json, os, pathlib, re, subprocess, sys, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'review' / 'glosy'
MODEL = 'eleven_v3'
# rola -> [(podpis, voice_id, model)]; głosy z biblioteki ElevenLabs, rodzime polskie
ROLE = {
    'patient': [('Ryszard', 'jJYvw04W4nFnH9II4y4C'), ('Rafał', 'CLuTGacrAhcIhaJslbXt')],
    'patientF': [('Ania', 'F4S1QHSHuBfGEaPzx8aN'), ('Joanna', 'H3IcxEgdFxIEJAqMc0Bc')],
    'kruk': [('Tomasz', 'g8ZOdhoD9R6eYKPTjKbE'), ('Michał', 'bhehD3jAYQsch18622NF'), ('Marek', 'Tq9w09mAjuFKRAZRcBR5'),
             ('Tomasz_v2', 'g8ZOdhoD9R6eYKPTjKbE', 'eleven_multilingual_v2'),
             ('Michał_v2', 'bhehD3jAYQsch18622NF', 'eleven_multilingual_v2'),
             ('Marek_v2', 'Tq9w09mAjuFKRAZRcBR5', 'eleven_multilingual_v2')],
    'rezF': [('Kinga', 'hq1SDzCP9HutY7Ea9PAW'), ('Nikola', 'ykDBnRZutaXI5uM62p9r')],
    'rezM': [('Kamil', 'mr1ubFaLs5xVrh1EqWtc'), ('Ignacius', 'C1DBnkwmDIzoLOPlBvSg')],
    'anest': [('Arkadiusz', 'NVY0keDZfvfaxrTUzhSK'), ('Adam', 'o11yegU3CL24TZ1qcm6b')],
    'nurse': [('Kasia', '2IG19NvuEAFSWMSkq7wB'), ('Alicja', 'ldzFbnOs5w23MLcNBXQx')],
    'f': [('Aneta', 'Pid5DJleNF2sxsuF6YKD'), ('Beatrycze', 'r0DBxdmWULSkPhMsgKav')],
    'm': [('Tomasz_Z', 'xsSg7GkDPDhaGZpbKOLn'), ('Maciej', 'Qs4qmNrqlneCgYPLSNQ7')]}

# brzmienie próbek z lat 90.: (podpis, częstotliwość, bity, pasmo od, do)
RETRO = {'sb': ('Sound Blaster: 11 kHz, 8 bitów', 11025, 8, 150, 5000),
         'mocne': ('mocna kompresja: 8 kHz, 5 bitów', 8000, 5, 250, 3600)}


def retro(src, dst, sr, bity, lo, hi):
    """Wyrównanie głośności, wąskie pasmo, niskie próbkowanie, zgrubna kwantyzacja; wynik MP3 32 kb/s."""
    f = (f'highpass=f={lo},lowpass=f={hi},acompressor=threshold=-22dB:ratio=5:attack=4:release=90:makeup=3,'
         f'loudnorm=I=-16:TP=-1.5,aresample={sr},acrusher=bits={bity}:mode=lin:mix=1:aa=0,'
         f'aresample=22050:filter_size=1:phase_shift=0')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', f, '-ac', '1', '-b:a', '32k', str(dst)], check=True)


def main():
    src = (ROOT / 'index.html').read_text(encoding='utf-8')
    blok = re.search(r'const GLROLE=\[(.*?)\];', src, re.S).group(1)
    role = re.findall(r"\['(\w+)','([^']*)','([^']*)'\]", blok)
    todo = [(r, n, t, g[0], g[1], (g + (MODEL,))[2]) for r, n, t in role for g in ROLE[r]]
    brak = [x for x in todo if not (OUT / f'{x[0]}_{x[3]}.mp3').exists()]
    print(f'{len(brak)} próbek, {sum(len(x[2]) for x in brak)} znaków')
    if '--generuj' not in sys.argv:
        return
    OUT.mkdir(parents=True, exist_ok=True)
    for r, _, t, v, vid, model in brak:
        req = urllib.request.Request(
            f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_64',
            data=json.dumps({'text': t, 'model_id': model}).encode(),
            headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=90) as o:
                (OUT / f'{r}_{v}.mp3').write_bytes(o.read())
                print('ok', r, v, 'koszt:', o.headers.get('character-cost'))
        except urllib.error.HTTPError as e:
            print('BŁĄD', r, v, e.code, e.read().decode('utf-8', 'replace')[:400])
            if e.code in (401, 402, 429):
                break
    rows = ''
    for r, n, t in role:
        rows += f'<h2>{html.escape(n)}</h2><p><i>{html.escape(t)}</i></p>'
        for g in ROLE[r]:
            czysty = OUT / f'{r}_{g[0]}.mp3'
            if not czysty.exists():
                continue
            rows += f'<h3>{g[0].replace("_", " ")}</h3>'
            for k, (opis, *par) in RETRO.items():
                retro(czysty, OUT / f'{r}_{g[0]}.{k}.mp3', *par)
                rows += f'<p>{opis}<br><audio controls preload="none" src="{r}_{g[0]}.{k}.mp3"></audio></p>'
            rows += f'<p>czysty<br><audio controls preload="none" src="{czysty.name}"></audio></p>'
    (OUT / 'index.html').write_text('<!doctype html><html lang="pl"><meta charset="utf-8"><title>Próbki głosów</title>'
        '<style>body{font:16px sans-serif;max-width:640px;margin:2em auto;padding:0 1em}</style>'
        f'<h1>Próbki głosów</h1>{rows}</html>', encoding='utf-8')


main()
