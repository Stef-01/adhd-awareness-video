// Static layout linter for the reels.
//
// WHY THIS EXISTS
// Every overlap bug in this build has had the same shape: a headline is placed
// at an absolute `top`, the author guesses it will wrap to three lines, it wraps
// to four, and it lands on whatever is underneath. D04's headline ran into its
// own turn line, K05's ran into its sub, V01's ran into its sub, U05's words
// butted together, B02's labels overflowed their boxes. Every one was found by
// rendering a frame and looking at it, which is slow and misses the frames you
// did not render.
//
// This measures instead of guessing. It simulates the greedy word wrap the
// browser will do, computes each absolutely-positioned text block's box, and
// reports blocks that collide, run off the canvas, or sit under the artefact.
//
//   node scripts/layout-audit.mjs            report everything
//   node scripts/layout-audit.mjs --errors   collisions and off-canvas only
//
// It is an estimate, not a renderer. The advance-width model below is tuned for
// Inter and is deliberately slightly WIDE, so it errs toward false positives —
// a false positive costs you one render to dismiss, a false negative ships.

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const CANVAS_H = 1920;
const CANVAS_W = 1080;

// Per-character advance as a fraction of font size, for Inter. Bold is wider,
// so weight scales the whole table rather than maintaining two of them.
//
// CALIBRATION. Checked against a render we have looked at: D04's headline,
// "Halfway down, you stopped reading about them." at 100px / weight 800 /
// maxWidth 780 / letterSpacing -4. Remotion breaks it
//   Halfway down, / you stopped / reading about / them.
// and this model produces line widths of 658, 528, 593 and 253 against a 780
// limit — the same four breaks, in the same places. That reel is why the linter
// exists, so it is the right thing to calibrate on.
const NARROW = new Set("iljtfrI().,;:'\"!|[]{}");
const WIDE = new Set("mwMW@%");
const CAPS = new Set("ABCDEFGHJKLNOPQRSTUVXYZ0123456789");

/**
 * The weight bump starts at 500, not 700. Calibrated 1 September 2026 against
 * real renders: fifteen strings measured off stills with Pillow (ink extent,
 * first lit pixel to last) and compared to this model's prediction.
 *
 * Weight 500 came back consistently narrow — 1.046, 1.050, 1.027, 1.055, 1.006,
 * 1.020 — because Inter Medium was being priced as Regular, and weight 500 is
 * every sub, note and citation line in the library. That is exactly how SC03's
 * source line ran off the right edge with the audit reporting clean.
 *
 * 700 and 800 are deliberately left where they were. Their samples disagree
 * with each other (0.949 to 1.062, depending on whether the string is mostly
 * digits, caps or lowercase), so the residual error there is content-dependent
 * rather than weight-dependent, and widening them made the audit over-wrap
 * published headlines that render fine — Undiagnosed's "1 in 20 Australians"
 * measures 882px and was being called 930.
 *
 * The remaining error is about ±4%. This is an estimate and always was.
 */
const advance = (ch, weight) => {
  const w = weight >= 500 ? 1.045 : 1.0;
  if (ch === " ") return 0.26 * w;
  if (NARROW.has(ch)) return 0.31 * w;
  if (WIDE.has(ch)) return 0.86 * w;
  if (CAPS.has(ch)) return 0.62 * w;
  return 0.545 * w;
};

const textWidth = (str, fontSize, weight, tracking) =>
  [...str].reduce(
    (acc, ch) => acc + advance(ch, weight) * fontSize + tracking,
    0,
  );

/** Greedy word wrap, the way a browser does it. Returns the line count. */
const wrapLines = (text, maxWidth, fontSize, weight, tracking) => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 0;
  let lines = 1;
  let cur = 0;
  for (const word of words) {
    const w = textWidth(word, fontSize, weight, tracking);
    const sp = cur === 0 ? 0 : textWidth(" ", fontSize, weight, tracking);
    if (cur + sp + w > maxWidth && cur > 0) {
      lines += 1;
      cur = w;
    } else {
      cur += sp + w;
    }
  }
  return lines;
};

// --- parsing -----------------------------------------------------------------

const num = (block, key) => {
  const m = block.match(new RegExp(`${key}:\\s*(-?[\\d.]+)`));
  return m ? Number(m[1]) : undefined;
};

/**
 * When a block is on screen, in reel frames.
 *
 * Two blocks at the same `top` are only a bug if they are visible at the same
 * time. Several reels deliberately stack sequential beats at one position and
 * cross-fade between them — M02, J01 and E01 all do — and the first version of
 * this linter reported every one of those as a collision. Reading the opacity
 * expression tells them apart.
 *
 *   interpolate(frame, [a, b, c, d], [0, 1, 1, 0])  → a..d, it fades out
 *   interpolate(frame, [a, b], [0, 1])              → a..end
 *   IN(frame, a, b) / smooth((frame - a) / b)       → a..end
 */
const window = (style) => {
  const four = style.match(
    /opacity:[^,]*interpolate\(\s*frame,\s*\[\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\],\s*\[\s*0\s*,\s*1\s*,\s*1\s*,\s*0/,
  );
  if (four) return { from: Number(four[1]), to: Number(four[4]) };

  const two = style.match(
    /opacity:[^,]*interpolate\(\s*frame,\s*\[\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\]/,
  );
  if (two) return { from: Number(two[1]), to: Infinity };

  const inFn = style.match(/opacity:\s*IN\(frame,\s*(-?[\d.]+)/);
  if (inFn) return { from: Number(inFn[1]), to: Infinity };

  const sm = style.match(/opacity:[^,]*smooth\(\(frame\s*-\s*(-?[\d.]+)\)/);
  if (sm) return { from: Number(sm[1]), to: Infinity };

  return { from: 0, to: Infinity };
};

const coexist = (a, b) => a.from < b.to && b.from < a.to;

/** Strip JSX entities and expressions so the text measures like it renders. */
const cleanText = (raw) =>
  raw
    .replace(/\{[^}]*\}/g, "")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&middot;|&mdash;|&ndash;/g, "-")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Every `const Name: React.FC` block in a file, with its body. */
const scenesOf = (src) => {
  const out = [];
  // `export const` counts. It did not until 2026-09, and that silently hid 57
  // files — every Series PT reel and every film scene lives one-component-per-
  // file and is exported, so the audit found zero scenes in them and moved on
  // without saying so.
  const re = /^(?:export )?const (\w+): React\.FC[^=]*=/gm;
  const starts = [];
  let m;
  while ((m = re.exec(src))) starts.push({ name: m[1], at: m.index });
  starts.push({ name: null, at: src.length });
  for (let i = 0; i < starts.length - 1; i++) {
    out.push({
      name: starts[i].name,
      body: src.slice(starts[i].at, starts[i + 1].at),
    });
  }
  return out;
};

/** Absolutely-positioned text blocks in a scene, with measured boxes. */
const textBlocks = (body) => {
  const blocks = [];
  const re = /<Interactive\.Div\s+name="([^"]+)"\s+style=\{\{([\s\S]*?)\}\}\s*>([\s\S]*?)<\/Interactive\.Div>/g;
  let m;
  while ((m = re.exec(body))) {
    const [, name, style, inner] = m;
    if (!/position:\s*"absolute"/.test(style)) continue; // flex/gap cannot collide
    const top = num(style, "top");
    const left = num(style, "left") ?? 0;
    const fontSize = num(style, "fontSize");
    if (top === undefined || fontSize === undefined) continue;
    const lineHeight = num(style, "lineHeight") ?? 1.2;
    const weight = num(style, "fontWeight") ?? 400;
    const tracking = num(style, "letterSpacing") ?? 0;
    const right = num(style, "right");
    const width = num(style, "width");
    // An absolutely-positioned block with no width shrink-to-fits, so it wraps
    // at the containing block edge (CANVAS_W - left), not at some assumed
    // gutter. The old `- 90` invented a second line for NightHook's clock and
    // reported a collision that does not exist. Text genuinely too wide for the
    // frame is caught by the off-canvas check below instead of showing up here
    // as a phantom extra line.
    const maxWidth =
      width ??
      num(style, "maxWidth") ??
      (right !== undefined ? CANVAS_W - left - right : CANVAS_W - left);
    const text = cleanText(inner);
    if (!text) continue;
    const lines = wrapLines(text, maxWidth, fontSize, weight, tracking);
    const height = lines * fontSize * lineHeight;
    const measured = lines > 1 ? maxWidth : textWidth(text, fontSize, weight, tracking);
    blocks.push({
      name,
      top,
      bottom: top + height,
      left,
      // NOT clamped to maxWidth. An explicit width that overhangs the frame, or
      // a single unbreakable word wider than its box, is exactly what the
      // off-canvas check below is for — clamping here made that check dead code.
      right: left + measured,
      lines,
      text,
      fontSize,
      ...window(style),
    });
  }
  return blocks;
};

/**
 * A <Copy> stack cannot collide internally — it is a flex column — but it can
 * still grow down into the artefact zone if there is simply too much copy. So
 * it gets measured as one block against ARTEFACT_TOP rather than pairwise.
 */
const copyStacks = (body) => {
  const out = [];
  const re = /<Copy(\s[^>]*)?>([\s\S]*?)<\/Copy>/g;
  let m;
  while ((m = re.exec(body))) {
    const [, attrs = "", inner] = m;
    const topM = attrs.match(/top=\{(\d+)\}/);
    const gapM = attrs.match(/gap=\{(\d+)\}/);
    const top = topM ? Number(topM[1]) : 246; // COPY_TOP
    const gap = gapM ? Number(gapM[1]) : 30;
    const width = 830;

    // Defaults mirror Copy.tsx. Keep these in step if those change.
    const KINDS = {
      Beat: { size: 92, lh: 1.0, weight: 800, track: -3 },
      Turn: { size: 62, lh: 1.14, weight: 700, track: -2 },
      Sub: { size: 50, lh: 1.26, weight: 500, track: 0 },
    };
    let height = 0;
    let n = 0;
    const parts = [];
    const cr = /<(Beat|Turn|Sub)(\s[^>]*)?>([\s\S]*?)<\/\1>/g;
    let c;
    while ((c = cr.exec(inner))) {
      const [, kind, cattrs = "", ctext] = c;
      const k = KINDS[kind];
      const sizeM = cattrs.match(/size=\{(\d+)\}/);
      const size = sizeM ? Number(sizeM[1]) : k.size;
      const text = cleanText(ctext);
      if (!text) continue;
      const lines = wrapLines(text, width, size, k.weight, k.track);
      height += lines * size * k.lh;
      parts.push(`${kind} ${lines}L`);
      n += 1;
    }
    if (n === 0) continue;
    height += gap * (n - 1);
    out.push({ top, bottom: top + height, parts });
  }
  return out;
};

const ARTEFACT_TOP = 1020;

/**
 * Copy passed to the SendCut chassis.
 *
 * Series SC moved its strings out of <text> and into props, which made the
 * entire tier invisible to every other check in this file — the same class of
 * hole as the `export const` one, arriving by a different route. These are the
 * chassis's fixed sizes; keep them in step with shared/SendCut.tsx.
 */
const SEND_CUT_SIZES = { claim: 86, counter: 72, turn: 58, send: 46, source: 27 };

const sendCutCopy = (src) => {
  const problems = [];
  for (const m of src.matchAll(/<SendCut\b([\s\S]*?)\/>/g)) {
    const tag = m[1];
    const claimSize = Number(tag.match(/claimSize=\{(\d+)\}/)?.[1] ?? SEND_CUT_SIZES.claim);
    const lines = [];
    const arr = (name) => {
      const block = tag.match(new RegExp(name + "=\\{\\[([\\s\\S]*?)\\]\\}"));
      if (!block) return [];
      return [...block[1].matchAll(/"([^"]*)"/g)].map((x) => x[1]);
    };
    const one = (name) => tag.match(new RegExp(name + '="([^"]*)"'))?.[1];
    for (const t of arr("claim")) lines.push([t, claimSize, 800, -3]);
    for (const t of arr("turn")) lines.push([t, SEND_CUT_SIZES.turn, 800, -2]);
    for (const k of ["counter", "send", "source"]) {
      const t = one(k);
      if (t) lines.push([t, SEND_CUT_SIZES[k], k === "counter" ? 800 : k === "send" ? 700 : 500, k === "counter" ? -3 : 0]);
    }
    for (const [text, size, weight, tracking] of lines) {
      const clean = cleanText(text);
      if (!clean) continue;
      const w = textWidth(clean, size, weight, tracking);
      // Every line in the chassis starts at x=90.
      if (90 + w > CANVAS_W) {
        problems.push({ text: clean, over: Math.round(90 + w - CANVAS_W), size });
      }
    }
  }
  return problems;
};

/**
 * Copy passed to the slate-5 chassis. Series SA.
 *
 * Fifth time copy has moved into props, so the check was written before the
 * reels this time rather than after them. Nothing in shared/SimpleAdvocacy.tsx
 * wraps — every string is a raw <text> and the author owns the line breaks —
 * which means an over-long line does not reflow, it runs off the canvas.
 *
 * Widths are the drawable span for each field. Keep in step with that file.
 */
const SLATE5 = {
  pasteHead: { size: 78, weight: 800, track: -3, w: 900 },
  pasteLine: { size: 42, weight: 500, track: 0, w: 816 },
  nomHead:   { size: 92, weight: 800, track: -4, w: 900 },
  reason:    { size: 44, weight: 500, track: 0, w: 900 },
  rankHead:  { size: 72, weight: 800, track: -3, w: 900 },
  rankItem:  { size: 44, weight: 700, track: 0, w: 822 },
  leastSure: { size: 34, weight: 500, track: 0, w: 900 },
  unit:      { size: 52, weight: 700, track: -1, w: 900 },
  context:   { size: 42, weight: 500, track: 0, w: 900 },
  sentence:  { size: 92, weight: 800, track: -4, w: 900 },
  send:      { size: 46, weight: 700, track: 0, w: 900 },
  source:    { size: 27, weight: 500, track: 0, w: 900 },
};

const slateFiveCopy = (src) => {
  const problems = [];
  const check = (text, spec, where) => {
    const clean = cleanText(text);
    if (!clean) return;
    const w = textWidth(clean, spec.size, spec.weight, spec.track);
    if (w > spec.w) problems.push({ text: clean, over: Math.round(w - spec.w), where, size: spec.size });
  };
  const strings = (block) => [...block.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  const arr = (tag, name) => {
    const m = tag.match(new RegExp(name + "=\\{\\[([\\s\\S]*?)\\]\\}"));
    return m ? strings(m[1]) : [];
  };
  const one = (tag, name) => tag.match(new RegExp(name + '="((?:[^"\\\\]|\\\\.)*)"'))?.[1];

  const KINDS = [
    ["Pasteable", [["headline", "pasteHead"], ["lines", "pasteLine"]], [["source", "source"], ["send", "send"]]],
    ["Nominate", [["headline", "nomHead"], ["reason", "reason"]], [["source", "source"], ["send", "send"]]],
    ["Ranked", [["headline", "rankHead"], ["items", "rankItem"]], [["leastSure", "leastSure"], ["source", "source"], ["send", "send"]]],
    ["Ticker", [], [["unit", "unit"], ["context", "context"], ["source", "source"], ["send", "send"]]],
    ["OneLiner", [["sentence", "sentence"]], [["source", "source"], ["send", "send"]]],
  ];

  for (const [comp, arrays, singles] of KINDS) {
    for (const m of src.matchAll(new RegExp("<" + comp + "\\b([\\s\\S]*?)\\n\\s*/>", "g"))) {
      const tag = m[1];
      for (const [prop, spec] of arrays) {
        for (const t of arr(tag, prop)) check(t, SLATE5[spec], `${comp}.${prop}`);
      }
      for (const [prop, spec] of singles) {
        const t = one(tag, prop);
        if (t) check(t, SLATE5[spec], `${comp}.${prop}`);
      }
    }
  }
  return problems;
};

/**
 * Copy passed to the slate-4 chassis.
 *
 * Fourth time in two days that copy moved into props and went invisible to this
 * script — SendCut, PatternCard, and now three more shapes at once. Ninety-seven
 * reels were about to be generated through these, so the checks were written
 * before the reels were.
 *
 * Widths are the drawable span for each field, taken from shared/SlateFour.tsx.
 * Keep them in step with it.
 */
const SLATE4 = {
  // LivedEvidenceReel — panel is 900 at x=90 with 40px padding
  looks: { size: 34, weight: 500, track: 0, w: 820 },
  helps: { size: 34, weight: 500, track: 0, w: 820 },
  // InCommonReel rows
  cmLabel: { size: 46, weight: 800, track: -2, w: 810 },
  cmNote: { size: 32, weight: 500, track: 0, w: 810 },
  // BriefReel artefacts
  barLabel: { size: 30, weight: 500, track: 0, w: 810 },
  rowLabel: { size: 38, weight: 700, track: 0, w: 810 },
  rowNote: { size: 26, weight: 500, track: 0, w: 810 },
  step: { size: 36, weight: 500, track: 0, w: 764 },
  statCaption: { size: 34, weight: 500, track: 0, w: 810 },
  note: { size: 28, weight: 500, track: 0, w: 810 },
  ledgerItem: { size: 30, weight: 500, track: 0, w: 358 },
};

const slateFourCopy = (src) => {
  const problems = [];
  const check = (text, spec, where) => {
    const clean = cleanText(text);
    if (!clean) return;
    const w = textWidth(clean, spec.size, spec.weight, spec.track);
    if (w > spec.w) {
      problems.push({ text: clean, over: Math.round(w - spec.w), where, size: spec.size });
    }
  };
  const strings = (block) => [...block.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  const arrayProp = (tag, name) => {
    const m = tag.match(new RegExp(name + "=\\{\\[([\\s\\S]*?)\\]\\}"));
    return m ? m[1] : null;
  };

  for (const m of src.matchAll(/<LivedEvidenceReel\b([\s\S]*?)\n\s*\/>/g)) {
    for (const key of ["looks", "helps"]) {
      const block = arrayProp(m[1], key);
      if (block) for (const t of strings(block)) check(t, SLATE4[key], key);
    }
  }

  for (const m of src.matchAll(/<InCommonReel\b([\s\S]*?)\n\s*\/>/g)) {
    const block = arrayProp(m[1], "rows");
    if (!block) continue;
    for (const row of block.matchAll(/label:\s*"((?:[^"\\]|\\.)*)",\s*note:\s*"((?:[^"\\]|\\.)*)"/g)) {
      check(row[1], SLATE4.cmLabel, "row label");
      check(row[2], SLATE4.cmNote, "row note");
    }
  }

  for (const m of src.matchAll(/<BriefReel\b([\s\S]*?)\n\s*\/>/g)) {
    const art = m[1].match(/art=\{\{([\s\S]*?)\}\}\s*\n/);
    if (!art) continue;
    const body = art[1];
    const kind = body.match(/kind:\s*"(\w+)"/)?.[1];
    if (kind === "bars") {
      for (const b of body.matchAll(/label:\s*"((?:[^"\\]|\\.)*)",\s*pct:\s*(\d+)/g)) {
        check(`${b[1]} · ${b[2]}%`, SLATE4.barLabel, "bar label");
      }
    } else if (kind === "rows") {
      for (const r of body.matchAll(/label:\s*"((?:[^"\\]|\\.)*)",\s*note:\s*"((?:[^"\\]|\\.)*)"/g)) {
        check(r[1], SLATE4.rowLabel, "row label");
        check(r[2], SLATE4.rowNote, "row note");
      }
    } else if (kind === "steps") {
      const block = arrayProp(body, "items");
      if (block) for (const t of strings(block)) check(t, SLATE4.step, "step");
    } else if (kind === "stat") {
      const cap = body.match(/caption:\s*"((?:[^"\\]|\\.)*)"/);
      if (cap) check(cap[1], SLATE4.statCaption, "stat caption");
    } else if (kind === "ledger") {
      for (const key of ["leftItems", "rightItems"]) {
        const block = arrayProp(body, key);
        if (block) for (const t of strings(block)) check(t, SLATE4.ledgerItem, key);
      }
    }
    const note = body.match(/note:\s*"((?:[^"\\]|\\.)*)"/);
    if (note) check(note[1], SLATE4.note, "note");
  }
  return problems;
};

/**
 * Copy passed to the PatternCard device.
 *
 * Same blind spot as SendCut, same fix. The panel is 900 wide at x=90 with 40px
 * of padding, so a line has 820px and starts at x=130. Keep these in step with
 * shared/PatternCard.tsx.
 */
const patternCardCopy = (src) => {
  const problems = [];
  for (const m of src.matchAll(/<PatternCard\b([\s\S]*?)\/>/g)) {
    const block = m[1].match(/lines=\{\[([\s\S]*?)\]\}/);
    if (!block) continue;
    for (const q of block[1].matchAll(/"([^"]*)"/g)) {
      const text = cleanText(q[1]);
      if (!text) continue;
      const w = textWidth(text, 34, 500, 0);
      if (w > 820) problems.push({ text, over: Math.round(w - 820) });
    }
  }
  return problems;
};

/**
 * SVG text that runs off the side of the canvas.
 *
 * svgLabelFits only fires when a label sits inside a rect, so bare full-bleed
 * type — no card behind it — was invisible to this script. SC01's headline ran
 * 114px off the right edge and the audit passed clean. The send-cut tier is
 * built entirely from unparented text, so this check has to exist before that
 * tier grows past one reel.
 *
 * Same measurement model as everything else here: an estimate, tuned wide.
 */
const svgTextOnCanvas = (body) => {
  const problems = [];
  // Text inside a transformed <g> has its real position set by the translate,
  // not by its own x — S01 and Z02 both draw at x={0} inside a translate and
  // are perfectly fine. Resolving arbitrary transforms is out of scope, so
  // those groups are removed before scanning and simply go unchecked.
  // Not every scene draws on 0..1080. M02 uses viewBox="-135 20 1350 2400" to
  // give its figures room to lean past the edge, and judging its labels against
  // a 0..1080 frame reports a 1px overrun that does not exist.
  const vb = body.match(/viewBox="(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)"/);
  const minX = vb ? Number(vb[1]) : 0;
  const maxX = vb ? Number(vb[1]) + Number(vb[3]) : CANVAS_W;
  const flat = body.replace(/<g[^>]*transform=[\s\S]*?<\/g>/g, "");
  for (const m of flat.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) {
    const raw = m[0];
    const size = Number(raw.match(/fontSize=\{(\d+)\}/)?.[1] ?? NaN);
    const tx = Number(raw.match(/\bx=\{(-?[\d.]+)\}/)?.[1] ?? NaN);
    if (!Number.isFinite(size) || !Number.isFinite(tx)) continue;
    const literal = m[1].trim();
    // Interpolated content cannot be measured, same rule as elsewhere.
    if (!literal || /[{}]/.test(literal)) continue;
    const text = cleanText(literal);
    if (!text) continue;
    const weight = Number(raw.match(/fontWeight=\{(\d+)\}/)?.[1] ?? 400);
    const tracking = Number(raw.match(/letterSpacing=\{(-?[\d.]+)\}/)?.[1] ?? 0);
    const w = textWidth(text, size, weight, tracking);
    const anchor = /textAnchor="(middle|end)"/.exec(raw)?.[1];
    const x0 = anchor === "middle" ? tx - w / 2 : anchor === "end" ? tx - w : tx;
    const x1 = x0 + w;
    if (x1 > maxX) problems.push({ text, over: Math.round(x1 - maxX), side: "right", size });
    else if (x0 < minX) problems.push({ text, over: Math.round(minX - x0), side: "left", size });
  }
  return problems;
};

/**
 * SVG labels that do not fit the shape they sit in.
 *
 * The second recurring defect, distinct from text-on-text: a <text> inside a
 * pill or card whose string is wider than the <rect> behind it, so it runs out
 * the side. B02's "a parent who needs you" overflowed its 330px box, O03's "the
 * form with the reference number" ran under its own status flag, T01's lane
 * cards were 184px holding 15-character labels.
 *
 * Looks inside each <g> for a rect and the text drawn over it, and compares
 * measured string width against the rect. SVG text has no wrapping, so anything
 * that does not fit simply spills.
 */
const svgLabelFits = (body) => {
  const problems = [];
  const groups = [...body.matchAll(/<g[^>]*>([\s\S]*?)<\/g>/g)].map((m) => m[1]);
  // Templates render one <g> per item, so also scan the whole svg for the
  // single-rect-single-text shape used outside groups.
  for (const g of groups) {
    // x and width together, so we can ask whether the label is actually inside.
    const rects = [];
    for (const m of g.matchAll(/<rect[^>]*?\/>/gs)) {
      const r = m[0];
      const x = Number(r.match(/\bx=\{(-?[\d.]+)\}/)?.[1] ?? NaN);
      const w = Number(r.match(/\bwidth=\{(-?[\d.]+)\}/)?.[1] ?? NaN);
      const y = Number(r.match(/\by=\{(-?[\d.]+)\}/)?.[1] ?? NaN);
      const h = Number(r.match(/\bheight=\{(-?[\d.]+)\}/)?.[1] ?? NaN);
      if (Number.isFinite(x) && Number.isFinite(w)) rects.push({ x, w, y, h });
    }
    if (rects.length === 0) continue;
    const texts = [
      ...g.matchAll(
        /<text[^>]*fontSize=\{(\d+)\}[^>]*>([\s\S]*?)<\/text>/g,
      ),
    ];
    for (const t of texts) {
      const size = Number(t[1]);
      const raw = t[0];
      const weightM = raw.match(/fontWeight=\{(\d+)\}/);
      const weight = weightM ? Number(weightM[1]) : 400;
      // Skip interpolated content — we cannot measure {count} or {label}.
      const literal = t[2].trim();
      if (!literal || /[{}]/.test(literal)) continue;
      const text = cleanText(literal);
      if (!text) continue;
      const w = textWidth(text, size, weight, 0);
      const anchored = /textAnchor="middle"/.test(raw);
      const tx = Number(raw.match(/\bx=\{(-?[\d.]+)\}/)?.[1] ?? 0);
      const x0 = anchored ? tx - w / 2 : tx;
      const x1 = x0 + w;

      // Only rects big enough to be a label background, and only ones the text
      // actually sits within. Without this, a checkbox, a caret bar or an arrow
      // shaft in the same <g> gets treated as the label's container — which is
      // how "referred" was reported as spilling a 14px shape.
      // ...and only ones it sits within VERTICALLY. SC01's headline at y=840 was
      // otherwise measured against a card 240px below it, and reported as
      // spilling a box it is nowhere near.
      const ty = Number(raw.match(/\by=\{(-?[\d.]+)\}/)?.[1] ?? NaN);
      const box = rects
        .filter((r) => r.w >= size * 3)
        .filter((r) => x0 < r.x + r.w && x1 > r.x)
        .filter(
          (r) =>
            !Number.isFinite(ty) ||
            !Number.isFinite(r.y) ||
            !Number.isFinite(r.h) ||
            (ty >= r.y && ty <= r.y + r.h),
        )
        .sort((a, b) => b.w - a.w)[0];
      if (!box) continue;

      // 24px of breathing room, matching the padding these cards actually use.
      if (w > box.w - 24) {
        problems.push({ text, w: Math.round(w), box: box.w, size });
      }
    }
  }
  return problems;
};

/**
 * Roughly where the artefact starts. Most scenes draw into one full-bleed svg
 * with a 0 0 1080 1920 viewBox, so the smallest y in it is a fair proxy for the
 * top of the drawing. Reported as a warning only — plenty of reels legitimately
 * put text beside an artefact rather than above it.
 */
const artefactTop = (body) => {
  const svg = body.match(/<svg[\s\S]*?<\/svg>/);
  if (!svg) return undefined;
  if (!/viewBox="0 0 1080 1920"/.test(svg[0])) return undefined; // scaled viewBox, skip
  const ys = [...svg[0].matchAll(/\b(?:y|cy)=\{(-?[\d.]+)\}/g)].map((x) =>
    Number(x[1]),
  );
  const ts = [...svg[0].matchAll(/translate\([-\d.]+\s+(-?[\d.]+)\)/g)].map((x) =>
    Number(x[1]),
  );
  const all = [...ys, ...ts].filter((n) => n > 200); // ignore local coords
  return all.length ? Math.min(...all) : undefined;
};

// --- run ---------------------------------------------------------------------

const errorsOnly = process.argv.includes("--errors");
const DIRS = ["src/reels", "src/adhd/scenes", "src/adult", "src/gp", "src/reel", "src/ngo"];

const errors = [];
const warnings = [];

for (const dir of DIRS) {
  let files = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".tsx"));
  } catch {
    continue;
  }
  for (const file of files) {
    const src = readFileSync(join(dir, file), "utf8");
    for (const scene of scenesOf(src)) {
      const blocks = textBlocks(scene.body);
      const where = `${file} · ${scene.name}`;

      // text vs text — the bug that keeps shipping
      for (let i = 0; i < blocks.length; i++) {
        for (let j = i + 1; j < blocks.length; j++) {
          const a = blocks[i];
          const b = blocks[j];
          const overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          // Both axes. Films use side-by-side columns — TwoDoors puts its two
          // labels on the same baseline at x=92 and x=592 — and a vertical-only
          // test calls every one of those a collision.
          const across = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          if (overlap > 0 && across > 0 && coexist(a, b)) {
            errors.push(
              `${where}\n    "${a.name}" [${a.top}–${Math.round(a.bottom)}, ${a.lines} lines] ` +
                `overlaps "${b.name}" [${b.top}–${Math.round(b.bottom)}] by ${Math.round(overlap)}px`,
            );
          }
        }
      }

      // off the right of the canvas
      for (const b of blocks) {
        if (b.right > CANVAS_W) {
          errors.push(
            `${where}\n    "${b.name}" runs ~${Math.round(b.right - CANVAS_W)}px ` +
              `off the right of the frame at ${b.fontSize}px.`,
          );
        }
      }

      // off the bottom of the canvas
      for (const b of blocks) {
        if (b.bottom > CANVAS_H) {
          errors.push(
            `${where}\n    "${b.name}" runs ${Math.round(b.bottom - CANVAS_H)}px off the bottom ` +
              `(${b.lines} lines at ${b.fontSize}px)`,
          );
        }
      }

      // a Copy stack that has outgrown the space above the artefact
      for (const st of copyStacks(scene.body)) {
        if (st.bottom > ARTEFACT_TOP) {
          errors.push(
            `${where}\n    <Copy> stack runs to ${Math.round(st.bottom)}, past the artefact line ` +
              `at ${ARTEFACT_TOP} — ${st.parts.join(" + ")}. Cut a line or drop a size.`,
          );
        }
      }

      // labels wider than the shape behind them
      for (const p of svgLabelFits(scene.body)) {
        errors.push(
          `${where}\n    label "${p.text}" measures ~${p.w}px in a ${p.box}px shape ` +
            `at ${p.size}px — it will spill. Widen the shape or shorten the label.`,
        );
      }

      // copy handed to the slate-5 chassis
      for (const p of slateFiveCopy(scene.body)) {
        errors.push(
          `${where}\n    slate-5 ${p.where} "${p.text}" runs ~${p.over}px past its ` +
            `column at ${p.size}px — nothing in that chassis wraps.`,
        );
      }

      // copy handed to the slate-4 chassis
      for (const p of slateFourCopy(scene.body)) {
        errors.push(
          `${where}\n    slate-4 ${p.where} "${p.text}" overruns by ~${p.over}px ` +
            `at ${p.size}px.`,
        );
      }

      // copy handed to the PatternCard device
      for (const p of patternCardCopy(scene.body)) {
        errors.push(
          `${where}\n    PatternCard line "${p.text}" overruns the panel by ` +
            `~${p.over}px at 34px.`,
        );
      }

      // copy handed to the SendCut chassis, which draws it out of reach
      for (const p of sendCutCopy(scene.body)) {
        errors.push(
          `${where}\n    SendCut copy "${p.text}" runs ~${p.over}px past the right ` +
            `margin at ${p.size}px.`,
        );
      }

      // bare svg text running off the side of the frame
      for (const p of svgTextOnCanvas(scene.body)) {
        errors.push(
          `${where}\n    "${p.text}" runs ~${p.over}px off the ${p.side} of the frame ` +
            `at ${p.size}px — no shape behind it to catch it.`,
        );
      }

      // text sitting on the artefact
      const art = artefactTop(scene.body);
      if (art !== undefined) {
        for (const b of blocks) {
          if (b.bottom > art + 8 && b.top < art) {
            warnings.push(
              `${where}\n    "${b.name}" ends at ${Math.round(b.bottom)}, artefact starts ~${art}`,
            );
          }
        }
      }
    }
  }
}

if (errors.length) {
  console.log(`layout audit: ${errors.length} collision(s)\n`);
  for (const e of errors) console.log("  " + e + "\n");
} else {
  console.log("layout audit: no text collisions and nothing off-canvas");
}

if (!errorsOnly) {
  if (warnings.length) {
    console.log(`\n${warnings.length} block(s) reaching into the artefact — check these by eye:\n`);
    for (const w of warnings) console.log("  " + w + "\n");
  }
  console.log(
    "\nWrap is estimated from an Inter advance-width model tuned slightly wide, so\n" +
      "it errs toward false positives. A flagged block that renders fine costs one\n" +
      "still; an unflagged collision ships.",
  );
}

process.exit(errors.length ? 1 : 0);
