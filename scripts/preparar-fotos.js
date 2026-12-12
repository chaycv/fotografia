// Prepara las fotos para la web. Ejecútalo cada vez que agregues, cambies o quites fotos:
//   node scripts/preparar-fotos.js
//
// 1. Crea miniaturas (600 y 1100 px de ancho) en assets/images/<carpeta>/thumbs/.
//    Las galerías cargan la miniatura y el visor abre la foto completa: la página carga mucho más rápido.
// 2. Escribe assets/js/fotos.js con las medidas de cada foto, para que la página reserve su espacio
//    y solo descargue las fotos que están cerca de la pantalla mientras bajas.
// 3. Regenera sitemap.xml.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
const IMAGES = path.join(root, "assets/images");
const WIDTHS = [600, 1100];
const QUALITY = "72";

const sips = (args) => execFileSync("sips", args, { encoding: "utf8" });
const size = (file) => {
  const out = sips(["-g", "pixelWidth", "-g", "pixelHeight", file]);
  return [+out.match(/pixelWidth: (\d+)/)[1], +out.match(/pixelHeight: (\d+)/)[1]];
};

const meta = {};
let made = 0, removed = 0;
for (const dir of fs.readdirSync(IMAGES, { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name === "og") continue;
  const folder = path.join(IMAGES, dir.name), thumbs = path.join(folder, "thumbs");
  const photos = fs.readdirSync(folder).filter((f) => /\.jpe?g$/i.test(f) && !f.startsWith("_"));
  if (!photos.length) continue;
  fs.mkdirSync(thumbs, { recursive: true });
  const keep = new Set();
  for (const f of photos) {
    const src = path.join(folder, f), [w, h] = size(src), base = f.replace(/\.jpe?g$/i, "");
    meta[`assets/images/${dir.name}/${f}`] = [w, h];
    for (const tw of WIDTHS) {
      if (tw >= w) continue; // la foto ya es más chica: se usa la original
      const name = `${base}-${tw}.jpg`, out = path.join(thumbs, name);
      keep.add(name);
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;
      sips(["--resampleWidth", String(tw), "-s", "format", "jpeg", "-s", "formatOptions", QUALITY, src, "--out", out]);
      made++;
    }
  }
  // Quitar miniaturas de fotos que ya no existen
  for (const t of fs.readdirSync(thumbs)) {
    if (!keep.has(t)) { fs.unlinkSync(path.join(thumbs, t)); removed++; }
  }
}

const sorted = Object.keys(meta).sort().reduce((o, k) => ((o[k] = meta[k]), o), {});
fs.writeFileSync(
  path.join(root, "assets/js/fotos.js"),
  "// Generado por scripts/preparar-fotos.js — no lo edites a mano.\n" +
  "// Medidas [ancho, alto] de cada foto y anchos de sus miniaturas.\n" +
  "window.FOTOS = " + JSON.stringify({ widths: WIDTHS, sizes: sorted }, null, 0).replace(/\],"/g, '],\n"') + ";\n"
);
console.log(`Miniaturas: ${made} creadas, ${removed} quitadas. Medidas de ${Object.keys(meta).length} fotos en assets/js/fotos.js`);

require("./generar-sitemap.js");
