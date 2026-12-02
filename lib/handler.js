const data = require("../data.json");
const renderText = require("./render-text");
const renderHtml = require("./render-html");
const CLI = /curl|wget|httpie|fetch|libwww|powershell|go-http|python-requests|lynx|links|w3m/i;

function pick(req, q) {
  const f = q.get("format");
  if (f === "txt" || f === "text") return "text";
  if (f === "html" || f === "json") return f;
  const accept = req.headers["accept"] || "", ua = req.headers["user-agent"] || "";
  if (/text\/html/.test(accept)) return "html";          // tout navigateur annonce text/html
  if (CLI.test(ua) || !accept || accept === "*/*") return "text";
  return "html";
}
module.exports = (req, res) => {
  const url = new URL(req.url, "http://x");
  const mode = pick(req, url.searchParams);
  const h = { "Vary": "User-Agent, Accept", "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" };
  if (mode === "json") { res.writeHead(200, { ...h, "Content-Type": "application/json; charset=utf-8" }); return res.end(JSON.stringify(data, null, 2)); }
  if (mode === "text") { res.writeHead(200, { ...h, "Content-Type": "text/plain; charset=utf-8" }); return res.end(renderText(data, { color: url.searchParams.has("color") })); }
  res.writeHead(200, { ...h, "Content-Type": "text/html; charset=utf-8" }); res.end(renderHtml(data));
};
