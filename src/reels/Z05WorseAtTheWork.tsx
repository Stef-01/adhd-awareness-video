import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Z05 — it made them worse at the work.
 *
 * One document, two metrics. The word count is the thing everyone measures and
 * it climbs fast, which is genuinely satisfying to watch. The quality mark has
 * been sitting beside it, unremarked, the whole time. Halfway through, it drops
 * one letter — while the count is still going up.
 *
 * WHY THE COUNT NEVER LANDS ON A NUMBER. It is cut off mid-climb by the
 * transition, deliberately. A count that settles on 2,847 reads as a finding,
 * and it is not one — it is a prop. L03 had to have its marks unlabelled for
 * the same reason. Nothing on this card is a statistic; every figure in the
 * reel is in the copy, where it can be sourced.
 *
 * WHY NOTHING POINTS AT THE GRADE. No colour change, no flash, no line of copy
 * saying look. The count is the hot colour because the count is what gets
 * watched; the grade is ink and quiet, and the only thing that announces it is
 * that it moves. Pointing at it would break the premise.
 *
 * ⚕ Clinical sign-off before publishing. Review when the next NDSHS wave lands.
 *
 * DO NOT SAY, from the slate: anything that reads as instruction about use. No
 * dose, no drug name, no route, no "students take it to". Taking someone else's
 * S8 prescription is a criminal offence in every Australian jurisdiction and
 * the reel has no business making it sound like a technique.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const CARD = { x: 110, y: 990, w: 860, h: 780 };
const IN = 158;
const OUT = 922;

/**
 * Eleven lines of a thing being written. Ragged, so it reads as prose — and
 * none wider than OUT - IN (764), which the first pass got wrong: the long ones
 * ran to the card's own edge and printed off the text column.
 */
const LINES = [742, 764, 705, 758, 650, 764, 720, 756, 682, 748, 486];
const WRITE_AT = 40;
const WRITE_STEP = 36;
const WRITE_OVER = 46;

/** The count runs past the end of the shot so the cut catches it mid-climb. */
const COUNT_FROM = 40;
const COUNT_TO = 600;
const COUNT_CEIL = 3400;

const DROP_AT = 250;
const DROP_OVER = 26;
/** Tall enough to carry a 96px cap clear of the window in both directions. */
const WINDOW = 110;

const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const TheDocument: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const words = Math.floor(
    interpolate(frame, [COUNT_FROM, COUNT_TO], [0, COUNT_CEIL], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const dy = interpolate(frame, [DROP_AT, DROP_AT + DROP_OVER], [0, WINDOW], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <AbsoluteFill name="The document" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <clipPath id="z05-grade">
            <rect x={780} y={1074} width={160} height={WINDOW} />
          </clipPath>
        </defs>

        <g opacity={up}>
          <rect
            x={CARD.x}
            y={CARD.y}
            width={CARD.w}
            height={CARD.h}
            rx={14}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />

          <text x={IN} y={1058} fontFamily={grotesk} fontWeight={600} fontSize={22} letterSpacing={5} fill={T.muted}>
            WORDS
          </text>
          <text
            x={OUT}
            y={1058}
            textAnchor="end"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={22}
            letterSpacing={5}
            fill={T.muted}
          >
            QUALITY
          </text>

          <rect x={IN} y={1200} width={OUT - IN} height={3} rx={1.5} fill={T.line} />
        </g>

        {/* The metric everyone measures. */}
        <text
          x={IN}
          y={1156}
          fontFamily={slab}
          fontWeight={700}
          fontSize={96}
          fill={T.ember}
          opacity={up}
        >
          {fmt(words)}
        </text>

        {/* The metric nobody does. Both letters ride the same offset, so the
            old one leaves the bottom of the window as the new one enters the
            top — one mechanical click, no fade. */}
        <g clipPath="url(#z05-grade)" opacity={up}>
          <text
            x={OUT}
            y={1156 + dy}
            textAnchor="end"
            fontFamily={slab}
            fontWeight={700}
            fontSize={96}
            fill={T.ink}
          >
            B
          </text>
          <text
            x={OUT}
            y={1156 - WINDOW + dy}
            textAnchor="end"
            fontFamily={slab}
            fontWeight={700}
            fontSize={96}
            fill={T.ink}
          >
            C
          </text>
        </g>

        {/* The work itself, still being written when the grade falls. */}
        {LINES.map((w, i) => {
          const at = WRITE_AT + i * WRITE_STEP;
          const p = Math.min(1, Math.max(0, (frame - at) / WRITE_OVER));
          return (
            <rect
              key={`${i}-${w}`}
              x={IN}
              y={1264 + i * 44}
              width={w * p}
              height={12}
              rx={6}
              fill={T.line}
            />
          );
        })}
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          &ldquo;Half my office is on stimulants now.&rdquo;
        </Beat>
        <Sub at={300} color={T.bronze}>
          5.5% of Australians have used a pharmaceutical stimulant non-medically.
          About 1.2 million people.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const WorseAtTheWork: React.FC = () => (
  <AbsoluteFill name="Worse at the work" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        In people without ADHD, effort went up and the work got worse.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        Most sharply for the ones who were already good at it.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z05WorseAtTheWork: React.FC = () => (
  <AbsoluteFill name="Z05 It made them worse at the work" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={320} name="The document">
        <TheDocument />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Worse at the work">
        <WorseAtTheWork />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z05"
          line="Nobody says this about an asthma inhaler."
          signature="Treatment for a diagnosed condition is not a performance drug."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
