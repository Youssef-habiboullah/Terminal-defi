const { wrap, center, len } = require("./wrap");
const W = 80;
const bar = (v, max, n) => { const f = Math.round((v / max) * n); return "█".repeat(f) + "░".repeat(n - f); };
module.exports = function renderText(d, { color = false } = {}) {
  const c = (code, s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
  const rule = "─".repeat(W), out = [];
  const T = d.title.toUpperCase();
  const boxed = (s, fmt = x => x) => "║" + " ".repeat(Math.floor((W - 2 - len(s)) / 2)) + fmt(s) + " ".repeat(Math.ceil((W - 2 - len(s)) / 2)) + "║";
  out.push("╔" + "═".repeat(W - 2) + "╗", boxed(T, s => c("1;33", s)), boxed(d.tagline), "╚" + "═".repeat(W - 2) + "╝", "");
  out.push(wrap(d.intro, W, "  "), "", c("1", "CHIFFRES CLÉS"), rule);
  const lw = Math.max(...d.stats.map(s => len(s.label)));
  for (const s of d.stats) {
    const val = `${s.value}${s.unit}`;
    out.push(`  ${s.label.padEnd(lw)}  ${bar(s.value, s.max, W - lw - 6 - 6)} ${val}`);
  }
  out.push("");
  for (const s of d.sections) {
    out.push(c("1", s.heading.toUpperCase()), rule, wrap(s.text, W, "  "));
    for (const b of s.bullets) out.push(wrap(b, W, "    ", "  • "));
    out.push("");
  }
  out.push(c("1", "POINTS SUIVIS"), rule);
  for (const i of d.items) {
    const tag = i.status === "ok" ? c("32", "[ OK  ]") : c("31", "[PANNE]");
    out.push(`  ${tag} ${i.name}`, `          ${i.note}`);
  }
  out.push("", rule, "  ?format=json : données brutes   ?color=1 : couleurs   ?format=html : page web", rule, center(d.footer, W));
  return out.join("\n") + "\n";
};
