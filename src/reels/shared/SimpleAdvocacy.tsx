import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { T } from "../../theme";
import { useReelFrame } from "./tempo";

/**
 * The slate-5 chassis. Series SA — simple advocacy, built to travel.
 *
 * Five mechanics, five kinds, one file. See docs/adhdme-reel-slate-5.md for the
 * research each one comes from.
 *
 *   pasteable  the exact words, held still, with an instruction to copy them
 *   nominate   a NUMBER of people to send to, and a reason
 *   ranked     a list somebody can argue with, plus the one we are least sure of
 *   ticker     one number, and nothing else
 *   oneliner   one sentence that contradicts something, in eight seconds
 *
 * NO END CARD, and no TransitionSeries. These are 8 to 15 seconds. The standard
 * 190-frame end card would be most of one, and Series SC already established
 * that a short reel carries its brand on a source line instead.
 *
 * ALL TIMING IS IN REEL FRAMES. useReelFrame multiplies by 1/0.7, so a 240-frame
 * composition runs 0..343 in the space these constants live in. Confusing the
 * two is the single easiest mistake in this codebase.
 *
 * WHY `pasteable` HOLDS STILL, and why that is a feature rather than laziness.
 * The mechanic only works if a viewer can screenshot the frame or type it out,
 * and both need the text to sit there unmoving and unobstructed. Nothing else in
 * this library holds text still for four seconds. If a future edit animates
 * anything over that block, the reel stops doing the only job it has.
 *
 * WHY `ticker` DOES NOT COUNT UP. Counting from zero is a retention device and
 * it spends the first three seconds, which is the window the research says
 * decides distribution. The number is in its final form at frame 0 and the
 * context arrives underneath it.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** 8s · 10s · 12s · 14s, in composition frames. */
export const SA_FRAMES = { s8: 240, s10: 300, s12: 360, s14: 420 } as const;
export type SaLength = keyof typeof SA_FRAMES;

/** Reel frames. A 240-frame composition ends at 343 of these. */
const FADE = { s8: { from: 300, over: 40 }, s10: { from: 385, over: 45 },
               s12: { from: 460, over: 50 }, s14: { from: 545, over: 55 } } as const;

const Shell: React.FC<{
  name: string;
  length: SaLength;
  children: (out: number) => React.ReactNode;
  ground?: string;
}> = ({ name, length, children, ground = T.stone }) => {
  const frame = useReelFrame();
  const f = FADE[length];
  // One value closes the reel back to its own first frame, so it loops.
  const out = 1 - smooth((frame - f.from) / f.over);
  return (
    <AbsoluteFill name={name} style={{ backgroundColor: ground }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {children(out)}
      </svg>
    </AbsoluteFill>
  );
};

const Source: React.FC<{ text: string; y?: number; opacity: number; fill?: string }> = ({
  text,
  y = 1760,
  opacity,
  fill = T.muted,
}) => (
  <text
    x={90}
    y={y}
    fontFamily={grotesk}
    fontWeight={500}
    fontSize={27}
    fill={fill}
    opacity={opacity}
  >
    {text}
  </text>
);

const Send: React.FC<{ text: string; y?: number; opacity: number; fill?: string }> = ({
  text,
  y = 1670,
  opacity,
  fill = T.bronze,
}) => (
  <text
    x={90}
    y={y}
    fontFamily={grotesk}
    fontWeight={700}
    fontSize={46}
    fill={fill}
    opacity={opacity}
  >
    {text}
  </text>
);

// ── pasteable ────────────────────────────────────────────────────────────────

export const Pasteable: React.FC<{
  name: string;
  length?: SaLength;
  /** What the block is for. Legible at frame 0. One entry per line — these are
   * raw <text> elements and nothing here wraps, deliberately, so the author
   * owns the line breaks the way SC01 and every other short reel does. */
  headline: string[];
  /** The words themselves. Each string is one line, and it does not wrap. */
  lines: string[];
  source: string;
  send: string;
}> = ({ name, length = "s14", headline, lines, source, send }) => {
  const frame = useReelFrame();
  const card = smooth((frame - 26) / 20);
  // The instruction arrives once, and then nothing else moves. See the header.
  const instr = smooth((frame - 150) / 22);
  const h = 130 + lines.length * 78;
  return (
    <Shell name={name} length={length}>
      {(out) => (
        <>
          {headline.map((line, i) => (
            <text
              key={line}
              x={90}
              y={330 + i * 92}
              fontFamily={grotesk}
              fontWeight={800}
              fontSize={78}
              letterSpacing={-3}
              fill={T.ink}
            >
              {line}
            </text>
          ))}
          <g opacity={out}>
            <g opacity={card}>
              <rect x={90} y={560} width={900} height={h} rx={16} fill={T.paper} stroke={T.ember} strokeWidth={4} />
              {lines.map((l, i) => (
                <text
                  key={l}
                  x={132}
                  y={648 + i * 78}
                  fontFamily={grotesk}
                  fontWeight={500}
                  fontSize={42}
                  fill={T.ink}
                >
                  {l}
                </text>
              ))}
            </g>
            <text
              x={90}
              y={560 + h + 82}
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={40}
              letterSpacing={2}
              fill={T.ember}
              opacity={instr}
            >
              SCREENSHOT THIS
            </text>
            {/* Sits under the instruction rather than at the page foot — a
                480px hole between the two read as an unfinished layout. */}
            <Send text={send} opacity={smooth((frame - 210) / 22)} y={560 + h + 220} />
            <Source text={source} opacity={smooth((frame - 230) / 22)} y={560 + h + 300} />
          </g>
        </>
      )}
    </Shell>
  );
};

// ── nominate ─────────────────────────────────────────────────────────────────

export const Nominate: React.FC<{
  name: string;
  length?: SaLength;
  headline: string[];
  /** The reason. Without one this is a chain letter. One entry per line —
   * 44px in a 900px column is about 36 characters and a reason worth giving is
   * usually longer than that. */
  reason: string[];
  source: string;
  send: string;
}> = ({ name, length = "s12", headline, reason, source, send }) => {
  const frame = useReelFrame();
  return (
    <Shell name={name} length={length}>
      {(out) => (
        <>
          {headline.map((line, i) => (
            <text
              key={line}
              x={90}
              y={560 + i * 104}
              fontFamily={grotesk}
              fontWeight={800}
              fontSize={92}
              letterSpacing={-4}
              fill={T.ink}
            >
              {line}
            </text>
          ))}
          <g opacity={out}>
            {reason.map((line, i) => (
              <text
                key={line}
                x={90}
                y={560 + headline.length * 104 + 60 + i * 58}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={44}
                fill={T.slate}
                opacity={smooth((frame - 40) / 20)}
              >
                {line}
              </text>
            ))}
            <Send text={send} opacity={smooth((frame - 190) / 22)} y={1600} />
            <Source text={source} opacity={smooth((frame - 215) / 22)} y={1690} />
          </g>
        </>
      )}
    </Shell>
  );
};

// ── ranked ───────────────────────────────────────────────────────────────────

export const Ranked: React.FC<{
  name: string;
  length?: SaLength;
  headline: string[];
  /** In order. The chassis numbers them, so do not number them yourself. */
  items: string[];
  /** The one we are least sure about. Required — it is what makes it honest. */
  leastSure: string;
  source: string;
  send: string;
}> = ({ name, length = "s14", headline, items, leastSure, source, send }) => {
  const frame = useReelFrame();
  return (
    <Shell name={name} length={length}>
      {(out) => (
        <>
          {headline.map((line, i) => (
            <text
              key={line}
              x={90}
              y={300 + i * 82}
              fontFamily={grotesk}
              fontWeight={800}
              fontSize={72}
              letterSpacing={-3}
              fill={T.ink}
            >
              {line}
            </text>
          ))}
          <g opacity={out}>
            {items.map((item, i) => (
              <g key={item} opacity={smooth((frame - (60 + i * 34)) / 20)}>
                <text
                  x={90}
                  y={300 + headline.length * 82 + 90 + i * 104}
                  fontFamily={slab}
                  fontWeight={700}
                  fontSize={44}
                  fill={i === 0 ? T.ember : T.axis}
                >
                  {i + 1}
                </text>
                <text
                  x={168}
                  y={300 + headline.length * 82 + 90 + i * 104}
                  fontFamily={grotesk}
                  fontWeight={i === 0 ? 700 : 500}
                  fontSize={44}
                  fill={T.ink}
                >
                  {item}
                </text>
              </g>
            ))}
            <text
              x={90}
              y={300 + headline.length * 82 + 90 + items.length * 104 + 50}
              fontFamily={grotesk}
              fontWeight={500}
              fontSize={34}
              fill={T.muted}
              opacity={smooth((frame - 300) / 24)}
            >
              {leastSure}
            </text>
            <Send text={send} opacity={smooth((frame - 350) / 22)} />
            <Source text={source} opacity={smooth((frame - 370) / 22)} />
          </g>
        </>
      )}
    </Shell>
  );
};

// ── ticker ───────────────────────────────────────────────────────────────────

export const Ticker: React.FC<{
  name: string;
  length?: SaLength;
  /** Final form at frame 0. It does not count up — see the header. */
  value: string;
  unit: string;
  context: string;
  source: string;
  send: string;
}> = ({ name, length = "s10", value, unit, context, source, send }) => {
  const frame = useReelFrame();
  const size = value.length > 5 ? 210 : value.length > 3 ? 280 : 360;
  return (
    <Shell name={name} length={length} ground={T.ink}>
      {(out) => (
        <>
          <text x={90} y={720} fontFamily={slab} fontWeight={700} fontSize={size} fill={T.band}>
            {value}
          </text>
          <g opacity={out}>
            <text
              x={90}
              y={830}
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={52}
              letterSpacing={-1}
              fill={T.paper}
              opacity={smooth((frame - 30) / 18)}
            >
              {unit}
            </text>
            <text
              x={90}
              y={960}
              fontFamily={grotesk}
              fontWeight={500}
              fontSize={42}
              fill={T.axis}
              opacity={smooth((frame - 80) / 22)}
            >
              {context}
            </text>
            <Send text={send} opacity={smooth((frame - 170) / 22)} y={1620} fill={T.band} />
            <Source text={source} opacity={smooth((frame - 195) / 22)} y={1710} fill={T.grey} />
          </g>
        </>
      )}
    </Shell>
  );
};

// ── oneliner ─────────────────────────────────────────────────────────────────

export const OneLiner: React.FC<{
  name: string;
  /** Legible at frame 0. One sentence. Eight seconds. Nothing else. */
  sentence: string[];
  source: string;
  send: string;
}> = ({ name, sentence, source, send }) => {
  const frame = useReelFrame();
  const rule = interpolate(frame, [18, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  return (
    <Shell name={name} length="s8">
      {(out) => (
        <>
          {sentence.map((line, i) => (
            <text
              key={line}
              x={90}
              y={740 + i * 104}
              fontFamily={grotesk}
              fontWeight={800}
              fontSize={92}
              letterSpacing={-4}
              fill={T.ink}
            >
              {line}
            </text>
          ))}
          <g opacity={out}>
            <rect
              x={90}
              y={740 + sentence.length * 104 - 34}
              width={380 * rule}
              height={10}
              rx={5}
              fill={T.ember}
            />
            <Send text={send} opacity={smooth((frame - 120) / 20)} y={1560} />
            <Source text={source} opacity={smooth((frame - 145) / 20)} y={1650} />
          </g>
        </>
      )}
    </Shell>
  );
};
