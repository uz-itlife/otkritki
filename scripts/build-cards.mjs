/* Builds public/cards/ from cards/<set>/*.jpg|png|webp plus cards/cards.json.
 *
 * cards.json lists names and whether a picture already carries its own greeting
 * ("text": true, then the editor clears the title when it is picked). Files that
 * are not listed are added automatically with their filename as the name.
 * Usage: npm run cards
 */
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "cards");
const OUT = path.join(ROOT, "public", "cards");
/* Set id -> source folders to look in (the 2027 set may live in "y2027/" or "2027/"). */
const SETS = { soviet: ["soviet"], modern: ["modern"], y2027: ["y2027", "2027"] };
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MAX = 1600;
const THUMB = 400;

const jpeg = (img, size) =>
  img.clone()
    .resize({ width: size, height: size, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 86, progressive: true, mozjpeg: true });

async function listFiles(dirs) {
  const out = new Map();
  for (const d of dirs) {
    const dir = path.join(SRC, d);
    if (!existsSync(dir)) continue;
    for (const name of (await readdir(dir)).sort((a, b) => a.localeCompare(b, "ru", { numeric: true }))) {
      if (EXT.has(path.extname(name).toLowerCase()) && !out.has(name)) out.set(name, path.join(dir, name));
    }
  }
  return out;
}

async function main() {
  const manifestPath = path.join(SRC, "cards.json");
  const listed = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : {};
  await rm(OUT, { recursive: true, force: true });
  const result = {};
  for (const [set, dirs] of Object.entries(SETS)) {
    const files = await listFiles(dirs);
    const meta = Array.isArray(listed[set]) ? listed[set] : [];
    const order = [...meta.map((e) => e.file), ...[...files.keys()].filter((n) => !meta.some((e) => e.file === n))];
    const items = [];
    const usedStems = new Set();
    for (const file of order) {
      const src = files.get(file);
      if (!src) { console.warn(`  нет файла: cards/${set}/${file} (указан в cards.json)`); continue; }
      const stem = path.parse(file).name;
      if (usedStems.has(stem)) { console.warn(`  пропуск ${file}: имя ${stem} уже занято`); continue; }
      usedStems.add(stem);
      const m = meta.find((e) => e.file === file) ?? {};
      const img = sharp(src).rotate().flatten({ background: "#ffffff" });
      await mkdir(path.join(OUT, set), { recursive: true });
      const full = await jpeg(img, MAX).toFile(path.join(OUT, set, `${stem}.jpg`));
      await jpeg(img, THUMB).toFile(path.join(OUT, set, `${stem}.thumb.jpg`));
      items.push({
        id: `${set}/${stem}`,
        name: typeof m.name === "string" && m.name ? m.name : stem,
        text: Boolean(m.text),
        w: full.width,
        h: full.height,
        src: `/cards/${set}/${encodeURIComponent(stem)}.jpg`,
        thumb: `/cards/${set}/${encodeURIComponent(stem)}.thumb.jpg`,
      });
    }
    result[set] = items;
  }
  await mkdir(OUT, { recursive: true });
  await writeFile(path.join(OUT, "cards.json"), JSON.stringify(result, null, 1) + "\n", "utf8");
  console.log(Object.fromEntries(Object.entries(result).map(([k, v]) => [k, v.length])));
}

main().catch((e) => { console.error(e); process.exit(1); });
