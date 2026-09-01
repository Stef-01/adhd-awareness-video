// Two reels saying the same sentence.
//
// WHY THIS EXISTS
// With 346 reels nobody can hold the whole library in their head, and the
// failure is silent: two end cards land on the identical closing line and
// neither author ever finds out. A sweep on 1 September found eight, including
// two reels — D07 and S14 — whose end cards were word-for-word identical in
// both the line and the signature, and CM02, whose own doc comment said "do not
// repeat K01's copy" directly above a send line copied from K01.
//
// It also catches the thing that matters more in a feed: the same send
// instruction on two reels posted in the same week reads as a template, and a
// template is the one thing this library is trying not to look like.
//
// Deliberate repetition is allowed and declared below. A block that shares one
// source citation across twelve reels is a house rule, not a collision.
//
//   node scripts/copy-audit.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const DIR = "src/reels";
const FIELDS = ["send", "line", "headline", "counter", "endLine", "signature", "endSignature"];

/**
 * Lines that are SUPPOSED to repeat, because a block shares them on purpose.
 * Prefix match, so the whole citation does not have to be pasted here.
 */
const BY_DESIGN = [
  // Series SV puts its one source on every reel. That is the block's rule.
  "Hudson et al.,",
  // Series RF refuses to draw the state map, and says so on every reel.
  "Block rule, inherited from TR11",
];

const seen = new Map(); // "field\ttext" -> Set(file)
for (const f of readdirSync(DIR).filter((x) => x.endsWith(".tsx"))) {
  const src = readFileSync(join(DIR, f), "utf8");
  const stem = f.replace(/\.tsx$/, "");
  for (const field of FIELDS) {
    const re = new RegExp(field + '="((?:[^"\\\\]|\\\\.)*)"', "g");
    let m;
    while ((m = re.exec(src))) {
      const text = m[1].trim();
      if (!text || BY_DESIGN.some((p) => text.startsWith(p))) continue;
      const key = field + "\t" + text;
      if (!seen.has(key)) seen.set(key, new Set());
      seen.get(key).add(stem);
    }
  }
}

const clashes = [...seen.entries()]
  .filter(([, files]) => files.size > 1)
  .map(([key, files]) => {
    const [field, text] = key.split("\t");
    return { field, text, files: [...files].sort() };
  })
  .sort((a, b) => b.files.length - a.files.length);

if (!clashes.length) {
  console.log("copy audit: no reel repeats another reel's line");
  process.exit(0);
}

console.error(`copy audit: ${clashes.length} line(s) used by more than one reel`);
console.error("");
for (const c of clashes) {
  console.error(`  [${c.field}] "${c.text}"`);
  console.error(`      ${c.files.join(", ")}`);
  console.error("");
}
console.error(
  "Change one of each pair, or add the line to BY_DESIGN in this script if the " +
    "repetition is a block rule rather than an accident.",
);
process.exit(1);
