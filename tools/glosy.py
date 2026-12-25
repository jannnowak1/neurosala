"""Nagrania postaci z ElevenLabs: wszystkie kwestie, które gra podaje do VOICE.say.
Obsada: tools/glosy_obsada.json. Klucz ze zmiennej ELEVENLABS_API_KEY albo z pliku .env (poza repo, tworzy go `elevenlabs onboard`). Wymaga ffmpeg i deno.
  python tools/glosy.py            ile kwestii brakuje i ile to znaków, nic nie wysyła
  python tools/glosy.py --generuj  nagrywa brakujące, składa assets/glosy/ i data/glosy.js
Oryginały zostają w art/raw/glosy/ (poza repo). Zmieniony tekst albo głos nagrywa się od nowa,
a nagrania, których gra już nie używa, znikają z assets/glosy/."""
import json, os, pathlib, re, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW, GRA = ROOT / 'art/raw/glosy', ROOT / 'assets/glosy'
MODEL = 'eleven_v3'
if not os.environ.get('ELEVENLABS_API_KEY') and (ROOT / '.env').exists():
    for w in (ROOT / '.env').read_text(encoding='utf-8').splitlines():
        k, _, v = w.partition('=')
        if k.strip() == 'ELEVENLABS_API_KEY':
            os.environ['ELEVENLABS_API_KEY'] = v.strip().strip('"\'')
# wskazówki aktorskie dla Kruka zależnie od sceny (znaczniki modelu v3, nie są czytane)
KRUK = {'start': '[dry, sarcastic]', 'dobry': '[dry, sarcastic]', 'zly': '[quiet, serious]',
        'smierc': '[quiet, grave]', 'przeblysk': '[sarcastic, confident]'}

# zapis tylko do mowy, tekst w grze bez zmian
MOWA = {'około 31': 'około trzydziestu jeden', 'EtCO₂': 'ce o dwa w wydechu', 'Hiperwentyluję': 'Hiper-wentyluję', 'hiperwentyluję': 'hiper-wentyluję'}


def gid(t):
    """Ten sam skrót co gid() w index.html (FNV-1a po jednostkach UTF-16)."""
    h, b = 0x811c9dc5, t.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h = ((h ^ int.from_bytes(b[i:i + 2], 'little')) * 0x01000193) & 0xffffffff
    return f'{h:08x}'


def przypadki():
    js = ("globalThis.window=globalThis;(0,eval)(Deno.readTextFileSync('data/przypadki_d.js'));"
          "console.log(JSON.stringify(PRZYPADKI_D))")
    r = subprocess.run(['deno', 'run', '--allow-read', '-'], input=js.encode(), capture_output=True, cwd=ROOT, check=True)
    return json.loads(r.stdout)


def kwestie(obs):
    """[(gdzie, kto, tekst dokładnie jak w grze, scena)]"""
    o = []
    for c, p in przypadki().items():
        m = re.search(r'Kruk: „([^”]+)”', p.get('kruk') or '')
        if m:
            o.append((c, 'kruk', m[1], 'start'))
        o += [(c, 'kruk', x['m'], 'przeblysk') for x in p.get('przeblyski', [])]
        for k, O in p['osoby'].items():
            o += [(c, k, n['t'], '') for n in [*O['w'].values(), *O.get('przedstaw', {}).values()]]
            if O.get('domysl'):
                o.append((c, k, O['domysl'], ''))
        for sc, s in p.get('sceny', {}).items():
            o += [(c, k, t, sc) for k, t in s.get('d', []) if k != 'tekst']
        for x in p.get('leczenie', []):
            o += [(c, k, t, 'zly') for k, t in x.get('brak', {}).get('d', []) + x.get('skutek', {}).get('d', []) if k != 'tekst']
    src = (ROOT / 'index.html').read_text(encoding='utf-8')
    o += [('zespol', 'kruk', t, 'przeblysk') for t in re.findall(r"rest\?'(Za mało wiem[^']+)':'(Wszystko już[^']+)'", src)[0]]
    # personel na sali: kwestie stałe; te składane w locie czyta przeglądarka
    for kto, t in re.findall(r"s\.mentor=[^;]*?'(Anestezjolog|Pielęgniarka): „([^”'$]+)”", src):
        o.append(('zespol', 'anest' if kto == 'Anestezjolog' else 'nurse', t, ''))
    # ANS(...) bywa wyborem między dwiema kwestiami: bierzemy każdą, a składanych w locie nie wolno dodawać
    for arg in re.findall(r"ANS\((.*?)\)[;}]", src):
        if '`' in arg or re.search(r"[+]\s*'|'\s*[+]", arg):
            raise SystemExit(f'Kwestia anestezjologa składana w locie, nie da się jej nagrać: {arg[:80]}')
        o += [('zespol', 'anest', t, '') for t in re.findall(r"'([^']+)'", arg)]
    o += [('zespol', 'anest' if k == 'Anestezjolog' else 'nurse', t, '') for k, t in re.findall(r"'(Anestezjolog|Pielęgniarka): „([^”'$+]+)”'", src)]
    o += [('zespol', 'nurse', f'Stop! Planowana strona jest {a}, a pole przygotowane po {b}.', '')
          for a, b in (('lewa', 'prawej'), ('prawa', 'lewej'))]
    o += [('zespol' if k == 'kruk' else 'oph', k, t, 'przeblysk' if k == 'kruk' else '') for k, t in re.findall(r"larMow\('(\w+)','([^']+)'\)", src)]
    slowa = re.findall(r"^\s*words:\{([^}]*)\}", src, re.M)
    if len(slowa) != len(obs['klasyczne']):
        raise SystemExit('Liczba przypadków klasycznych nie zgadza się z obsadą')
    for c, w in zip(obs['klasyczne'], slowa):
        o += [('klasyczne', c, t, '') for t in re.findall(r"'([^']+)'", w)]
    return list({(g, k, t): (g, k, t, s) for g, k, t, s in o}.values())


def mow(vid, tekst):
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128',
        data=json.dumps({'text': tekst, 'model_id': MODEL}).encode(),
        headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
    for proba in range(5):
        try:
            with urllib.request.urlopen(req, timeout=120) as o:
                return o.read()
        except urllib.error.HTTPError as e:
            if e.code not in (409, 429, 500, 502, 503) or proba == 4:
                raise RuntimeError(f'{e.code} {e.read().decode("utf-8", "replace")[:300]}') from None
            time.sleep(2 ** proba)


def wersje():
    """?v= przy plikach danych: przeglądarka po aktualizacji nie łączy nowej gry ze starym spisem nagrań"""
    import hashlib
    p = ROOT / 'index.html'
    s = p.read_bytes().decode('utf-8')
    n = re.sub(r'(<script src=")(data/\w+\.js)(?:\?v=\w*)?(">)', lambda m: m[1] + m[2] + '?v=' + hashlib.md5((ROOT / m[2]).read_bytes().replace(b'\r', b'')).hexdigest()[:8] + m[3], s)
    if n != s:
        p.write_bytes(n.encode('utf-8'))


def main():
    obs = json.loads((ROOT / 'tools/glosy_obsada.json').read_text(encoding='utf-8'))
    zad, kto, bledy = [], {}, []
    for g, k, t, sc in kwestie(obs):
        glos = obs[g].get(k) or obs['zespol'].get(k)
        if not glos:
            raise SystemExit(f'Brak głosu: {g}/{k}')
        i = gid(t)
        if kto.setdefault(i, glos[1]) != glos[1]:  # ta sama kwestia u innej osoby: skrót z dopisaną osobą
            i = gid(f'{t}|{g}/{k}')
            kto[i] = glos[1]
        # didaskalia w nawiasach są na ekranie, ale nikt ich nie mówi
        mowa = re.sub(r'\([^)]*\)\s*', '', t).strip()
        for z, na in MOWA.items():
            mowa = mowa.replace(z, na)
        if mowa:
            zad.append((i, f'{KRUK[sc]} {mowa}' if k == 'kruk' else mowa, RAW / f'{i}_{glos[1][:8]}.mp3', glos[1]))
    zad = list({z[0]: z for z in zad}.values())
    brak = [z for z in zad if not z[2].exists()]
    print(f'{len(zad)} kwestii, do nagrania {len(brak)}, {sum(len(z[1]) for z in brak)} znaków')
    if '--generuj' not in sys.argv:
        wersje()
        return
    RAW.mkdir(parents=True, exist_ok=True)
    GRA.mkdir(parents=True, exist_ok=True)

    def zrob(z):
        i, mowa, src, vid = z
        dst = GRA / f'{i}.mp3'
        try:
            if not src.exists():
                src.write_bytes(mow(vid, mowa))
            if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', 'loudnorm=I=-16:TP=-1.5',
                                '-ar', '44100', '-ac', '1', '-b:a', '64k', str(dst)], check=True)
        except Exception as e:
            bledy.append(f'{mowa[:60]} | {e}')
    with ThreadPoolExecutor(5) as ex:
        list(ex.map(zrob, zad))
    for f in GRA.glob('*.mp3'):
        if f.stem not in kto:
            f.unlink()
    spis = sorted(f.stem for f in GRA.glob('*.mp3'))
    (ROOT / 'data/glosy.js').write_text('/* spis nagrań z assets/glosy/, tworzy tools/glosy.py */\nwindow.GLOSY={'
        + ','.join(f'"{x}":1' for x in spis) + '};\n', encoding='utf-8')
    wersje()
    print(len(spis), 'nagrań w grze,', sum(f.stat().st_size for f in GRA.glob('*.mp3')) // 1024, 'KB')
    if bledy:
        raise SystemExit('\n'.join(['BŁĘDY:', *bledy]))


if __name__ == '__main__':
    main()
