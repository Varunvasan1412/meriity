// Downloads the insight article photos (Pexels, free licence) into public/insights/photos/ so the site serves its
// own copies instead of hotlinking. Runs before `npm run dev` and `npm run build` (predev / prebuild) and only
// fetches files that are missing, so after the first run it takes no time. Never fails the build: if a download
// doesn't work it prints a warning and moves on.
//
// The list comes straight from src/content/insightTopics.ts: every `"<slug>": { src: px(<id>)` entry.
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "insights", "photos");
const src = await readFile(join(root, "src", "content", "insightTopics.ts"), "utf8");
const list = [...src.matchAll(/"([a-z0-9-]+)":\s*\{\s*src:\s*px\((\d+)\)/g)].map((m) => ({ slug: m[1], id: m[2] }));

await mkdir(outDir, { recursive: true });
const exists = (p) => access(p).then(() => true, () => false);

let got = 0;
let failed = 0;
for (const { slug, id } of list) {
  const file = join(outDir, `${slug}.jpg`);
  if (await exists(file)) continue;
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    got++;
  } catch (e) {
    failed++;
    console.warn(`[photos] could not download ${slug} (Pexels ${id}): ${e.message}`);
  }
}
if (got || failed) console.log(`[photos] ${got} downloaded, ${failed} failed, ${list.length} in total (public/insights/photos/)`);
