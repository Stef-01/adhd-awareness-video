// Reads every scene's ground out of the reel sources and checks the type colours
// used against it. Catches the class of bug where a palette change quietly drops
// a line below AA-large — which is how `deep` ended up at 1.96 on the ember
// ground in four reels at once.
//
//   node scripts/contrast-audit.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const theme = readFileSync("src/theme.ts", "utf8");
const T = Object.fromEntries(
  [...theme.matchAll(/(\w+): "(#[0-9A-Fa-f]{6})"/g)].map((m) => [m[1], m[2]]),
);

const lin = (c) => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const lum = (h) =>
  0.2126 * lin(parseInt(h.slice(1, 3), 16)) +
  0.7152 * lin(parseInt(h.slice(3, 5), 16)) +
  0.0722 * lin(parseInt(h.slice(5, 7), 16));
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

// Reel type is 30px and up, so AA-large (3.0) is the operative floor throughout.
const FLOOR = 3.0;

// The split-on-backgroundColor heuristic attributes a colour to the nearest
// preceding background, which misreads an inline element (a speech bubble, a
// flash overlay) as the scene ground. Each entry here has been checked by hand
// against the real ground and is fine.
const KNOWN_OK = new Set([
  // sub sits on the tint ground; the parser sees the ink speech bubble
  "J05YoureALot.tsx|ink|deep",
  // sub sits on the blueDeep ground; the parser sees the white flash overlay
  "Q02TheSignals.tsx|paper|tint",
]);

const findings = [];

for (const dir of ["src/reels", "src/adhd/scenes", "src/adult", "src/gp", "src/reel", "src/ngo"]) {
  let files = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".tsx"));
  } catch {
    continue;
  }
  for (const file of files) {
    const src = readFileSync(join(dir, file), "utf8");
    const parts = src.split(/backgroundColor: T\.(\w+)/);
    for (let i = 1; i < parts.length; i += 2) {
      const bg = parts[i];
      if (!T[bg]) continue;
      for (const m of parts[i + 1].matchAll(/color: T\.(\w+)/g)) {
        const fg = m[1];
        if (!T[fg] || fg === bg) continue;
        const r = ratio(T[bg], T[fg]);
        if (r < FLOOR && !KNOWN_OK.has(`${file}|${bg}|${fg}`)) {
          findings.push({ file, bg, fg, r: r.toFixed(2) });
        }
      }
    }
  }
}

const seen = new Set();
const unique = findings.filter((f) => {
  const k = `${f.file}|${f.bg}|${f.fg}`;
  if (seen.has(k)) return false;
  seen.add(k);
  return true;
});

if (unique.length === 0) {
  console.log("contrast audit: clean — every T.* type colour clears AA-large on its ground");
} else {
  console.log(`contrast audit: ${unique.length} pair(s) below ${FLOOR}:1\n`);
  for (const f of unique) console.log(`  ${f.file.padEnd(30)} ${f.fg} on ${f.bg} — ${f.r}`);
  console.log(
    "\nNote: a scene whose ground is set by wayFor() rather than a literal T.* is not\n" +
      "covered here — those are checked by the colourway table in colorway.ts.",
  );
}
