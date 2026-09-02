// Build the posting table that Claude in Chrome works from.
//
// WHY THIS IS GENERATED AND NOT WRITTEN BY HAND
// There are ~440 assets. A hand-kept spreadsheet would be wrong within a week,
// and the two things that must never drift — which file goes with which code,
// and which assets are gated and must not be posted — are both derivable from
// the source. So they are derived, every time.
//
//   node scripts/schedule.mjs                    -> starts tomorrow
//   node scripts/schedule.mjs --start 2026-09-15
//   node scripts/schedule.mjs --out out/schedule
//
// Emits adhdme-schedule.csv and adhdme-schedule.md.
//
// THE CAPTION IS THE REEL'S OWN CLOSING LINE.
// Not a new sentence written for the caption field. Every reel already ends on
// an authored, single-sentence payoff that was through the copy audit and the
// layout audit, and reusing it means the caption cannot contradict the asset.
// Writing 440 fresh captions by hand would produce 440 unreviewed sentences,
// which is a worse outcome than reusing 440 reviewed ones.
//
// NO DISCLAIMERS. There is no blanket "not medical advice" line and there is no
// gate that adds one. It is not required of a directory, it reads defensively,
// and it puts friction in front of the only thing this account is for, which is
// getting somebody to an appointment. The care lives where it belongs — in the
// reels themselves, which do not diagnose and do not recommend treatment, and
// each of which carries its own DO NOT SAY rules in its source.
//
// The first comment is a CITATION, where one exists. A source is credibility,
// not a hedge.
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const argOf = (n, d) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : d;
};
const OUT = resolve(argOf("--out", "out/schedule"));
const DEST = process.env.ADHDME_OUT
  ? resolve(process.env.ADHDME_OUT)
  : join(homedir(), "Desktop", "ADHDme-video");

/** 9am first, 8pm last, the other two evenly spaced. 11 hours ÷ 3. */
const SLOTS = ["09:00", "12:40", "16:20", "20:00"];

const startArg = argOf("--start", null);
const start = startArg ? new Date(startArg + "T00:00:00") : (() => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(0, 0, 0, 0);
  return d;
})();

const publish = readFileSync("scripts/publish.mjs", "utf8");
const SERIES = Object.fromEntries(
  [...publish.matchAll(/^\s{2}(\w+): "([a-z-]+)",/gm)].map((m) => [m[1], m[2]]),
);
const seriesOf = (code) =>
  /^[A-Z]{2}\d/.test(code) ? SERIES[code.slice(0, 2)] : SERIES[code[0]];

/**
 * Keywords, by series. Deliberately short — five tags, lowercase, no camel-case
 * walls of text. The Australian ones are the point: this is a directory of
 * Australian clinicians and a global hashtag brings the wrong audience to a
 * service they cannot use.
 */
const BASE = ["adhd", "adhdaustralia", "actuallyadhd"];
const TAGS = {
  AD: ["adhdadvocacy", "auspol"],
  SA: ["adhdadvocacy", "auspol"],
  RF: ["adhdaustralia", "auspol"],
  SV: ["adhdadvocacy", "lived experience".replace(" ", "")],
  CM: ["adhdadults", "neurodivergent"],
  LE: ["adhdadults", "adhdsymptoms"],
  SC: ["adhdmyths", "adhdfacts"],
  RS: ["adhdresearch", "adhdfacts"],
  TR: ["adhdmyths", "adhdtiktok"],
  PC: ["adhdrepresentation", "neurodivergent"],
  PT: ["adhdadvocacy", "auspol"],
  CX: ["adhdadults", "adhdresources"],
  D: ["adhdwomen", "latediagnosis"],
  F: ["adhdkids", "adhdparenting"],
  T: ["adhdparenting", "adhdkids"],
  P: ["adhdstudent", "adhdstudy"],
  O: ["adhdatwork", "adhdadults"],
  M: ["audhd", "neurodivergent"],
  L: ["adhdaustralia", "healthequity"],
  V: ["adhdaustralia", "medicare"],
  G: ["latediagnosis", "adhdadults"],
  K: ["adhdrelationships", "adhdadults"],
  J: ["adhdadults", "rejectionsensitivity"],
};
const tagsFor = (code) => {
  const key = /^[A-Z]{2}\d/.test(code) ? code.slice(0, 2) : code[0];
  return [...BASE, ...(TAGS[key] ?? ["adhdadults"])].map((t) => "#" + t).join(" ");
};

const GATE_CHARS = { "⚕": "clinical", "⛔": "blocked", "▲": "community", "✎": "lived-evidence", "⚑": "reach-risk" };
const gatesIn = (src) =>
  Object.entries(GATE_CHARS).filter(([ch]) => src.includes(ch)).map(([, n]) => n);

const firstMatch = (src, res) => {
  for (const re of res) {
    const m = src.match(re);
    if (m) return m[1];
  }
  return null;
};

const clean = (t) =>
  t
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&rarr;/g, "\u2192")
    .replace(/\\"/g, '"')
    .trim();

/** The asset inventory, derived rather than listed. */
const rows = [];

// ── reels ────────────────────────────────────────────────────────────────────
const root = readFileSync("src/Root.tsx", "utf8");
for (const m of publish.matchAll(
  /\{ id: "(R-[^"]+)", code: "([^"]+)", slug: "([^"]+)", secs: (\d+)/g,
)) {
  const [, id, code, slug, secs] = m;
  const comp = root.match(new RegExp(`id="${id}"\\s*\\n\\s*component=\\{(\\w+)\\}`))?.[1];
  if (!comp) continue;
  const rel = root.match(new RegExp(`import \\{[^}]*\\b${comp}\\b[^}]*\\} from "\\./([\\w/]+)"`))?.[1];
  if (!rel) continue;
  const path = `src/${rel}.tsx`;
  if (!existsSync(path)) continue;
  const src = readFileSync(path, "utf8");

  /**
   * The quotable line, wherever this reel keeps it. The order matters: a reel
   * built on a chassis has one authored payoff and several supporting lines,
   * and the first match here is always the payoff.
   *
   * The final fallback reads the largest <text> literal in the file, which is
   * how the six bespoke send cuts are covered — they predate every chassis and
   * hold their headline in raw SVG.
   */
  const joined = (prop) => {
    const block = src.match(new RegExp(prop + "=\\{\\[([\\s\\S]*?)\\]\\}"));
    if (!block) return null;
    const parts = block[1].match(/"((?:[^"\\]|\\.)*)"/g);
    return parts ? parts.map((x) => x.slice(1, -1)).join(" ") : null;
  };
  const biggestText = () => {
    let best = null;
    let px = 0;
    for (const t of src.matchAll(/<text[^>]*fontSize=\{(\d+)\}[^>]*>([\s\S]*?)<\/text>/g)) {
      const size = Number(t[1]);
      const lit = t[2].trim();
      if (/[{}]/.test(lit) || !lit || size <= px) continue;
      px = size;
      best = lit;
    }
    return best;
  };
  const caption =
    firstMatch(src, [
      /\bline="((?:[^"\\]|\\.)*)"/,       // ReelEnd closing line
      /\bclosing="((?:[^"\\]|\\.)*)"/,    // PersonReel and TestimonyReel
      /\bcounter="((?:[^"\\]|\\.)*)"/,    // SendCut correction
      /\bendLine="((?:[^"\\]|\\.)*)"/,    // slate-4 chassis
    ]) ??
    joined("sentence") ??            // SA one-liner
    joined("headline") ??            // SA pasteable, nominate, ranked
    (() => {                          // SA ticker: the number and its unit
      const v = src.match(/\bvalue="((?:[^"\\]|\\.)*)"/);
      const u = src.match(/\bunit="((?:[^"\\]|\\.)*)"/);
      return v && u ? `${v[1]} ${u[1]}.` : null;
    })() ??
    biggestText() ??
    // The four Series R wheel reels are defined together in WheelEditions.tsx
    // and hold their prompt there rather than in a per-reel file.
    (existsSync("src/reels/WheelEditions.tsx")
      ? readFileSync("src/reels/WheelEditions.tsx", "utf8").match(/"([A-Z][^"]{18,70})"/)?.[1]
      : null) ??
    "";

  const send = firstMatch(src, [/\bsend="((?:[^"\\]|\\.)*)"/]);
  const source = firstMatch(src, [
    /\bsource="((?:[^"\\]|\\.)*)"/,
    /\bendSignature="((?:[^"\\]|\\.)*)"/,
    /\bsignature="((?:[^"\\]|\\.)*)"/,
  ]);
  const file = `reels/ADHDme_${code}_${seriesOf(code)}_${slug}_${secs}s_9x16.mp4`;
  rows.push({
    code, format: "reel", file,
    caption: clean(caption), send: send ? clean(send) : "",
    source: source ? clean(source) : "", gates: gatesIn(src),
    alt: `Silent text reel. ${clean(caption)}`,
    secs: Number(secs),
  });
}

// ── native carousels ─────────────────────────────────────────────────────────
if (existsSync("src/carousels")) {
  for (const f of readdirSync("src/carousels").filter((x) => x.endsWith(".tsx"))) {
    const src = readFileSync(join("src/carousels", f), "utf8");
    const code = f.slice(0, 4);
    const close = src.match(/kind:\s*"close",[\s\S]*?second:\s*"((?:[^"\\]|\\.)*)"/);
    const instr = src.match(/instruction:\s*"((?:[^"\\]|\\.)*)"/);
    const running = src.match(/running=\{?"((?:[^"\\]|\\.)*)"/)?.[1] ?? "";
    const n = (src.match(/kind:/g) || []).length;
    rows.push({
      code, format: "carousel", file: `carousels-native/${code}/ (${n} slides, in order)`,
      caption: close ? clean(close[1]) : running,
      send: instr ? clean(instr[1]) : "",
      source: `${n}-slide carousel · adhdme.au`,
      gates: gatesIn(src),
      alt: `${n}-slide text carousel. ${running}.`,
      secs: 0,
    });
  }
}

// ── scheduling ───────────────────────────────────────────────────────────────
const postable = rows.filter((r) => !r.gates.includes("blocked"));
const held = rows.filter((r) => r.gates.includes("blocked"));

/**
 * The first comment is the citation, and only where the reel has one.
 *
 * A few older reels ended their signature with a hedge — "general information,
 * not medical advice". It is stripped here rather than carried into the
 * caption pipeline. RS04 still says it on screen; changing that means
 * re-rendering the reel, which is an owner decision, not a scheduling one.
 */
const HEDGES = [
  /\s*General information,? not medical advice\.?/gi,
  /\s*This is not medical advice\.?/gi,
  /\s*Not medical advice\.?/gi,
];
for (const r of postable) {
  let c = r.source ?? "";
  for (const h of HEDGES) c = c.replace(h, "");
  r.firstComment = c.trim();
}

/**
 * Interleave the series rather than posting twenty of one in a row. Five
 * consecutive reels from the same block reads as a bot and burns the block.
 */
const byKey = new Map();
for (const r of postable) {
  const k = /^[A-Z]{2}\d/.test(r.code) ? r.code.slice(0, 2) : r.code[0];
  if (!byKey.has(k)) byKey.set(k, []);
  byKey.get(k).push(r);
}
const buckets = [...byKey.values()];
const order = [];
let i = 0;
while (order.length < postable.length) {
  const b = buckets[i % buckets.length];
  if (b.length) order.push(b.shift());
  i += 1;
}

const pad = (n) => String(n).padStart(2, "0");
const scheduled = order.map((r, idx) => {
  const day = new Date(start);
  day.setDate(day.getDate() + Math.floor(idx / SLOTS.length));
  const time = SLOTS[idx % SLOTS.length];
  return {
    ...r,
    date: `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`,
    time,
  };
});

mkdirSync(OUT, { recursive: true });
const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
const head = ["date", "time_aest", "code", "format", "file", "caption", "hashtags", "first_comment", "alt_text", "gates"];
writeFileSync(
  join(OUT, "adhdme-schedule.csv"),
  [head.join(","), ...scheduled.map((r) =>
    [r.date, r.time, r.code, r.format, r.file, r.caption, tagsFor(r.code), r.firstComment, r.alt, r.gates.join(" ")]
      .map(q).join(","),
  )].join("\n") + "\n",
);

const last = scheduled[scheduled.length - 1];
const md = [
  `# ADHDme posting schedule`,
  ``,
  `Generated by \`scripts/schedule.mjs\`. **Do not hand-edit** — regenerate.`,
  ``,
  `- **${scheduled.length}** assets scheduled, 4 a day at ${SLOTS.join(" · ")} AEST`,
  `- First: **${scheduled[0].date}** · last: **${last.date}**`,
  `- **${held.length}** held and not scheduled (see below)`,
  ``,
  `## Held — do not post`,
  ``,
  ...(held.length
    ? held.map((r) => `- **${r.code}** — ${r.gates.join(", ")}`)
    : ["- none"]),
  ``,
  `## First fourteen days`,
  ``,
  `| Date | Time | Code | Format | Caption |`,
  `|---|---|---|---|---|`,
  ...scheduled.slice(0, 56).map((r) =>
    `| ${r.date} | ${r.time} | ${r.code} | ${r.format} | ${r.caption.slice(0, 70)} |`),
  ``,
].join("\n");
writeFileSync(join(OUT, "adhdme-schedule.md"), md);

console.log(`scheduled ${scheduled.length} assets · ${held.length} held`);
console.log(`  4/day at ${SLOTS.join(", ")} — ${scheduled[0].date} to ${last.date}`);
console.log(`  -> ${join(OUT, "adhdme-schedule.csv")}`);
