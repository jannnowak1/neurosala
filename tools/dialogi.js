// spis kwestii przypadku z identyfikatorami: deno run --allow-read tools/dialogi.js data/przypadki_d.js [przypadek...] [--krotko]
globalThis.window = globalThis; (0, eval)(Deno.readTextFileSync(Deno.args[0]));
const kr = Deno.args.includes('--krotko'), ch = Deno.args.slice(1).filter(a => !a.startsWith('--')), W = {};
for (const [c, p] of Object.entries(PRZYPADKI_D)) {
  if (ch.length && !ch.includes(c)) continue;
  const o = W[c] = [], m = /Kruk: [„“]([^”]+)”/.exec(p.kruk || '');
  const dod = (i, t, q) => t && o.push([i, t, q || '']);
  if (kr) o.push(['#', `${p.tytul} | ${p.pacjent.n}, ${p.pacjent.wiek} | ${p.dz} | ${p.intro} | ${p.kruk}`, '']);
  if (m) dod('K', m[1]);
  for (const [k, O] of Object.entries(p.osoby)) {
    if (kr) o.push(['@', `${k}: ${O.n} (${O.rola})`, '']);
    for (const [n, w] of Object.entries(O.w)) dod(`${k}.${n}`, w.t, Object.values(O.w).flatMap(x => x.op || []).find(x => x.do === n)?.t);
    for (const [n, w] of Object.entries(O.przedstaw || {})) dod(`${k}!${n}`, w.t);
    dod(`${k}~`, O.domysl);
  }
  (p.przeblyski || []).forEach((x, i) => dod('PB' + i, x.m));
  for (const [k, s] of Object.entries(p.sceny || {})) (s.d || []).forEach((d, i) => dod(`${k}.${i}.${d[0]}`, d[1]));
  (p.leczenie || []).forEach((l, n) => { for (const k of ['brak', 'skutek']) ((l[k] || {}).d || []).forEach((d, i) => dod(`${k[0]}${n}.${i}.${d[0]}`, d[1])) });
}
console.log(kr ? Object.entries(W).map(([c, o]) => `\n##### ${c}\n` + o.map(([i, t, q]) => `${i} | ${t}${q && !/^(Wróćmy|Rozumiem|Dziękuję|Jasne|Dobrze)/.test(q) ? ' ‹' + q + '›' : ''}`).join('\n')).join('\n') : JSON.stringify(W));
