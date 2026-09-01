// Render the native carousel decks to slides.
//
// A deck is a composition whose durationInFrames is its slide count, so
// rendering it is one `remotion still` per frame. There is no video here and
// there is no publish.mjs entry — these are not reels and they do not belong in
// the reel manifest.
//
//   node scripts/carousel-decks.mjs             -> every deck missing slides
//   node scripts/carousel-decks.mjs CX01 CX24   -> just these
//   node scripts/carousel-decks.mjs --all       -> re-render everything
//
// Output: <DEST>/carousels-native/<CODE>/01.png, 02.png, ... in swipe order.
// Kept separate from <DEST>/carousels/, which holds reels cut into slides by
// carousel.mjs. Those are 9:16 exports for the archive; these are 4:5 natives
// for the feed, and mixing the two folders is how the wrong ones get posted.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const DEST = process.env.ADHDME_OUT
  ? resolve(process.env.ADHDME_OUT)
  : join(homedir(), "Desktop", "ADHDme-video");
const OUT = join(DEST, "carousels-native");

const args = process.argv.slice(2);
const all = args.includes("--all");
const only = args.filter((a) => !a.startsWith("--"));
const TIMEOUT = Number(process.env.RENDER_TIMEOUT ?? 180000);

const root = readFileSync("src/Root.tsx", "utf8");
const ids = [...root.matchAll(/id="(CX\d\d-[\w-]+)"/g)].map((m) => m[1]);

let made = 0;
let skipped = 0;
const failed = [];

for (const id of ids) {
  const code = id.slice(0, 4);
  if (only.length && !only.includes(code)) continue;
  const dir = join(OUT, code);

  // Slide count is the deck's own export, which is the array length. Reading it
  // from the source rather than assuming keeps this honest when a deck grows.
  const file = readdirSync("src/carousels").find((f) => f.startsWith(code));
  const src = readFileSync(join("src/carousels", file), "utf8");
  const n = (src.match(/\{\s*$/gm) || []).length && (src.match(/kind:/g) || []).length;
  if (!n) {
    failed.push(`${code} (no slides found)`);
    continue;
  }
  if (!all && existsSync(dir) && readdirSync(dir).length >= n) {
    skipped += 1;
    continue;
  }
  mkdirSync(dir, { recursive: true });
  console.log(`rendering ${code} -> ${n} slide(s)`);
  try {
    for (let i = 0; i < n; i++) {
      execFileSync(
        "npx",
        ["remotion", "still", "src/index.ts", id,
         join(dir, String(i + 1).padStart(2, "0") + ".png"),
         `--frame=${i}`, `--timeout=${TIMEOUT}`, "--log=error"],
        { stdio: "inherit" },
      );
    }
    made += 1;
  } catch {
    failed.push(code);
    console.log(`FAILED ${code} — continuing. Re-run with: --all ${code}`);
  }
}

console.log(`\n${made} deck(s) rendered, ${skipped} already present -> ${OUT}`);
if (failed.length) {
  console.error(`\n${failed.length} FAILED:\n  ${failed.join(" ")}`);
  process.exit(1);
}
