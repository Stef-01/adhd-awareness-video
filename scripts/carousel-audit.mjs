// The carousel profile of the layout audit. Rule C10.
//
// WHY IT IS A SEPARATE SCRIPT
// layout-audit.mjs is shaped for reels: 1080x1920, the Copy.tsx stack, the reel
// size scale. A carousel is 1080x1350, has no Copy stack, and rule C10 raises
// the minimum body size because a deck is read at about a third of final size
// in a feed before anybody taps it. Running one profile over both would mean
// loosening it for reels or tightening it for nothing.
//
// WHAT IT CHECKS
//   1. panel lines that overrun the ✗/✓ box. The first pattern slide ever
//      rendered had "A wind-down task interesting enough to swap in." touching
//      the right edge of the green panel, and nothing said so.
//   2. list items that overrun the slide.
//   3. slides whose content runs past the bottom of a 1350-tall canvas — the
//      failure a 4:5 deck has that a 9:16 reel does not, because there is 570px
//      less room and the same amount to say.
//
// The wrap model is the chassis's own, deliberately: if the two disagree the
// audit is measuring a layout that does not exist.
//
//   node scripts/carousel-audit.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIR = "src/carousels";
if (!existsSync(DIR)) {
  console.log("carousel audit: no carousels yet");
  process.exit(0);
}

// Geometry, from shared/CarouselDeck.tsx. Keep in step with it.
const H = 1350;
const GUTTER = 84;
const WIDTH = 1080 - GUTTER * 2; // 912
const PANEL_W = WIDTH - 68; // 34px padding each side
const LIST_W = WIDTH - 42;
const BODY_TOP = 210;
const FOOT = 120; // brand mark plus breathing room
const SIZE = { hook: 92, hookSub: 44, title: 62, body: 40, panel: 38 };

/**
 * The chassis's wrap, mirrored exactly. Measured advance widths, not character
 * counts — see the note in shared/CarouselDeck.tsx for why the count-based
 * version put a body line off the edge of the canvas while reporting clean.
 */
const NARROW = new Set("iljtfrI().,;:'\"!|[]{}");
const WIDE = new Set("mwMW@%");
const CAPS = new Set("ABCDEFGHJKLNOPQRSTUVXYZ0123456789");

const advance = (ch, weight) => {
  const w = weight >= 500 ? 1.045 : 1.0;
  if (ch === " ") return 0.26 * w;
  if (NARROW.has(ch)) return 0.31 * w;
  if (WIDE.has(ch)) return 0.86 * w;
  if (CAPS.has(ch)) return 0.62 * w;
  return 0.545 * w;
};

const textWidth = (str, size, weight) =>
  [...str].reduce((acc, ch) => acc + advance(ch, weight) * size, 0);

const lines = (text, size, weight, width) => {
  const out = [];
  let line = "";
  for (const w of text.split(" ")) {
    const cand = line ? line + " " + w : w;
    if (line && textWidth(cand, size, weight) > width) {
      out.push(line);
      line = w;
    } else line = cand;
  }
  if (line) out.push(line);
  return out;
};

/**
 * A single panel line does not wrap in the chassis — it overflows.
 *
 * The source is measured, so an escaped quote arrives here as two characters
 * and is rendered as one. Unescape first, or a line with two quotes in it is
 * reported ~13px longer than it draws.
 */
const unescape = (t) => t.replace(/\\(["\\])/g, "$1");
const runsOver = (text, size, weight, width) =>
  Math.round(textWidth(unescape(text), size, weight)) - width;

/**
 * The running head runs into the page number.
 *
 * Found by rendering CX23 and looking at it: "TEN CLAIMS ABOUT ADHD, AND WHAT
 * THE EVIDENCE SAYS" collided with "03 / 11" in the top-right corner. The head
 * is set in caps at 24px with 3px of tracking, and caps in Inter Bold run about
 * 0.65em — roughly 18.6px a character once tracking is added. The page number
 * needs about 90px and the gap needs 40, which leaves 782px, so anything past
 * about 42 characters lands on top of it.
 */
const HEAD_MAX = 42;

const problems = [];

for (const file of readdirSync(DIR).filter((f) => f.endsWith(".tsx"))) {
  const src = readFileSync(join(DIR, file), "utf8");
  const code = file.slice(0, 4);

  // Running head against the page number.
  const head = src.match(/running=\{?"((?:[^"\\]|\\.)*)"/)?.[1];
  if (head && head.length > HEAD_MAX) {
    problems.push(
      `${code} ${file}\n    running head is ${head.length} chars (max ${HEAD_MAX}) and will ` +
        `collide with the page number: "${head}"`,
    );
  }

  // instruction and source wrap now, but two lines is the most that fits above
  // the brand mark. Anything longer starts eating it.
  for (const [key, size, weight, maxLines] of [["instruction", 44, 700, 2], ["source", 28, 500, 2]]) {
    const re = new RegExp(key + ':\\s*"((?:[^"\\\\]|\\\\.)*)"', "g");
    let m;
    while ((m = re.exec(src))) {
      const n = lines(unescape(m[1]), size, weight, WIDTH).length;
      if (n > maxLines) {
        problems.push(
          `${code} ${file}\n    ${key} wraps to ${n} lines (max ${maxLines}) and will reach the ` +
            `brand mark: "${m[1]}"`,
        );
      }
    }
  }

  // Panel lines: looks / helps.
  for (const key of ["looks", "helps"]) {
    const re = new RegExp(key + ":\\s*\\[([\\s\\S]*?)\\]", "g");
    let m;
    while ((m = re.exec(src))) {
      for (const q of m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
        const over = runsOver(q[1], SIZE.panel, 500, PANEL_W);
        if (over > 0) {
          problems.push(`${code} ${file}\n    ${key} line overruns its panel by ~${over}px: "${q[1]}"`);
        }
      }
    }
  }

  // List items.
  let lm;
  const lre = /items:\s*\[([\s\S]*?)\]/g;
  while ((lm = lre.exec(src))) {
    for (const q of lm[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
      const over = runsOver(q[1], SIZE.body, 600, LIST_W);
      if (over > 0) {
        problems.push(`${code} ${file}\n    list item overruns the slide by ~${over}px: "${q[1]}"`);
      }
    }
  }

  // Vertical: pattern slides are the tall ones and the only kind that can
  // plausibly run off the bottom, so they are the ones measured.
  const pre = /\{\s*kind:\s*"pattern",[\s\S]*?helps:\s*\[([\s\S]*?)\],?\s*\}/g;
  let pm;
  while ((pm = pre.exec(src))) {
    const block = pm[0];
    const title = block.match(/title:\s*"((?:[^"\\]|\\.)*)"/)?.[1] ?? "";
    const body = block.match(/body:\s*"((?:[^"\\]|\\.)*)"/)?.[1] ?? "";
    const looksN = (block.match(/looks:\s*\[([\s\S]*?)\]/)?.[1].match(/"/g)?.length ?? 0) / 2;
    const helpsN = (pm[1].match(/"/g)?.length ?? 0) / 2;
    const tN = lines(title, SIZE.title, 800, WIDTH).length;
    const bN = lines(body, SIZE.body, 500, WIDTH).length;
    const bodyY = BODY_TOP + tN * SIZE.title * 1.06 + 46;
    const looksY = bodyY + bN * SIZE.body * 1.3 + 54;
    const bottom = looksY + (96 + looksN * 54) + 28 + (96 + helpsN * 54);
    if (bottom > H - FOOT) {
      problems.push(
        `${code} ${file}\n    pattern slide "${title.slice(0, 44)}" ends at ${Math.round(bottom)}px ` +
          `on a ${H}px canvas — ${Math.round(bottom - (H - FOOT))}px past the safe bottom.`,
      );
    }
  }
}

if (!problems.length) {
  console.log("carousel audit: every slide fits its panel and its canvas");
  process.exit(0);
}
console.error(`carousel audit: ${problems.length} problem(s)`);
console.error("");
for (const p of problems) console.error("  " + p + "\n");
process.exit(1);
