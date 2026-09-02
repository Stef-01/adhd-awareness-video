import { AbsoluteFill, useCurrentFrame } from "remotion";
import { grotesk, slab } from "../../adhd/fonts";
import { T } from "../../theme";

/**
 * The native carousel chassis. Series CX.
 *
 * ONE FRAME IS ONE SLIDE. A deck is a Remotion composition whose
 * durationInFrames equals its slide count, and `useCurrentFrame()` is the slide
 * index. Nothing animates, because nothing can — the output is stills. That is
 * also why this file contains no interpolation at all: a carousel that depends
 * on motion is a reel that has been misfiled.
 *
 * 1080 × 1350, NOT 1080 × 1920. Four-by-five is the tallest aspect Instagram
 * will give a carousel, and 9:16 gets centre-cropped to a square in the grid.
 * Every reel in this project is 9:16 and every one of these is 4:5, and mixing
 * them is the fastest way to make the set look accidental. See
 * docs/adhdme-carousel-slate.md.
 *
 * THE RULES THIS ENFORCES, from that document:
 *
 *  C3 · content slides are numbered. The number is furniture, not a decision.
 *  C4 · a pattern slide carries BOTH boxes. There is no prop for one.
 *  C7 · running head and NN / M on every slide, so the deck reads as reference
 *       material rather than as a post. That is what gets saved.
 *  C8 · no slide is a spacer. There is no "spacer" kind, deliberately —
 *       Instagram re-serves the deck to anybody who did not reach the end, so
 *       any slide can be somebody's first impression of it.
 * C10 · body copy starts at 40px, not the reel library's 34. A carousel is read
 *       at about a third of final size in a feed before anyone taps it, and
 *       reel-sized body text disappears at that scale.
 *
 * THE LAST SLIDE IS ALWAYS `close`. Two clauses where the second removes blame,
 * then one instruction. Same rule as Series CM and for the same reason.
 */

export const CANVAS = { width: 1080, height: 1350 } as const;

const GUTTER = 84;
const WIDTH = CANVAS.width - GUTTER * 2;
const HEAD_Y = 78;
const BODY_TOP = 210;

/** Rule C10. Every size here is up on the reel equivalent. */
export const SIZE = {
  hook: 92,
  hookSub: 44,
  title: 62,
  body: 40,
  panel: 38,
  label: 26,
  source: 28,
  stat: 150,
} as const;

export type Slide =
  | { kind: "hook"; head: string; sub?: string }
  | { kind: "mechanism"; title: string; body: string; note?: string }
  | {
      kind: "pattern";
      n: number;
      title: string;
      body: string;
      looks: string[];
      helps: string[];
    }
  | { kind: "list"; title: string; body?: string; items: string[] }
  | { kind: "stat"; value: string; title: string; body: string }
  | { kind: "claim"; claim: string; verdict: string; body: string; source: string }
  | { kind: "close"; first: string; second: string; instruction: string };

/**
 * Wrap by measured width, not by counting characters.
 *
 * This used to be `floor(width / (size * 0.48))` characters per line, and the
 * average was fine — panel text measures 0.487 against real renders. The
 * average is not the problem. A line of forty-seven ordinary lowercase
 * characters fits; forty-seven characters of "86% of respondents were female.
 * 80% had ADHD themselves. 45% were from New South Wales" does not, because
 * digits, per-cent signs and capitals are all far wider than the mean.
 *
 * CX24's slide nine had a body line reaching x=1079 on a 1080px canvas — right
 * off the edge — while the character count said it was comfortably inside.
 *
 * The advance table is the one from scripts/layout-audit.mjs, calibrated there
 * against fifteen strings measured off real renders with Pillow. Keep the two
 * in step: scripts/carousel-audit.mjs mirrors this function, and if the three
 * ever disagree the audit is measuring a layout that does not exist.
 */
const NARROW = new Set("iljtfrI().,;:'\"!|[]{}");
const WIDE = new Set("mwMW@%");
const CAPS = new Set("ABCDEFGHJKLNOPQRSTUVXYZ0123456789");

const advance = (ch: string, weight: number) => {
  const w = weight >= 500 ? 1.045 : 1.0;
  if (ch === " ") return 0.26 * w;
  if (NARROW.has(ch)) return 0.31 * w;
  if (WIDE.has(ch)) return 0.86 * w;
  if (CAPS.has(ch)) return 0.62 * w;
  return 0.545 * w;
};

const textWidth = (str: string, size: number, weight: number, tracking = 0) =>
  [...str].reduce((acc, ch) => acc + advance(ch, weight) * size + tracking, 0);

const wrap = (text: string, size: number, weight: number, width: number) => {
  const out: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const candidate = line ? line + " " + word : word;
    if (line && textWidth(candidate, size, weight) > width) {
      out.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) out.push(line);
  return out;
};

const Lines: React.FC<{
  text: string;
  y: number;
  size: number;
  weight: number;
  fill: string;
  tracking?: number;
  lh?: number;
  width?: number;
}> = ({ text, y, size, weight, fill, tracking = 0, lh = 1.16, width = WIDTH }) => (
  <>
    {wrap(text, size, weight, width).map((line, i) => (
      <text
        key={line + i}
        x={GUTTER}
        y={y + i * size * lh}
        fontFamily={grotesk}
        fontWeight={weight}
        fontSize={size}
        letterSpacing={tracking}
        fill={fill}
      >
        {line}
      </text>
    ))}
  </>
);

const linesOf = (text: string, size: number, weight: number, width = WIDTH) =>
  wrap(text, size, weight, width).length;

/** The ✗ / ✓ pair. Rule C4 — both, on one slide, or the device does nothing. */
const Panel: React.FC<{ kind: "looks" | "helps"; lines: string[]; y: number }> = ({
  kind,
  lines,
  y,
}) => {
  const looks = kind === "looks";
  const h = 96 + lines.length * 54;
  return (
    <>
      <rect
        x={GUTTER}
        y={y}
        width={WIDTH}
        height={h}
        rx={14}
        fill={looks ? T.emberWash : T.sageWash}
        stroke={looks ? T.ember : T.sageDeep}
        strokeWidth={3}
      />
      <text
        x={GUTTER + 34}
        y={y + 56}
        fontFamily={grotesk}
        fontWeight={700}
        fontSize={SIZE.label}
        letterSpacing={3}
        fill={looks ? T.ember : T.sageDeep}
      >
        {looks ? "✗  WHAT THIS LOOKS LIKE" : "✓  WHAT HELPS"}
      </text>
      {lines.map((l, i) => (
        <text
          key={l}
          x={GUTTER + 34}
          y={y + 116 + i * 54}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={SIZE.panel}
          fill={looks ? T.deep : T.sageDeep}
        >
          {l}
        </text>
      ))}
    </>
  );
};

const panelHeight = (lines: string[]) => 96 + lines.length * 54;

const Body: React.FC<{ slide: Slide }> = ({ slide }) => {
  switch (slide.kind) {
    case "hook": {
      const n = linesOf(slide.head, SIZE.hook, 800);
      const top = slide.sub ? 430 : 520;
      return (
        <>
          <Lines text={slide.head} y={top} size={SIZE.hook} weight={800} tracking={-4} lh={1.02} fill={T.ink} />
          {slide.sub ? (
            <Lines
              text={slide.sub}
              y={top + n * SIZE.hook * 1.02 + 70}
              size={SIZE.hookSub}
              weight={500}
              fill={T.muted}
            />
          ) : null}
        </>
      );
    }
    case "mechanism": {
      const n = linesOf(slide.title, SIZE.title, 800);
      const bodyY = BODY_TOP + n * SIZE.title * 1.06 + 54;
      const bn = linesOf(slide.body, SIZE.body, 500);
      return (
        <>
          <Lines text={slide.title} y={BODY_TOP} size={SIZE.title} weight={800} tracking={-2} lh={1.06} fill={T.ink} />
          <Lines text={slide.body} y={bodyY} size={SIZE.body} weight={500} lh={1.34} fill={T.slate} />
          {slide.note ? (
            <>
              <rect x={GUTTER} y={bodyY + bn * SIZE.body * 1.34 + 40} width={WIDTH} height={4} rx={2} fill={T.line} />
              <Lines
                text={slide.note}
                y={bodyY + bn * SIZE.body * 1.34 + 110}
                size={SIZE.source}
                weight={500}
                fill={T.muted}
              />
            </>
          ) : null}
        </>
      );
    }
    case "pattern": {
      const n = linesOf(slide.title, SIZE.title, 800);
      const bodyY = BODY_TOP + n * SIZE.title * 1.06 + 46;
      const bn = linesOf(slide.body, SIZE.body, 500);
      const looksY = bodyY + bn * SIZE.body * 1.3 + 54;
      return (
        <>
          <text
            x={GUTTER}
            y={BODY_TOP - 62}
            fontFamily={slab}
            fontWeight={700}
            fontSize={40}
            fill={T.ember}
          >
            {String(slide.n).padStart(2, "0")}
          </text>
          <Lines text={slide.title} y={BODY_TOP} size={SIZE.title} weight={800} tracking={-2} lh={1.06} fill={T.ink} />
          <Lines text={slide.body} y={bodyY} size={SIZE.body} weight={500} lh={1.3} fill={T.slate} />
          <Panel kind="looks" lines={slide.looks} y={looksY} />
          <Panel kind="helps" lines={slide.helps} y={looksY + panelHeight(slide.looks) + 28} />
        </>
      );
    }
    case "list": {
      const n = linesOf(slide.title, SIZE.title, 800);
      let y = BODY_TOP + n * SIZE.title * 1.06 + 46;
      if (slide.body) y += linesOf(slide.body, SIZE.body, 500) * SIZE.body * 1.3 + 40;
      return (
        <>
          <Lines text={slide.title} y={BODY_TOP} size={SIZE.title} weight={800} tracking={-2} lh={1.06} fill={T.ink} />
          {slide.body ? (
            <Lines
              text={slide.body}
              y={BODY_TOP + n * SIZE.title * 1.06 + 46}
              size={SIZE.body}
              weight={500}
              lh={1.3}
              fill={T.slate}
            />
          ) : null}
          {slide.items.map((item, i) => (
            <g key={item}>
              <rect x={GUTTER} y={y + i * 88 - 34} width={8} height={46} rx={4} fill={T.ember} />
              <text
                x={GUTTER + 42}
                y={y + i * 88}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={SIZE.body}
                fill={T.ink}
              >
                {item}
              </text>
            </g>
          ))}
        </>
      );
    }
    case "stat":
      return (
        <>
          <text x={GUTTER} y={470} fontFamily={slab} fontWeight={700} fontSize={SIZE.stat} fill={T.ember}>
            {slide.value}
          </text>
          <Lines text={slide.title} y={580} size={SIZE.title} weight={800} tracking={-2} lh={1.06} fill={T.ink} />
          <Lines
            text={slide.body}
            y={580 + linesOf(slide.title, SIZE.title, 800) * SIZE.title * 1.06 + 46}
            size={SIZE.body}
            weight={500}
            lh={1.3}
            fill={T.slate}
          />
        </>
      );
    case "claim": {
      const n = linesOf(slide.claim, SIZE.title, 800);
      const vy = BODY_TOP + n * SIZE.title * 1.06 + 58;
      return (
        <>
          <Lines
            text={`“${slide.claim}”`}
            y={BODY_TOP}
            size={SIZE.title}
            weight={800}
            tracking={-2}
            lh={1.06}
            fill={T.slate}
          />
          <rect x={GUTTER} y={vy - 46} width={WIDTH} height={4} rx={2} fill={T.ember} />
          <Lines text={slide.verdict} y={vy + 34} size={SIZE.title} weight={800} tracking={-2} lh={1.06} fill={T.ink} />
          <Lines
            text={slide.body}
            y={vy + 34 + linesOf(slide.verdict, SIZE.title, 800) * SIZE.title * 1.06 + 44}
            size={SIZE.body}
            weight={500}
            lh={1.3}
            fill={T.slate}
          />
          {/* Wrapped, not raw. A raw <text> here ran the citation straight off
              the right edge on four decks and nothing said so. */}
          <Lines
            text={slide.source}
            y={CANVAS.height - 170}
            size={SIZE.source}
            weight={500}
            fill={T.muted}
          />
        </>
      );
    }
    case "close":
      return (
        <>
          <Lines text={slide.first} y={430} size={SIZE.hookSub} weight={500} fill={T.band} />
          <Lines
            text={slide.second}
            y={430 + linesOf(slide.first, SIZE.hookSub, 500) * SIZE.hookSub * 1.16 + 60}
            size={SIZE.hook}
            weight={800}
            tracking={-4}
            lh={1.02}
            fill={T.paper}
          />
          {/* Same bug, same fix. "Send this to whoever books the awareness
              budget" was being cut off mid-word on the last slide of CX24. */}
          <Lines
            text={slide.instruction}
            y={CANVAS.height - 230}
            size={SIZE.hookSub}
            weight={700}
            fill={T.band}
          />
        </>
      );
  }
};

export const CarouselDeck: React.FC<{
  /** The running head. Same on every slide — it is what makes it a document. */
  running: string;
  slides: Slide[];
}> = ({ running, slides }) => {
  const i = Math.min(useCurrentFrame(), slides.length - 1);
  const slide = slides[i];
  const dark = slide.kind === "close";
  const ground = dark ? T.ink : T.stone;
  const furniture = dark ? T.grey : T.grey;

  return (
    <AbsoluteFill name={`Slide ${i + 1}`} style={{ backgroundColor: ground }}>
      <svg
        viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* C7. Furniture on every slide, including the first and the last. */}
        <text
          x={GUTTER}
          y={HEAD_Y}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={24}
          letterSpacing={3}
          fill={furniture}
        >
          {running.toUpperCase()}
        </text>
        <text
          x={CANVAS.width - GUTTER}
          y={HEAD_Y}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={24}
          fill={furniture}
        >
          {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </text>
        <rect x={GUTTER} y={HEAD_Y + 26} width={WIDTH} height={3} rx={1.5} fill={dark ? T.panel : T.line} />

        <Body slide={slide} />

        <text
          x={GUTTER}
          y={CANVAS.height - 66}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={26}
          letterSpacing={2}
          fill={dark ? T.band : T.bronze}
        >
          ADHDME.AU
        </text>
      </svg>
    </AbsoluteFill>
  );
};
