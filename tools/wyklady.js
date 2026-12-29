/* Teksty wykładów do nagrania: [[wykładowca, tekst]] jako JSON. Wywołuje to tools/glosy.py.
   deno run --allow-read tools/wyklady.js <index.html> <katalog data>
   Spis wykładów i funkcja wykT pochodzą prosto z gry, więc nie ma drugiej kopii do pilnowania. */
globalThis.window = globalThis;
const [strona, dane] = Deno.args;
for (const f of ['wiedza', 'operacje']) (0, eval)(Deno.readTextFileSync(`${dane}/${f}.js`));
const L = Deno.readTextFileSync(strona).split(/\r?\n/);
const linia = p => { const x = L.filter(l => l.startsWith(p)); if (x.length !== 1) throw Error(`linia „${p}”: ${x.length}`); return x[0]; };
const i = L.findIndex(l => l.startsWith('const LEC=['));
let blok = '';
for (let k = i + 1; k < L.length; k++) if (/\]\s*;\s*$/.test(L[k])) { const b = L.slice(i, k + 1).join('\n'); try { new Function(b); blok = b; break; } catch { /* jeszcze nie koniec tablicy */ } }
if (!blok) throw Error('nie widzę końca tablicy LEC');
const kod = [blok, linia('(window.WYKLADY_GRUP||[]).forEach('), linia('const OPS={'), linia('Object.entries(OPS).forEach(([k,[,who]])=>LEC.push('), linia('const wykT='),
  "return LEC.flatMap(l=>Array.from({length:l.sl.length},(_,j)=>[l.who||'prof',wykT(l,j)]))"].join('\n');
console.log(JSON.stringify(new Function(kod)()));
