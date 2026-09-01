import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y07 — a prosthetic, not a party trick.
 *
 * A messy paragraph, the kind people actually type, and then it resolves into a
 * numbered list of physical actions. Every word in the list was already in the
 * paragraph: the keepers fly to their slots, and the eight words that were
 * doing no work fall out of the bottom of the frame. Watching the noise drop
 * out is the satisfying part and it is one motion repeated.
 *
 * IT IS STACKED, NOT SPLIT. The brief has the mess on the left and the list on
 * the right, which is a landscape composition. In 9:16 that gives each side
 * about 400px and the paragraph wraps to seven lines of unreadable type.
 * Vertically, the words migrate *downward* out of the message and into the
 * reply, which is also the direction a chat window actually reads.
 *
 * THE WORD WIDTHS ARE ESTIMATED WIDE. Both layouts are computed at module scope
 * from a character-count model, so a narrow estimate would overlap words. It
 * errs loose: the spacing is slightly airy and nothing collides.
 *
 * DO NOT SAY, from the slate: any neuroscience claim about AI. The "brain
 * engagement" study circulating in ADHD spaces is small and not about ADHD, and
 * nothing here goes near it.
 *
 * FOR THE CAPTION, and these are the reason this reel exists at all: there are
 * ZERO outcome studies; it fabricates, so never use it for clinical facts;
 * default outputs land at grade-12+ reading level; disabled users in the CHI
 * focus groups described using it out of necessity despite active distrust; and
 * if it writes all your emails, your workplace never learns what accommodation
 * you actually need.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** slot 0 falls away. 1–3 are the rows of the list. */
const SRC: [string, number][] = [
  ["ok", 0],
  ["so", 0],
  ["i", 0],
  ["need", 0],
  ["to", 0],
  ["find", 1],
  ["the", 1],
  ["rego", 1],
  ["letter", 1],
  ["and", 0],
  ["then", 0],
  ["open", 2],
  ["the", 2],
  ["form", 2],
  ["and", 0],
  ["fill", 3],
  ["in", 3],
  ["the", 3],
  ["first", 3],
  ["bit", 3],
];

/**
 * Advance-width model for Inter at 40px. The first pass used 20.5 per character
 * — 0.51em — which is right for regular text and far too tight for the bold the
 * landed words are set in: "rego" and "letter" printed on top of each other.
 * 25 is 0.62em, which errs loose and cannot collide.
 */
const CH = 25;
const SP = 14;
const wOf = (s: string) => s.length * CH;

const SRC_X = 152;
const SRC_TOP = 1136;
const SRC_LEAD = 58;
const SRC_MAX = 800;
const ROW_X = 250;
const ROW_TOP = 1440;
const ROW_LEAD = 118;

type Word = { word: string; slot: number; sx: number; sy: number; tx: number; ty: number; order: number };

const WORDS: Word[] = (() => {
  const out: Word[] = [];
  let x = SRC_X;
  let line = 0;
  const pen = [0, 0, 0];
  let order = 0;
  for (const [word, slot] of SRC) {
    const w = wOf(word);
    if (x + w > SRC_X + SRC_MAX) {
      line += 1;
      x = SRC_X;
    }
    let tx = 0;
    let ty = 0;
    let o = -1;
    if (slot > 0) {
      const r = slot - 1;
      tx = ROW_X + pen[r];
      ty = ROW_TOP + r * ROW_LEAD;
      pen[r] += w + SP;
      o = order;
      order += 1;
    }
    out.push({ word, slot, sx: x, sy: SRC_TOP + line * SRC_LEAD, tx, ty, order: o });
    x += w + SP;
  }
  return out;
})();

const FALL_AT = 90;
const FALL_STEP = 5;
const FALL_OVER = 60;
const MOVE_AT = 210;
const MOVE_STEP = 11;
const MOVE_OVER = 46;

const TheMess: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);
  // Not until the last keeper has actually left. Fading the bubble at 214 left
  // the last three words hanging in mid-air over nothing.
  const emptied = smooth((frame - 386) / 50);
  const filled = smooth((frame - 208) / 40);

  return (
    <AbsoluteFill name="The mess" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect
          x={120}
          y={1060}
          width={840}
          height={252}
          rx={22}
          fill={T.sPaper}
          opacity={up * (1 - emptied)}
        />
        <rect
          x={120}
          y={1368}
          width={840}
          height={400}
          rx={22}
          fill={T.paper}
          stroke={T.line}
          strokeWidth={3}
          opacity={up * filled}
        />

        {[1, 2, 3].map((n) => (
          <text
            key={n}
            x={160}
            y={ROW_TOP + (n - 1) * ROW_LEAD}
            fontFamily={slab}
            fontWeight={700}
            fontSize={44}
            fill={T.bronze}
            opacity={up * filled}
          >
            {n}.
          </text>
        ))}

        {WORDS.map((w, i) => {
          if (w.slot === 0) {
            const t = Math.min(1, Math.max(0, (frame - FALL_AT - i * FALL_STEP) / FALL_OVER));
            return (
              <text
                key={`${i}-${w.word}`}
                x={w.sx}
                y={w.sy + t * t * 660}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={40}
                fill={T.grey}
                opacity={up * (1 - t)}
              >
                {w.word}
              </text>
            );
          }
          const t = EASE(
            Math.min(1, Math.max(0, (frame - MOVE_AT - w.order * MOVE_STEP) / MOVE_OVER)),
          );
          return (
            <text
              key={`${i}-${w.word}`}
              x={w.sx + (w.tx - w.sx) * t}
              y={w.sy + (w.ty - w.sy) * t}
              fontFamily={grotesk}
              fontWeight={t > 0.5 ? 700 : 500}
              fontSize={40}
              fill={t > 0.5 ? T.ink : T.slate}
              opacity={up}
            >
              {w.word}
            </text>
          );
        })}
      </svg>

      <Copy>
        <Beat color={T.ink} size={80}>
          The most useful thing AI does for ADHD is not writing. It is starting.
        </Beat>
        <Sub at={356} color={T.bronze}>
          A seven-day diary study of 13 Australian adults with ADHD.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const Decompose: React.FC = () => (
  <AbsoluteFill name="Decompose" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Ask it to decompose the work, not to do the work.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Steps where each one is a single physical action under ten minutes. Then
        ask which to do first, and do that one.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y07Prosthetic: React.FC = () => (
  <AbsoluteFill name="Y07 A prosthetic, not a party trick" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={360} name="The mess">
        <TheMess />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Decompose">
        <Decompose />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y07"
          line="Same category as glasses."
          signature="There are zero outcome studies. This is people describing their experience — real data about experience, and none about effectiveness."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
