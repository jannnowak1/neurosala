// Wyciąga z JS wszystkie napisy: deno run -A tools/ang_wyciag.js plik.js|index.html -> JSON [{s,e,k,t}] (pozycje w znakach, k: str|tpl|re)
import * as acorn from "npm:acorn@8.14.0";
const f = Deno.args[0], src = Deno.readTextFileSync(f), out = [];
const blocks = f.endsWith(".html") ? [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => [m.index + 8, m[1]]) : [[0, src]];
for (const [off, js] of blocks) {
  const seen = new WeakSet();
  const walk = (n, par, key) => {
    if (!n || typeof n !== "object" || seen.has(n)) return;
    seen.add(n);
    if (Array.isArray(n)) return n.forEach((x) => walk(x, par, key));
    if (n.type === "Literal" && typeof n.value === "string") out.push({ s: off + n.start, e: off + n.end, k: "str", t: n.value, c: par?.type === "Property" && key === "key" ? "klucz" : par?.type === "MemberExpression" ? "czlon" : par?.type === "BinaryExpression" && /==/.test(par.operator) ? "porown" : par?.type === "CallExpression" ? "arg:" + (par.callee.name || par.callee.property?.name || "") : "" });
    else if (n.type === "Literal" && n.regex) out.push({ s: off + n.start, e: off + n.end, k: "re", t: n.raw, c: "" });
    else if (n.type === "TemplateLiteral") { out.push({ s: off + n.start, e: off + n.end, k: "tpl", t: js.slice(n.start + 1, n.end - 1), c: "" }); n.quasis.forEach((q) => out.push({ s: off + q.start, e: off + q.end, k: "q", t: q.value.raw, c: "" })); }
    for (const k in n) if (k !== "type") walk(n[k], n.type ? n : par, k);
  };
  walk(acorn.parse(js, { ecmaVersion: "latest" }), null, "");
}
console.log(JSON.stringify(out));
