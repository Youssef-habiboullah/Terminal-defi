// Retour à la ligne à 80 colonnes. `first` = préfixe de la 1re ligne, `indent` = lignes suivantes.
const len = s => Array.from(s).length;
function wrap(text, width = 80, indent = "", first = indent) {
  const lines = []; let cur = first, empty = true;
  for (const w of String(text).split(/\s+/).filter(Boolean)) {
    if (!empty && len(cur) + 1 + len(w) > width) { lines.push(cur); cur = indent + w; }
    else { cur += (empty ? "" : " ") + w; }
    empty = false;
  }
  lines.push(cur);
  return lines.join("\n");
}
const center = (s, w = 80) => " ".repeat(Math.max(0, Math.floor((w - len(s)) / 2))) + s;
module.exports = { wrap, center, len };
