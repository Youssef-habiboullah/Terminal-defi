const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
module.exports = function renderHtml(d) {
  const stats = d.stats.map(s => `<li><span>${esc(s.label)}</span><meter min="0" max="${s.max}" value="${s.value}"></meter><b>${s.value}${esc(s.unit)}</b></li>`).join("");
  const secs = d.sections.map(s => `<section><h2>${esc(s.heading)}</h2><p>${esc(s.text)}</p>${s.bullets.length ? "<ul>" + s.bullets.map(b => `<li>${esc(b)}</li>`).join("") + "</ul>" : ""}</section>`).join("");
  const items = d.items.map(i => `<li class="${esc(i.status)}"><i></i><div><b>${esc(i.name)}</b><small>${esc(i.note)}</small></div></li>`).join("");
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.title)}</title><meta name="description" content="${esc(d.tagline)}">
<style>
:root{--bg:#f6f8f7;--ink:#10253a;--mut:#4d6173;--card:#fff;--ok:#1f8a5b;--bad:#c4402f;--sun:#f0b429;color-scheme:light dark}
@media(prefers-color-scheme:dark){:root{--bg:#0d1a27;--ink:#e8eef3;--mut:#9fb2c2;--card:#14283a}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:1.05rem/1.6 Georgia,"Iowan Old Style",serif}
main{max-width:46rem;margin:auto;padding:3rem 1.25rem}
h1{font:800 clamp(2.6rem,10vw,5rem)/1 "Trebuchet MS",system-ui,sans-serif;letter-spacing:-.03em;margin:0 0 .5rem;border-bottom:.35rem solid var(--sun);display:inline-block}
.tag{font-size:1.4rem;margin:.5rem 0 1.5rem}.intro{color:var(--mut)}
h2{font:700 1.3rem system-ui,sans-serif;margin:2.5rem 0 .5rem}
.stats{list-style:none;padding:0}.stats li{display:grid;grid-template-columns:1fr 2fr auto;gap:.8rem;align-items:center;padding:.4rem 0}
meter{width:100%;height:1.1rem}b{font-family:system-ui}
.items{list-style:none;padding:0;display:grid;gap:.6rem}.items li{display:flex;gap:.8rem;align-items:center;background:var(--card);padding:.8rem 1rem;border-radius:.5rem;border-left:.3rem solid var(--ok)}
.items li.panne{border-color:var(--bad)}.items small{display:block;color:var(--mut)}
.items i{width:.8rem;height:.8rem;border-radius:50%;background:var(--ok)}.items .panne i{background:var(--bad)}
pre{background:#0b1620;color:#9be3b8;padding:1rem;border-radius:.5rem;overflow-x:auto;font-size:.9rem}
footer{margin-top:3rem;color:var(--mut);font-size:.9rem}
@media(max-width:34rem){.stats li{grid-template-columns:1fr auto}.stats meter{grid-column:1/-1;order:3}}
</style></head><body><main>
<h1>${esc(d.title)}</h1><p class="tag">${esc(d.tagline)}</p><p class="intro">${esc(d.intro)}</p>
<ul class="stats">${stats}</ul>${secs}
<h2>Points suivis</h2><ul class="items">${items}</ul>
<h2>Essayez dans un terminal</h2><pre>curl -sL --max-time 10 https://votre-site</pre>
<footer>${esc(d.footer)}</footer></main></body></html>`;
};
