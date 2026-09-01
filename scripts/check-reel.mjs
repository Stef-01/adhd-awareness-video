// Per-reel visual check, at the frames that actually matter.
//
// WHY THIS EXISTS
// Overlaps in this build were being found by rendering a frame picked by feel —
// "try 150" — and squinting. That misses them systematically, because a
// collision only appears once the LAST element in a scene has faded in, and the
// last element is usually the one timed latest. Rendering the middle of a scene
// is precisely the frame where nothing has collided yet.
//
// This reads the reel's own TransitionSeries to find its scene boundaries, then
// renders each scene at 55% and 92% of its length. The 92% frame is the one that
// catches the bug.
//
//   node scripts/check-reel.mjs R-S03-NotInTheCriteria
//   node scripts/check-reel.mjs R-S03-NotInTheCriteria R-Y10-SmallestStep
//
// Output lands in out/check/<id>/ with a contact sheet per reel.

import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const CONCURRENCY = Number(process.env.RENDER_CONCURRENCY ?? 4);
const ids = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (ids.length === 0) {
  console.error("usage: node scripts/check-reel.mjs <compositionId> [...]");
  process.exit(2);
}

const root = readFileSync("src/Root.tsx", "utf8");

/** compositionId -> the .tsx that exports its component. */
const sourceFor = (id) => {
  const m = root.match(
    new RegExp(`id="${id}"\\s*\\n\\s*component=\\{(\\w+)\\}`),
  );
  if (!m) return null;
  const component = m[1];
  const im = root.match(
    new RegExp(`import \\{[^}]*\\b${component}\\b[^}]*\\} from "\\./([\\w/]+)"`),
  );
  return im ? { component, file: `src/${im[1]}.tsx` } : null;
};

/**
 * A composition's registered length, resolving a named constant if that is how
 * it is written.
 *
 * Needed because a shared chassis can declare a sequence conditionally — the
 * Series X coda is rendered only for reels that pass one, but it is always
 * *present* in the source, so the scene parser below reports it for every reel
 * in the series and asks for frames past the end of the shorter ones.
 */
const durationOf = (id) => {
  const m = root.match(
    new RegExp(`id="${id}"[\\s\\S]{0,240}?durationInFrames=\\{(\\w+)\\}`),
  );
  if (!m) return Infinity;
  if (/^\d+$/.test(m[1])) return Number(m[1]);
  for (const f of readdirSync("src/reels/shared")) {
    if (!f.endsWith(".tsx") && !f.endsWith(".ts")) continue;
    const c = readFileSync(join("src/reels/shared", f), "utf8").match(
      new RegExp(`export const ${m[1]} = (\\d+);`),
    );
    if (c) return Number(c[1]);
  }
  return Infinity;
};

/**
 * Scene boundaries, in real frames. Sequences run back to back minus the
 * transition that follows each one, which is how TransitionSeries overlaps them.
 */
const scenesOf = (src, drop = new Set()) => {
  // Durations may be written as a literal or as a module constant. The shared
  // Series X chassis uses constants (SCENE, REVEAL, ...), and an earlier
  // literals-only regex matched none of them, so the whole series reported
  // "no sequences" and was never actually checked.
  const consts = new Map();
  for (const c of src.matchAll(/^const (\w+) = (\d+);/gm)) {
    consts.set(c[1], Number(c[2]));
  }
  const value = (tok) =>
    /^\d+$/.test(tok) ? Number(tok) : consts.get(tok);

  const tokens = [
    ...src.matchAll(
      /<TransitionSeries\.Sequence\s+durationInFrames=\{(\w+)\}\s+name="([^"]+)"|durationInFrames:\s*(\w+)\s*\}\)\}/g,
    ),
  ];
  const seqs = [];
  const trans = [];
  for (const t of tokens) {
    if (t[1] !== undefined) {
      const len = value(t[1]);
      if (len !== undefined) seqs.push({ len, name: t[2] });
    } else if (t[3] !== undefined) {
      const len = value(t[3]);
      if (len !== undefined) trans.push(len);
    }
  }
  // Drop optional beats *before* accumulating, or every scene after the
  // dropped one keeps its offset and the later frames fall off the end.
  const kept = seqs
    .map((seq, i) => ({ seq, after: trans[i] ?? 0 }))
    .filter(({ seq }) => !drop.has(seq.name));

  const out = [];
  let at = 0;
  for (const { seq, after } of kept) {
    out.push({ name: seq.name, start: at, len: seq.len });
    at += seq.len - after;
  }
  return out;
};

const sh = (cmd, args) =>
  execFileSync(cmd, args, { stdio: ["ignore", "pipe", "pipe"] });

for (const id of ids) {
  const found = sourceFor(id);
  if (!found) {
    console.error(`${id}: not registered in Root.tsx — skipping`);
    continue;
  }
  const src = readFileSync(found.file, "utf8");
  let scenes = scenesOf(src);

  // Series-shared chassis. A reel like X01 declares no sequences of its own —
  // it hands its content to shared/PersonReel.tsx, which owns the five-beat
  // structure. Without this the frame picker reported "no sequences" for the
  // entire series and silently checked nothing.
  if (scenes.length === 0) {
    for (const m of src.matchAll(/from "\.\/(shared\/\w+)"/g)) {
      const shared = `src/reels/${m[1]}.tsx`;
      if (!existsSync(shared)) continue;
      // The chassis declares its optional beats unconditionally in source, so
      // drop any the reel does not actually pass. Without this every scene
      // after the optional one carries its neighbour's name and the report
      // quietly lies about what you are looking at.
      const drop = new Set(/\bcoda=/.test(src) ? [] : ["Coda"]);
      scenes = scenesOf(readFileSync(shared, "utf8"), drop);
      if (scenes.length) {
        console.log(`  (structure from ${shared})`);
        break;
      }
    }
  }

  if (scenes.length === 0) {
    console.error(`${id}: no TransitionSeries sequences found in ${found.file}`);
    continue;
  }

  const dir = join("out", "check", id);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });

  console.log(`\n${id}  (${found.file})`);
  const limit = durationOf(id);
  const shots = [];
  for (const s of scenes) {
    // 55% — the scene established. 92% — everything has arrived, which is where
    // late copy lands on whatever is already there.
    for (const [tag, pct] of [["mid", 0.55], ["late", 0.92]]) {
      const f = Math.min(s.start + Math.floor(s.len * pct), s.start + s.len - 2);
      if (f >= limit - 1) continue;
      shots.push({ f, label: `${s.name} ${tag}` });
    }
  }

  for (const shot of shots) {
    const out = join(dir, `${String(shot.f).padStart(4, "0")}.png`);
    process.stdout.write(`  frame ${String(shot.f).padStart(4)}  ${shot.label}\n`);
    try {
      sh("npx", [
        "remotion",
        "still",
        "src/index.ts",
        id,
        out,
        `--frame=${shot.f}`,
        `--concurrency=${CONCURRENCY}`,
        "--log=error",
      ]);
    } catch (e) {
      console.error(`    FAILED: ${String(e.message).split("\n")[0]}`);
    }
  }

  // Contact sheet, so the whole reel can be read in one look.
  const py = `
import glob, os
from PIL import Image
fs = sorted(glob.glob(${JSON.stringify(join(dir, "*.png"))}))
fs = [f for f in fs if not f.endswith("sheet.png")]
if fs:
    TW, TH, cols = 214, 380, min(len(fs), 8)
    rows = (len(fs) + cols - 1) // cols
    sh = Image.new("RGB", (cols*TW + (cols+1)*8, rows*TH + (rows+1)*8), (120,120,120))
    for i, f in enumerate(fs):
        sh.paste(Image.open(f).convert("RGB").resize((TW,TH), Image.LANCZOS),
                 (8 + (i%cols)*(TW+8), 8 + (i//cols)*(TH+8)))
    sh.save(${JSON.stringify(join(dir, "sheet.png"))})
    print("  sheet: " + ${JSON.stringify(join(dir, "sheet.png"))} + f"  ({len(fs)} frames)")
`;
  try {
    process.stdout.write(sh("python3", ["-c", py]).toString());
  } catch {
    console.log(`  frames in ${dir} (montage skipped — no PIL)`);
  }
}
