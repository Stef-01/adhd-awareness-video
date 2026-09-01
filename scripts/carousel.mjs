// Turn a reel into a carousel, without redesigning anything.
//
// WHY THIS EXISTS
// Every post in ~/Downloads/ADHD reels recon that travelled was a carousel, and
// the one with the highest send-to-like ratio by a factor of three — 1,126 sends
// against 1,250 likes — was a ten-slide document. The 2026 platform data agrees:
// carousels take roughly twice the saves per impression of a Reel, and Instagram
// re-serves a carousel to anybody who did not swipe to the end, which is a second
// impression the reel format never gets. See docs/adhdme-reel-slate-4.md.
//
// And we were already making carousels and throwing the slides away. Every reel
// in this library is silent typographic motion built as a TransitionSeries of
// discrete scenes. A scene IS a slide. Nothing here designs anything: it renders
// one still per sequence at the frame where that sequence has finished arriving,
// which is the same 92%-of-scene frame check-reel.mjs already computes.
//
//   node scripts/carousel.mjs                 -> every reel missing a carousel
//   node scripts/carousel.mjs LE01 CM01       -> just these codes
//   node scripts/carousel.mjs --all           -> re-cut everything
//
// Output: <DEST>/carousels/<CODE>/01.png, 02.png, ... in swipe order.
//
// THE END CARD IS DROPPED. It is the last sequence of nearly every reel and it
// is a brand lockup with a URL on it. As a final carousel slide it is fine; as
// the slide Instagram re-serves to somebody who stopped halfway, it is a wasted
// impression. The last content scene carries the send line instead, and that is
// the slide worth landing on.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const DEST = process.env.ADHDME_OUT
  ? resolve(process.env.ADHDME_OUT)
  : join(homedir(), "Desktop", "ADHDme-video");

const args = process.argv.slice(2);
const all = args.includes("--all");
const only = args.filter((a) => !a.startsWith("--"));
const TIMEOUT = Number(process.env.RENDER_TIMEOUT ?? 180000);

const root = readFileSync("src/Root.tsx", "utf8");
const publish = readFileSync("scripts/publish.mjs", "utf8");

/** Reels only. Films are 45-180s narrative and do not decompose into slides. */
const REELS = [...publish.matchAll(/\{ id: "(R-[^"]+)", code: "([^"]+)"/g)].map(
  (m) => ({ id: m[1], code: m[2] }),
);

const sourceFor = (id) => {
  const m = root.match(new RegExp(`id="${id}"\\s*\\n\\s*component=\\{(\\w+)\\}`));
  if (!m) return null;
  const im = root.match(
    new RegExp(`import \\{[^}]*\\b${m[1]}\\b[^}]*\\} from "\\./([\\w/]+)"`),
  );
  return im ? `src/${im[1]}.tsx` : null;
};

/**
 * Scene boundaries in real frames, the same way check-reel.mjs derives them:
 * sequences run back to back minus the transition that follows each one.
 */
const scenesOf = (src) => {
  const consts = new Map();
  for (const c of src.matchAll(/^const (\w+) = (\d+);/gm)) consts.set(c[1], Number(c[2]));
  for (const c of src.matchAll(/^const (\w+) = \{ s: (\d+), m: (\d+), l: (\d+) \}/gm)) {
    consts.set(`${c[1]}.s`, Number(c[2]));
    consts.set(`${c[1]}.m`, Number(c[3]));
    consts.set(`${c[1]}.l`, Number(c[4]));
  }
  const value = (t) => (/^\d+$/.test(t) ? Number(t) : consts.get(t));
  const seqs = [];
  const trans = [];
  for (const t of src.matchAll(
    /<TransitionSeries\.Sequence\s+durationInFrames=\{([\w.[\]]+)\}\s+name="([^"]+)"|durationInFrames:\s*(\w+)\s*\}\)\}/g,
  )) {
    if (t[1] !== undefined) {
      const len = value(t[1]);
      if (len !== undefined) seqs.push({ len, name: t[2] });
    } else if (t[3] !== undefined) {
      const len = value(t[3]);
      if (len !== undefined) trans.push(len);
    }
  }
  const out = [];
  let at = 0;
  seqs.forEach((seq, i) => {
    out.push({ name: seq.name, start: at, len: seq.len });
    at += seq.len - (trans[i] ?? 0);
  });
  return out;
};

/**
 * A reel built on a shared chassis declares no sequences of its own. Follow the
 * import and read the chassis, which is where the structure actually lives —
 * the same fallback check-reel.mjs needs, and without it every chassis-built
 * series silently produces zero slides.
 */
const scenesFor = (file) => {
  const src = readFileSync(file, "utf8");
  let scenes = scenesOf(src);
  if (scenes.length) return { scenes };
  // The slate-4 chassis writes its first sequence as SCENE_ONE[length] — an
  // indexed lookup, not a constant, so it resolves to nothing and the whole
  // first scene disappears. SV02 came back with one slide instead of two, and
  // the missing one was the reel. Substitute the reel's own length before
  // parsing so the token becomes a name the constant map actually holds.
  const len = (src.match(/length="(\w)"/) || [null, "m"])[1];
  for (const m of src.matchAll(/from "\.\/(shared\/\w+)"/g)) {
    const shared = `src/reels/${m[1]}.tsx`;
    if (!existsSync(shared)) continue;
    const chassisSrc = readFileSync(shared, "utf8").replace(
      /SCENE_ONE\[length\]/g,
      `SCENE_ONE.${len}`,
    );
    scenes = scenesOf(chassisSrc);
    if (scenes.length) return { scenes };
  }
  return { scenes: [] };
};

let made = 0;
let skipped = 0;
const failed = [];

for (const it of REELS) {
  if (only.length && !only.includes(it.code)) continue;
  const dir = join(DEST, "carousels", it.code);
  if (!all && existsSync(dir) && readdirSync(dir).length) {
    skipped += 1;
    continue;
  }
  const file = sourceFor(it.id);
  if (!file) {
    failed.push(`${it.code} (not registered)`);
    continue;
  }
  const { scenes } = scenesFor(file);
  // Drop the end card. See the note at the top.
  const slides = scenes.filter((s) => !/end card/i.test(s.name));

  // Series SC has no TransitionSeries at all. A send cut is one screen that
  // accumulates for twelve seconds and then fades back to its own first frame —
  // there are no scenes to slice, and the script reporting 27 of them as
  // FAILED was the script being wrong about what it was looking at.
  //
  // They are not carousels. They are single-image posts, and the frame where
  // everything has arrived and nothing has begun fading is exactly that image.
  // FADE_FROM is 455 in reel frames, which is 318 in composition frames.
  if (!slides.length && /SEND_CUT_FRAMES/.test(readFileSync(file, "utf8"))) {
    const out = join(DEST, "singles");
    mkdirSync(out, { recursive: true });
    const target = join(out, `${it.code}.png`);
    if (!all && existsSync(target)) {
      skipped += 1;
      continue;
    }
    console.log(`single ${it.code} -> singles/${it.code}.png`);
    try {
      execFileSync(
        "npx",
        ["remotion", "still", "src/index.ts", it.id, target, "--frame=310",
         `--timeout=${TIMEOUT}`, "--log=error"],
        { stdio: "inherit" },
      );
      made += 1;
    } catch {
      failed.push(it.code);
    }
    continue;
  }

  if (!slides.length) {
    failed.push(`${it.code} (no sequences found)`);
    continue;
  }
  mkdirSync(dir, { recursive: true });
  console.log(`cutting ${it.code} -> ${slides.length} slide(s)`);
  try {
    slides.forEach((s, i) => {
      // 88% through the scene: late enough that everything has arrived, early
      // enough to miss any fade-out the scene ends on.
      const frame = Math.round(s.start + s.len * 0.88);
      execFileSync(
        "npx",
        [
          "remotion", "still", "src/index.ts", it.id,
          join(dir, String(i + 1).padStart(2, "0") + ".png"),
          `--frame=${frame}`, `--timeout=${TIMEOUT}`, "--log=error",
        ],
        { stdio: "inherit" },
      );
    });
    made += 1;
  } catch {
    failed.push(it.code);
    console.log(`FAILED ${it.code} — continuing. Re-run with: --all ${it.code}`);
  }
}

console.log(`\n${made} carousel(s) cut, ${skipped} already present -> ${join(DEST, "carousels")}`);
if (failed.length) {
  console.error(`\n${failed.length} FAILED:\n  ${failed.join(" ")}`);
  process.exit(1);
}
