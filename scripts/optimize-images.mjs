// Готовит уменьшенные копии тяжёлых картинок: npm run images
// Оригиналы в public/img не меняются — они открываются в просмотрщике и на больших экранах.
// Копии лежат в public/img/opt, список — в src/content/image-variants.json (его читает components/img.tsx).
// Запускать после добавления или замены картинок.
import { mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/img");
const OUT = path.join(ROOT, "opt");
const WIDTHS = [640, 1000];
/** Меньше этого размера уменьшать нет смысла, байты. */
const MIN_BYTES = 20_000;

const files = (await readdir(ROOT, { recursive: true }))
  .filter((file) => /\.(webp|png|jpe?g)$/.test(file) && !file.startsWith("opt" + path.sep))
  // -full — версии для просмотрщика; кейс под NDA не трогаем.
  .filter((file) => !/-full\./.test(file) && !file.startsWith("ipoteka" + path.sep))
  .sort();

const variants = {};
const expected = new Set();
let before = 0;
let after = 0;

const work = files.map((file) => async () => {
  const source = path.join(ROOT, file);
  const { size, mtimeMs } = await stat(source);
  const { width } = await sharp(source).metadata();
  if (size < MIN_BYTES || width <= 1000) return;
  const base = file.replace(/\.\w+$/, "");
  await mkdir(path.dirname(path.join(OUT, base)), { recursive: true });
  for (const w of WIDTHS) {
    const target = path.join(OUT, `${base}-${w}.webp`);
    expected.add(target);
    // Копия новее оригинала — переделывать не нужно.
    const ready = await stat(target).catch(() => null);
    if (ready && ready.mtimeMs >= mtimeMs) {
      if (w === WIDTHS[0]) after += ready.size;
      continue;
    }
    const info = await sharp(source)
      .resize({ width: w, kernel: "lanczos3" })
      .webp({ quality: 92, alphaQuality: 100, smartSubsample: true, effort: 5 })
      .toFile(target);
    if (w === WIDTHS[0]) after += info.size;
  }
  before += size;
  variants[`/img/${file.split(path.sep).join("/")}`] = width;
});
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = work.shift(); job; job = work.shift()) await job();
  }),
);

// Копии картинок, которых больше нет.
for (const file of await readdir(OUT, { recursive: true })) {
  const target = path.join(OUT, file);
  if (file.endsWith(".webp") && !expected.has(target)) await rm(target);
}

const sorted = Object.fromEntries(Object.entries(variants).sort(([a], [b]) => a.localeCompare(b)));
await writeFile("src/content/image-variants.json", JSON.stringify(sorted, null, 2) + "\n");
console.log(`Картинок: ${Object.keys(sorted).length}; было ${Math.round(before / 1024)} КБ, копии 640 px — ${Math.round(after / 1024)} КБ`);
