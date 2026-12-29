"""Nagrania postaci z ElevenLabs: wszystkie kwestie, które gra podaje do VOICE.say.
Obsada: tools/glosy_obsada.json. Klucz ze zmiennej ELEVENLABS_API_KEY albo z pliku .env (poza repo, tworzy go `elevenlabs onboard`). Wymaga ffmpeg i deno.
  python tools/glosy.py            ile kwestii brakuje i ile to znaków, nic nie wysyła
  python tools/glosy.py --generuj  nagrywa brakujące, składa assets/glosy/ i data/glosy.js
  --en                             to samo dla angielskiej gry (najpierw tools/angielski.py): obsada glosy_obsada_en.json, wynik en/glosy/ i en/data/glosy.js
  --tylko=kruk,co                  tylko wybrane postacie lub przypadki (gdy kończą się znaki)
Oryginały zostają w art/raw/glosy/ (poza repo). Zmieniony tekst albo głos nagrywa się od nowa,
a nagrania, których gra już nie używa, znikają z assets/glosy/."""
import json, os, pathlib, re, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
ANG = '--en' in sys.argv
RAW, GRA = (ROOT / 'art/raw/glosy_en', ROOT / 'en/glosy') if ANG else (ROOT / 'art/raw/glosy', ROOT / 'assets/glosy')
DANE, STRONA = ROOT / ('en/data' if ANG else 'data'), ROOT / ('en/index.html' if ANG else 'index.html')
OBSADA = ROOT / ('tools/glosy_obsada_en.json' if ANG else 'tools/glosy_obsada.json')
AN, PI = ('Anesthesiologist', 'Nurse') if ANG else ('Anestezjolog', 'Pielęgniarka')
CU = '“' if ANG else '„'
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
if ANG:
    MOWA = {'EtCO₂': 'end-tidal C O two', 'mmHg': 'millimeters of mercury', ' h ': ' hours '}
# gra aktorska: tekst z gry -> ten sam tekst ze znacznikami v3 (tworzy tools/dialogi.py)
GRA_AKT = {re.sub(r'[„“”]', '"', k): v for k, v in json.loads((ROOT / 'lang/gra.json').read_text(encoding='utf-8'))['en' if ANG else 'pl'].items()}
if ANG:  # w angielskiej grze imiona są podmienione na gotowym tekście
    for w in (ROOT / 'lang/en_imiona.txt').read_text(encoding='utf-8').splitlines():
        a, _, b = w.partition('=')
        if a and b and not a.startswith('#'):
            GRA_AKT = {re.sub(rf'\b{re.escape(a)}\b', b, k): re.sub(rf'\b{re.escape(a)}\b', b, v) for k, v in GRA_AKT.items()}
# wykłady: skróty i zapisy, które głos czyta źle (tylko do mowy)
SKROTY = [(r'cm³', 'cubic centimeters'), (r'ABC/2', 'A B C over two'), (r'L(\d)/L(\d)', r'L \1, L \2'), (r'L5/S1', 'L 5, S 1'), (r'L1–L2', 'L 1, L 2'), (r'(\d)–(\d)', r'\1 to \2'), (r'anti-NMDA', 'anti N M D A'), (r'LGI1', 'L G I one'),
          (r'\bPRES\b', 'press'), (r'NMOSD', 'N M O S D')] if ANG else [
          (r'cm³', 'centymetrów sześciennych'), (r'ABC/2', 'a be ce przez dwa'), (r'L4/L5', 'el cztery, el pięć'), (r'L5/S1', 'el pięć, es jeden'), (r'L1–L2', 'el jeden, el dwa'), (r'L4 i L5', 'el cztery i el pięć'), (r'(\d)–(\d)', r'\1 do \2'),
          (r'\bTK\b', 'te-ka'), (r'\bGCS\b', 'gie-ce-es'), (r'\bABCDE\b', 'a-be-ce-de-e'), (r'\bCPP\b', 'ce-pe-pe'), (r'\bCRASH\b', 'krasz'), (r'\bINR\b', 'i-en-er'), (r'\bEEG\b', 'e-e-gie'), (r'\bMR\b', 'em-er'), (r'\bNMOSD\b', 'en-em-o-es-de'),
          (r'\bNMDA\b', 'en-em-de-a'), (r'\bLGI1\b', 'el-gie-i jeden'), (r'\bPSP\b', 'pe-es-pe'), (r'\bSLA\b', 'es-el-a'), (r'\bCIDP\b', 'ce-i-de-pe'), (r'\bXa\b', 'dziesięć a')]


def wymow(t):
    for a, b in SKROTY:
        t = re.sub(a, b, t)
    return t


NAPIS = r"'((?:[^'\\\n]|\\.)*)'"  # napis w kodzie JS w pojedynczych cudzysłowach


def czysty(t):
    return re.sub(r'\\(.)', r'\1', t)


def gid(t):
    """Ten sam skrót co gid() w index.html (FNV-1a po jednostkach UTF-16)."""
    h, b = 0x811c9dc5, t.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h = ((h ^ int.from_bytes(b[i:i + 2], 'little')) * 0x01000193) & 0xffffffff
    return f'{h:08x}'


def przypadki():
    js = ("globalThis.window=globalThis;(0,eval)(Deno.readTextFileSync('%s/przypadki_d.js'));"
          "console.log(JSON.stringify(PRZYPADKI_D))") % DANE.relative_to(ROOT).as_posix()
    r = subprocess.run(['deno', 'run', '--allow-read', '-'], input=js.encode(), capture_output=True, cwd=ROOT, check=True)
    return json.loads(r.stdout)


def kwestie(obs):
    """[(gdzie, kto, tekst dokładnie jak w grze, scena)]"""
    o = []
    for c, p in przypadki().items():
        m = re.search(rf'Kruk: {CU}([^”]+)”', p.get('kruk') or '')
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
    src = STRONA.read_text(encoding='utf-8')
    o += [('zespol', 'kruk', czysty(t), 'przeblysk') for t in re.findall(rf"rest\?{NAPIS}:{NAPIS}", src)[-1]]
    # personel na sali: kwestie stałe w całości w jednym napisie
    for t in re.findall(NAPIS, src):
        m = re.fullmatch(rf'({AN}|{PI}): {CU}([^”$]+)”.*', czysty(t))
        if m:
            o.append(('zespol', 'anest' if m[1] == AN else 'nurse', m[2], ''))
    # ANS(...) bywa wyborem między dwiema kwestiami: bierzemy każdą, a składanych w locie nie wolno dodawać
    for arg in re.findall(r"ANS\(((?:'(?:[^'\\\n]|\\.)*'|[^')])*?)\)[;}]", src):
        if '`' in arg or re.search(r"[+]\s*'|'\s*[+]", re.sub(NAPIS, "''", arg)):
            raise SystemExit(f'Kwestia anestezjologa składana w locie, nie da się jej nagrać: {arg[:80]}')
        o += [('zespol', 'anest', czysty(t), '') for t in re.findall(NAPIS, arg)]
    if ANG:
        o += [('zespol', 'nurse', f'Stop! The planned side is {a}, but the field is prepared on the {b}.', '') for a, b in (('left', 'right'), ('right', 'left'))]
    else:
        o += [('zespol', 'nurse', f'Stop! Planowana strona jest {a}, a pole przygotowane po {b}.', '')
              for a, b in (('lewa', 'prawej'), ('prawa', 'lewej'))]
    o += [('zespol' if k == 'kruk' else 'oph', k, czysty(t), 'przeblysk' if k == 'kruk' else '') for k, t in re.findall(rf"larMow\('(\w+)',{NAPIS}\)", src)]
    slowa = re.findall(r"^\s*words:\{([^}]*)\}", src, re.M)
    if len(slowa) != len(obs['klasyczne']):
        raise SystemExit('Liczba przypadków klasycznych nie zgadza się z obsadą')
    for c, w in zip(obs['klasyczne'], slowa):
        o += [('klasyczne', c, czysty(t), '') for t in re.findall(NAPIS, w) if t]
    # wykłady: teksty składa ta sama funkcja co w grze
    r = subprocess.run(['deno', 'run', '--allow-read', 'tools/wyklady.js', STRONA.relative_to(ROOT).as_posix(), DANE.relative_to(ROOT).as_posix()], capture_output=True, cwd=ROOT)
    if r.returncode:
        raise SystemExit('wyklady.js: ' + r.stderr.decode('utf-8', 'replace'))
    o += [('wyklady', k, t, '') for k, t in json.loads(r.stdout) if t]
    return list({(g, k, t): (g, k, t, s) for g, k, t, s in o}.values())


KOSZT = []


def mow(vid, tekst, gra=False):
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128',
        data=json.dumps({'text': tekst, 'model_id': MODEL, **({'voice_settings': {'stability': 0.0}} if gra else {})}).encode(),
        headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
    for proba in range(5):
        try:
            with urllib.request.urlopen(req, timeout=120) as o:
                KOSZT.append(int(o.headers.get('character-cost') or 0))
                return o.read()
        except urllib.error.HTTPError as e:
            if e.code not in (409, 429, 500, 502, 503) or proba == 4:
                raise RuntimeError(f'{e.code} {e.read().decode("utf-8", "replace")[:300]}') from None
            time.sleep(2 ** proba)


def wersje():
    """?v= przy plikach danych: przeglądarka po aktualizacji nie łączy nowej gry ze starym spisem nagrań"""
    import hashlib
    if ANG:  # en/index.html składa angielski.py
        subprocess.run([sys.executable, '-X', 'utf8', str(ROOT / 'tools/angielski.py')], check=True)
        return
    p = ROOT / 'index.html'
    s = p.read_bytes().decode('utf-8')
    n = re.sub(r'(<script src=")(data/\w+\.js)(?:\?v=\w*)?(">)', lambda m: m[1] + m[2] + '?v=' + hashlib.md5((ROOT / m[2]).read_bytes().replace(b'\r', b'')).hexdigest()[:8] + m[3], s)
    if n != s:
        p.write_bytes(n.encode('utf-8'))


def main():
    obs = json.loads(OBSADA.read_text(encoding='utf-8'))
    zad, kto, bledy, rola = [], {}, [], {}
    for g, k, t, sc in kwestie(obs):
        glos = obs[g].get(k) or obs['zespol'].get(k)
        if not glos:
            raise SystemExit(f'Brak głosu: {g}/{k}')
        i = gid(t)
        if kto.setdefault(i, glos[1]) != glos[1]:  # ta sama kwestia u innej osoby: skrót z dopisaną osobą
            i = gid(f'{t}|{g}/{k}')
            kto[i] = glos[1]
        # didaskalia w nawiasach są na ekranie, ale nikt ich nie mówi
        akt = GRA_AKT.get(re.sub(r'[„“”]', '"', t))
        mowa = re.sub(r'\([^)]*\)\s*', '', akt or t).strip()
        if g == 'wyklady':
            mowa = '[explaining, engaged] ' + wymow(mowa)
        for z, na in MOWA.items():
            mowa = mowa.replace(z, na)
        rola.setdefault(i, set()).update((g, k))
        if mowa:
            zad.append((i, f'{KRUK[sc]} {mowa}' if k == 'kruk' and not akt else mowa, RAW / (f'{i}_{glos[1][:8]}_{gid(mowa)}.mp3' if akt else f'{i}_{glos[1][:8]}.mp3'), glos[1], bool(akt)))
    zad = list({z[0]: z for z in zad}.values())
    brak = [z for z in zad if not z[2].exists()]
    print(f'{len(zad)} kwestii, do nagrania {len(brak)}, {sum(len(z[1]) for z in brak)} znaków')
    if tylko := next((a[8:].split(',') for a in sys.argv if a.startswith('--tylko=')), None):
        brak = [z for z in brak if set(tylko) & rola[z[0]]]
        zad = [z for z in zad if z[2].exists() or z in brak]
        print(f'wybrane: {len(brak)}, {sum(len(z[1]) for z in brak)} znaków')
    if '--generuj' not in sys.argv:
        wersje()
        return
    RAW.mkdir(parents=True, exist_ok=True)
    GRA.mkdir(parents=True, exist_ok=True)

    def zrob(z):
        i, mowa, src, vid, akt = z
        dst = GRA / f'{i}.mp3'
        try:
            if not src.exists():
                src.write_bytes(mow(vid, mowa, akt))
            if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', 'loudnorm=I=-16:TP=-1.5',
                                '-ar', '44100', '-ac', '1', '-b:a', '64k', str(dst)], check=True)
        except Exception as e:
            bledy.append(f'{mowa[:60]} | {e}')
    with ThreadPoolExecutor(next((int(a[8:]) for a in sys.argv if a.startswith('--watki=')), 5)) as ex:
        list(ex.map(zrob, zad))
    print('koszt w kredytach:', sum(KOSZT))
    for f in GRA.glob('*.mp3'):
        if f.stem not in kto:
            f.unlink()
    spis = sorted(f.stem for f in GRA.glob('*.mp3'))
    (DANE / 'glosy.js').write_text('/* spis nagrań, tworzy tools/glosy.py */\nwindow.GLOSY={'
        + ','.join(f'"{x}":1' for x in spis) + '};\n', encoding='utf-8')
    wersje()
    print(len(spis), 'nagrań w grze,', sum(f.stat().st_size for f in GRA.glob('*.mp3')) // 1024, 'KB')
    if bledy:
        raise SystemExit('\n'.join(['BŁĘDY:', *bledy]))


if __name__ == '__main__':
    main()
