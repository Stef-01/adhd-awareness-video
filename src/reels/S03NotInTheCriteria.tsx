import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Turn } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

// Eighteen criteria, abbreviated to fit. The nineteenth is the reel.
const CRITERIA = [
  "careless mistakes",
  "does not sustain attention",
  "does not seem to listen",
  "does not follow through",
  "difficulty organising",
  "avoids sustained effort",
  "loses things",
  "easily distracted",
  "forgetful",
  "fidgets",
  "leaves seat",
  "runs or climbs",
  "cannot play quietly",
  "on the go",
  "talks excessively",
  "blurts answers",
  "cannot wait a turn",
  "interrupts",
];

const ROW_AT = 22;
const ROW_STEP = 9;
const BLANK_AT = ROW_AT + CRITERIA.length * ROW_STEP + 12;

/**
 * S03 — the criterion that is not there.
 *
 * The brief's animation: the criteria type themselves out at form-filling
 * cadence, and at item nineteen the cursor blinks four times on an empty line.
 * The second of nothing is the turn. Then the effect-size bars grow in beside
 * the list and the tallest has no line item next to it.
 */
const TheList: React.FC = () => {
  const frame = useReelFrame();
  const caret = frame >= BLANK_AT && Math.floor((frame - BLANK_AT) / 11) % 2 === 0;
  const bars = smooth((frame - BLANK_AT - 74) / 40);

  return (
    <AbsoluteFill name="The list" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {CRITERIA.map((c, i) => {
          const on = smooth((frame - (ROW_AT + i * ROW_STEP)) / 8);
          const y = 690 + i * 58;
          return (
            <g key={c} opacity={on}>
              <text
                x={110}
                y={y}
                textAnchor="end"
                fontFamily={slab}
                fontWeight={700}
                fontSize={26}
                fill={T.grey}
              >
                {i + 1}
              </text>
              <text
                x={140}
                y={y}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={34}
                fill={T.tint}
              >
                {c}
              </text>
            </g>
          );
        })}

        {/* Nineteen. The number renders. The line never does. */}
        <g opacity={smooth((frame - BLANK_AT) / 10)}>
          <text
            x={110}
            y={690 + CRITERIA.length * 58}
            textAnchor="end"
            fontFamily={slab}
            fontWeight={700}
            fontSize={26}
            fill={T.band}
          >
            19
          </text>
          <rect
            x={142}
            y={690 + CRITERIA.length * 58 - 30}
            width={5}
            height={38}
            fill={T.band}
            opacity={caret ? 1 : 0}
          />
        </g>

        {/* The bars arrive beside the list. The tallest has no line item. */}
        {[
          { label: "working memory", v: 0.43, c: T.grey },
          { label: "executive function", v: 0.55, c: T.grey },
          { label: "emotional dysregulation", v: 1.17, c: T.band },
        ].map((b, i) => {
          const w = (b.v / 1.3) * 300 * bars;
          const y = 1590 + i * 92;
          return (
            <g key={b.label} opacity={bars}>
              <rect x={560} y={y} width={w} height={40} rx={8} fill={b.c} />
              <text
                x={560}
                y={y - 12}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={26}
                fill={b.c}
              >
                {b.label} · g {b.v.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>

      {/* A stack, not two absolute tops. The headline wraps to four lines at
          this size and the turn used to land on the last of them. */}
      <Copy>
        <Beat color={T.paper} size={80}>
          The biggest measured difference in adult ADHD is not attention.
        </Beat>
        <Turn color={T.band} size={44} at={BLANK_AT + 40}>
          And it is not on the list.
        </Turn>
      </Copy>
    </AbsoluteFill>
  );
};

/** Why it is absent, stated without overclaiming. */
const WhyItIsMissing: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Why it is missing"
      style={{
        backgroundColor: T.stone,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 34,
      }}
    >
      <Interactive.Div
        name="Setup"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.18,
          color: T.muted,
          opacity: IN(frame, 0, 18),
        }}
      >
        The criteria were written around behaviour you can see from the back of a
        classroom.
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.ink,
          opacity: IN(frame, 28, 20),
          scale: interpolate(frame, [28, 62], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Feelings do not disrupt a classroom.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 46,
          lineHeight: 1.26,
          color: T.deep,
          opacity: IN(frame, 60, 22),
        }}
      >
        So the thing that costs people most is the thing nobody assesses.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const S03NotInTheCriteria: React.FC = () => (
  <AbsoluteFill name="S03 Bigger than working memory" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={286} name="The list">
        <TheList />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={144} name="Why it is missing">
        <WhyItIsMissing />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="S03"
          line="If this is where most of your difficulty sits, say so by name."
          signature="It is not in the criteria. It is still the thing."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
