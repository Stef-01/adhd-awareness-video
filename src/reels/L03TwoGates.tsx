import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * L03 — who actually got diagnosed in 1995.
 *
 * Device: reveal. A hundred children, two gates. Everyone expects one filter;
 * the turn is the second one.
 *
 * The crowd turned away at each gate stays on screen for the rest of the reel
 * rather than fading out. That is the brief's instruction and it is the whole
 * argument — the people who did not get through are not gone, they are the
 * forty-year-olds being assessed now.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const COHORT = 100;
const COLS = 20;
const GATE_ONE_Y = 1330;
const GATE_TWO_Y = 1500;
const GAP = { x1: 500, x2: 580 };

/** Deterministic, so the same children get through on every render. */
const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return h - Math.floor(h);
};

const PASS_ONE: number[] = [];
const PASS_TWO: number[] = [];
for (let i = 0; i < COHORT; i++) {
  if (rand(i, 1) < 0.22) {
    PASS_ONE.push(i);
    if (rand(i, 2) < 0.3) PASS_TWO.push(i);
  }
}

const start = (i: number) => ({
  x: 150 + (i % COLS) * 40,
  y: 1070 + Math.floor(i / COLS) * 40,
});

const middle = (n: number) => ({
  x: 200 + (n * 680) / Math.max(1, PASS_ONE.length - 1),
  y: 1400,
});

const bottom = (m: number) => ({
  x: 540 - ((PASS_TWO.length - 1) * 36) / 2 + m * 36,
  y: 1590,
});

/** One child. Stops at whichever gate turns them away, and stays there. */
const Mark: React.FC<{ i: number }> = ({ i }) => {
  const frame = useReelFrame();
  const here = start(i);
  const n = PASS_ONE.indexOf(i);
  const m = PASS_TWO.indexOf(i);
  const on = smooth((frame - 24 - rand(i, 3) * 22) / 20);

  let x = here.x;
  let y = here.y;

  if (n >= 0) {
    const mid = middle(n);
    // Through the gap, then out to a slot: two legs, so nobody walks through
    // the gate posts.
    x = interpolate(frame, [70, 106, 142], [here.x, 540, mid.x], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE,
    });
    y = interpolate(frame, [70, 106, 142], [here.y, GATE_ONE_Y, mid.y], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE,
    });

    if (m >= 0) {
      const end = bottom(m);
      x = interpolate(frame, [162, 198, 234], [x, 540, end.x], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE,
      });
      y = interpolate(frame, [162, 198, 234], [y, GATE_TWO_Y, end.y], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE,
      });
    }
  }

  return <circle cx={x} cy={y} r={11} fill={n >= 0 ? T.band : T.grey} opacity={on} />;
};

const Gate: React.FC<{ y: number; label: string; at: number }> = ({ y, label, at }) => {
  const frame = useReelFrame();
  const on = smooth((frame - at) / 24);
  return (
    <g opacity={on}>
      <line x1={150} y1={y} x2={GAP.x1} y2={y} stroke={T.grey} strokeWidth={7} strokeLinecap="round" />
      <line x1={GAP.x2} y1={y} x2={930} y2={y} stroke={T.grey} strokeWidth={7} strokeLinecap="round" />
      <text
        x={150}
        y={y - 22}
        fontFamily={grotesk}
        fontWeight={600}
        fontSize={32}
        fill={T.band}
      >
        {label}
      </text>
    </g>
  );
};

// No counts on screen. An earlier pass printed 100 / 15 / 4 beside the rows and
// it read as a statistic — which it is not; the marks are illustrative and the
// slate's evidence standard does not allow a number that has no source. The
// attrition is perfectly legible from the dots alone.

const TwoGates: React.FC = () => (
  <AbsoluteFill name="Two gates" style={{ backgroundColor: T.ink }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <Gate y={GATE_ONE_Y} label="loud enough to be noticed" at={54} />
      <Gate y={GATE_TWO_Y} label="parents who could push" at={146} />

      {Array.from({ length: COHORT }, (_, i) => (
        <Mark key={i} i={i} />
      ))}

      <Mug x={100} y={1846} color={T.slate} scale={0.62} />
    </svg>

    <Copy>
      <Beat color={T.paper}>Think about who actually got diagnosed in 1995.</Beat>
      <Sub at={256} color={T.band}>
        Two filters. Almost nobody got through both.
      </Sub>
    </Copy>
  </AbsoluteFill>
);

const StillCatchingUp: React.FC = () => (
  <AbsoluteFill name="Still catching up" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>We are still catching up with that.</Beat>
      <Sub at={48} color={T.paper} size={56}>
        Everyone else is being diagnosed now, at forty.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const L03TwoGates: React.FC = () => (
  <AbsoluteFill name="L03 Who got diagnosed in the nineties" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={262} name="Two gates">
        <TwoGates />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="Still catching up">
        <StillCatchingUp />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="L03"
          line="The system required something not every family could give."
          signature="That is not the same as a parent who did not care."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
