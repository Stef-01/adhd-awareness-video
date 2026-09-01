import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * S10 — hyperfocus is not the superpower. Evidence grade T3.
 *
 * Device: inventory. Typography only: no brain, no diagram, no metaphor.
 * Four correlations count up from zero, and on the fourth a minus sign slides
 * in from the left and shunts every digit right. That shunt is the entire
 * animation and the entire turn.
 *
 * Refusing to illustrate is the creative choice here. Anything drawn behind
 * these numbers would soften them.
 *
 * DO NOT SAY: that hyperfocus is ADHD-specific. It is reported in autism, in
 * schizophrenia, and in people with neither.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const ROWS = [
  { value: 0.53, label: "ADHD symptoms", at: 40 },
  { value: 0.39, label: "mind-wandering", at: 96 },
  { value: 0.12, label: "flow", at: 152 },
  { value: 0.29, label: "grit", at: 208 },
];

const TOP = 1120;
const ROW_H = 180;
const VALUE_X = 200;
/** How far the digits move over when the sign arrives. */
const SHUNT = 58;
const MINUS_AT = 268;

const Row: React.FC<{ i: number }> = ({ i }) => {
  const frame = useReelFrame();
  const row = ROWS[i];
  const y = TOP + i * ROW_H;
  const last = i === ROWS.length - 1;

  const counted = interpolate(frame, [row.at, row.at + 34], [0, row.value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const on = smooth((frame - row.at) / 18);
  const shunt = last
    ? interpolate(frame, [MINUS_AT, MINUS_AT + 14], [0, SHUNT], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE,
      })
    : 0;
  const sign = last
    ? interpolate(frame, [MINUS_AT, MINUS_AT + 14], [-60, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE,
      })
    : 0;

  return (
    <g opacity={on}>
      {last && (
        <text
          x={VALUE_X + sign}
          y={y}
          fontFamily={slab}
          fontWeight={700}
          fontSize={118}
          fill={T.ember}
          opacity={smooth((frame - MINUS_AT) / 10)}
        >
          &minus;
        </text>
      )}
      <text
        x={VALUE_X + shunt}
        y={y}
        fontFamily={slab}
        fontWeight={700}
        fontSize={118}
        fill={last && shunt > 20 ? T.ember : T.ink}
      >
        {counted.toFixed(2)}
      </text>
      {/* +380, not +300: the shunted "−0.29" runs to about 490 and the label
          has to clear it. */}
      <text
        x={VALUE_X + 380}
        y={y}
        fontFamily={grotesk}
        fontWeight={600}
        fontSize={38}
        fill={T.bronze}
      >
        {row.label}
      </text>
    </g>
  );
};

const FourNumbers: React.FC = () => (
  <AbsoluteFill name="Four numbers" style={{ backgroundColor: T.stone }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {ROWS.map((row, i) => (
        <Row key={row.label} i={i} />
      ))}
      <Mug x={992} y={1866} color={T.axis} scale={0.58} />
    </svg>

    <Copy>
      <Beat color={T.ink} size={80}>
        The people who report the most hyperfocus report the most distraction.
      </Beat>
    </Copy>
  </AbsoluteFill>
);

const SymptomBurden: React.FC = () => (
  <AbsoluteFill name="Symptom burden" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>It travels with the symptom burden.</Beat>
      <Sub at={44} color={T.paper} size={56}>
        Not with achievement. And with flow — the thing it is always compared
        to — it barely correlates at all.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const S10Hyperfocus: React.FC = () => (
  <AbsoluteFill name="S10 Hyperfocus is not the superpower" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={266} name="Four numbers">
        <FourNumbers />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Symptom burden">
        <SymptomBurden />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="S10"
          line="The problem was never the amount of attention. It is the steering."
          signature="Hyperfocus has no consensus definition and no lab has induced it on demand."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
