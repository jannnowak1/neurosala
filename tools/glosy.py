"""Głosy postaci z ElevenLabs: casting i próbki obsady (tools/glosy_obsada.json), strona w review/glosy/.
Klucz tylko ze zmiennej ELEVENLABS_API_KEY. Istniejących nagrań nie generuje drugi raz. Wymaga ffmpeg i deno.
  python tools/glosy.py            szacunek liczby znaków, nic nie wysyła
  python tools/glosy.py --generuj  wysyła"""
import base64, html, json, os, pathlib, re, subprocess, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'review' / 'glosy'
API = 'https://api.elevenlabs.io/v1/'
MODEL = 'eleven_v3'
KRUK = ('[dry, sarcastic] Gratuluję. Większość ludzi chwali się samochodem. '
        '[quiet, serious] W tej chorobie nie widać. Mięśnie, którymi człowiek pokazuje strach, też są słabe.')
# głos od zera: opis typu postaci, nigdy nazwisko prawdziwej osoby
KRUK_OPIS = ('Native Polish male, late fifties. A brilliant, world-weary senior neurologist. Low, gravelly, slightly '
             'hoarse baritone with a worn, lived-in texture. Dry, sardonic, commanding charisma; speaks quietly and '
             'unhurriedly, with precise pauses, and never needs to raise his voice. Warmth hidden under irony. '
             'Intimate close-mic studio recording, natural acting, not a narrator or announcer.')
ZESPOL = {'nowicka': 'Barbara Nowicka, rezydentka', 'zielinski': 'Tomasz Zieliński, rezydent',
          'lis': 'Zuzanna Lis, rezydentka', 'anest': 'Anestezjolog'}
# próbkowanie z lat 90.: (podpis, częstotliwość, bity, pasmo od, do, stopień kompresji)
RETRO = {'sb': ('Sound Blaster', 11025, 8, 150, 5000, 5), 'sbp': ('Sound Blaster +', 11025, 7, 200, 4500, 8)}


def post(sciezka, dane):
    req = urllib.request.Request(API + sciezka, data=json.dumps(dane).encode(), headers={
        'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=180) as o:
            return o.read(), o.headers.get('character-cost')
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'{e.code} {e.read().decode("utf-8", "replace")[:300]}') from None


def retro(src, dst, sr, bity, lo, hi, ratio):
    f = (f'highpass=f={lo},lowpass=f={hi},acompressor=threshold=-24dB:ratio={ratio}:attack=4:release=90:makeup=3,'
         f'loudnorm=I=-16:TP=-1.5,aresample={sr},acrusher=bits={bity}:mode=lin:mix=1:aa=0,'
         f'aresample=22050:filter_size=1:phase_shift=0')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', f, '-ac', '1', '-b:a', '32k', str(dst)], check=True)


def przypadki():
    js = ("globalThis.window=globalThis;(0,eval)(Deno.readTextFileSync('data/przypadki_d.js'));"
          "console.log(JSON.stringify(PRZYPADKI_D))")
    r = subprocess.run(['deno', 'run', '--allow-read', '-'], input=js.encode(), capture_output=True, cwd=ROOT, check=True)
    return json.loads(r.stdout)


def skrot(t, n=110):
    """Pierwsze zdania kwestii, bez didaskaliów w nawiasach."""
    t = re.sub(r'\([^)]*\)\s*', '', t).strip()
    w = ''
    for z in re.findall(r'[^.!?…]+[.!?…]+\s*|[^.!?…]+$', t):
        if w and len(w) + len(z) > n:
            break
        w += z
    return w.strip()


def lista():
    obs, P, o = json.loads((ROOT / 'tools/glosy_obsada.json').read_text(encoding='utf-8')), przypadki(), []
    dial = [d for p in P.values() for s in p.get('sceny', {}).values() for d in s.get('d', [])]
    for k, (g, vid) in obs['zespol'].items():
        t = 'Ciśnienie spada, 90/50. Proszę się pospieszyć.' if k == 'anest' else next(t for w, t in dial if w == k)
        o.append((f'zespol_{k}', 'Zespół', ZESPOL[k], g, vid, skrot(t)))
    for c, p in P.items():
        for k, (g, vid) in obs[c].items():
            if k == 'pac':
                n = f"{p['pacjent']['n']}, {p['pacjent']['wiek']}"
                t = next((t for s in p['sceny'].values() for w, t in s.get('d', []) if w == 'pac'), None)
            else:
                O = p['osoby'][k]
                n, t = f"{O['n']}, {O['rola']}", O['w'][O.get('start') or next(iter(O['w']))]['t']
            if t:
                o.append((f'{c}_{k}', p['tytul'], n, g, vid, skrot(t)))
        brak = set(p['osoby']) - set(obs[c])
        if brak:
            print('BRAK OBSADY:', c, brak)
    return obs, o


def main():
    obs, osoby = lista()
    zad = [(f'kruk_{n}', v, KRUK) for n, v in obs['kruk_casting'].items()] + [(i, v, t) for i, _, _, _, v, t in osoby]
    brak = [z for z in zad if not (OUT / f'{z[0]}.mp3').exists()]
    print(f'{len(brak)} nagrań, {sum(len(z[2]) for z in brak)} znaków + projekt głosu Kruka')
    if '--generuj' not in sys.argv:
        return
    OUT.mkdir(parents=True, exist_ok=True)

    def nagraj(z):
        try:
            b, koszt = post(f'text-to-speech/{z[1]}?output_format=mp3_44100_128', {'text': z[2], 'model_id': MODEL})
            (OUT / f'{z[0]}.mp3').write_bytes(b)
            return f'ok {z[0]} {koszt}'
        except Exception as e:
            return f'BŁĄD {z[0]} {e}'
    with ThreadPoolExecutor(3) as ex:
        for w in ex.map(nagraj, brak):
            print(w, flush=True)
    proj = OUT / 'kruk_projekt.json'
    if not proj.exists():
        try:
            b, koszt = post('text-to-voice/design', {'voice_description': KRUK_OPIS, 'text': KRUK, 'model_id': 'eleven_ttv_v3'})
            ids = {}
            for i, p in enumerate(json.loads(b)['previews'], 1):
                (OUT / f'kruk_Własny {i}.mp3').write_bytes(base64.b64decode(p['audio_base_64']))
                ids[f'Własny {i}'] = p['generated_voice_id']
            proj.write_text(json.dumps(ids, ensure_ascii=False, indent=1), encoding='utf-8')
            print('ok projekt głosu', koszt, len(ids))
        except Exception as e:
            print('BŁĄD projekt głosu', e)

    def odtw(i, wersje):
        r = ''
        for k in wersje:
            retro(OUT / f'{i}.mp3', OUT / f'{i}.{k}.mp3', *RETRO[k][1:])
            r += f'<label>{RETRO[k][0]} <audio controls preload="none" src="{html.escape(i)}.{k}.mp3"></audio></label>'
        return r + f'<label>czysty <audio controls preload="none" src="{html.escape(i)}.mp3"></audio></label>'
    s = f'<h2>Doc. Kruk: casting</h2><p><i>{html.escape(re.sub(r"\[[^]]*\] ", "", KRUK))}</i></p>'
    wl = list(json.loads(proj.read_text(encoding='utf-8'))) if proj.exists() else []
    for n in wl + list(obs['kruk_casting']):
        if (OUT / f'kruk_{n}.mp3').exists():
            s += f'<h3>{n}</h3>' + odtw(f'kruk_{n}', ['sbp', 'sb'])
    tyt = ''
    for i, sekcja, n, g, _, t in osoby:
        if not (OUT / f'{i}.mp3').exists():
            continue
        if sekcja != tyt:
            tyt = sekcja
            s += f'<h2>{html.escape(tyt)}</h2>'
        s += f'<h3>{html.escape(n)} <small>głos: {g}</small></h3><p><i>{html.escape(t)}</i></p>' + odtw(i, ['sbp'])
    (OUT / 'index.html').write_text(
        '<!doctype html><html lang="pl"><meta charset="utf-8"><title>Neurosala: obsada głosów</title><style>'
        'body{font:16px sans-serif;max-width:720px;margin:2em auto;padding:0 1em}h2{margin-top:2em;border-bottom:2px solid}'
        'h3{margin:1.2em 0 .2em}p{margin:.2em 0}small{font-weight:400;color:#555}label{display:flex;align-items:center;gap:1em;'
        'justify-content:space-between;margin:.3em 0}</style><h1>Obsada głosów</h1>' + s + '</html>', encoding='utf-8')


if __name__ == '__main__':
    main()
