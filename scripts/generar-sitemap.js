// Regenera sitemap.xml a partir de assets/js/config.js (incluye todas las fotos).
// Uso, desde la carpeta del proyecto:  node scripts/generar-sitemap.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const DOMAIN = "https://isaiascv.com";
global.window = {};
require(path.join(root, "assets/js/config.js"));
const S = window.SITE;
const x = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const today = new Date().toISOString().slice(0, 10);
const img = (i) => `    <image:image><image:loc>${DOMAIN}/${x(i.src)}</image:loc></image:image>`;
const entry = (p, pr, imgs = []) =>
  `  <url>\n    <loc>${DOMAIN}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${pr}</priority>\n` +
  imgs.map(img).join("\n") + (imgs.length ? "\n" : "") + "  </url>";
const out = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  entry("/", "1.0", [...S.hero, ...S.selected]),
  entry("/pages/portfolio.html", "0.9", S.categories.map((c) => c.cover).filter(Boolean)),
  ...S.categories.map((c) => entry("/" + c.page, "0.9", c.images)),
  entry("/pages/about.html", "0.7", [S.about.image, S.about.detailImage]),
  entry("/pages/contact.html", "0.8"),
  "</urlset>", "",
].join("\n");
fs.writeFileSync(path.join(root, "sitemap.xml"), out);
console.log("sitemap.xml actualizado:", (out.match(/<image:image>/g) || []).length, "fotos");
