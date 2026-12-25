// wypisuje dane globalne jako JSON: deno run -A tools/ang_dane.js plik.js
globalThis.window = globalThis; const b = new Set(Object.keys(globalThis));
(0, eval)(Deno.readTextFileSync(Deno.args[0]));
const o = {}; for (const k of Object.keys(globalThis)) if (!b.has(k)) o[k] = globalThis[k];
console.log(JSON.stringify(o));
