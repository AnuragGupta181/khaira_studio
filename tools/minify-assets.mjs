// Writes minified copies of the vendored design kit (public/assets) into
// public/assets-min. The sources stay untouched. next.config.mjs rewrites
// /assets/*.css and /assets/*.js to the copies when the folder exists.
import { readdir, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { transform as minifyJs } from "esbuild";
import { transform as minifyCss } from "lightningcss";

const SRC = "public/assets";
const OUT = "public/assets-min";

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

await rm(OUT, { recursive: true, force: true });
let before = 0;
let after = 0;

for await (const file of walk(SRC)) {
  const ext = path.extname(file);
  if (ext !== ".css" && ext !== ".js") continue;
  if (path.basename(file).startsWith("demo")) continue;
  const code = await readFile(file);
  let out;
  if (ext === ".css") {
    out = minifyCss({ filename: file, code, minify: true }).code;
  } else {
    out = Buffer.from((await minifyJs(code.toString(), { minify: true, format: "esm", target: "es2020" })).code);
  }
  const dest = path.join(OUT, path.relative(SRC, file));
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, out);
  before += code.length;
  after += out.length;
}

console.log(`minify-assets: ${(before / 1024).toFixed(0)} KiB -> ${(after / 1024).toFixed(0)} KiB`);
