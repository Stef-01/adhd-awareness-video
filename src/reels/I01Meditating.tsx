import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * I01 — "Have you tried meditating?"
 *
 * Device: counter. A twenty-minute timer that keeps resetting, four times,
 * because the attention keeps breaking. Then the **number** is edited down to
 * three minutes and the same timer runs clean to zero.
 *
 * The turn is that the setting changes, not the person. Every version of this
 * content fixes the meditator; this one fixes the app.
 *
 * ⚕ The claim is kept where the evidence is: shorter and movement-based
 * practice suits a lot of people. It is not framed as better than seated
 * practice — no trial has compared them in ADHD — and not as a substitute for
 * assessment. That distinction lives in the caption.
 */

const CARD = { x: 190, y: 1058, width: 700, height: 566 };
const CX = 540;
const CY = 1300;
const R = 166;
const CIRC = 2 * Math.PI * R;

/** The four times the attention goes. */
const RESETS = [60, 100, 142, 186];
/** The frame the number itself gets edited. */
const EDIT = 214;

const clock = (secs: number) =>
  `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;

/** The walking figure that crosses under the clean run. */
const Walker: React.FC<{ at: number; over: number }> = ({ at, over }) => {
  const frame = useReelFrame();
  const p = (frame - at) / over;
  if (p <= 0 || p >= 1) return null;

  // One constant velocity, so one constant gait — ramped in and out at the
  // edges of the crossing rather than snapping on mid-stride.
  const amp = smooth(p / 0.14) * smooth((1 - p) / 0.14);
  const step = Math.sin(frame * 0.3) * 26 * amp;

  return (
    <g transform={`translate(${-120 + p * 1320} 1782) scale(1.35)`} opacity={amp}>
      <Adult
        color={T.bronze}
        armL={-step * 0.7}
        armR={step * 0.7}
        legL={step}
        legR={-step}
        lean={3}
      />
    </g>
  );
};

/** Scene one. The app, doing exactly what it does. */
const TheTimer: React.FC = () => {
  const frame = useReelFrame();

  const edited = frame >= EDIT;
  let start = 22;
  for (const r of RESETS) if (frame >= r) start = r;
  if (edited) start = EDIT;

  const total = edited ? 180 : 1200;
  const rate = edited ? 1.6 : 4;
  const remaining = Math.max(0, total - (frame - start) * rate);

  // A small jolt on each reset, so the break in attention is felt and not just
  // read off the digits.
  const sinceReset = frame - start;
  const jolt = !edited && sinceReset >= 0 && sinceReset < 8 ? (1 - sinceReset / 8) * 0.018 : 0;

  const arrived = smooth((frame - 10) / 26);

  return (
    <AbsoluteFill name="The timer" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g
          opacity={arrived}
          transform={`translate(${CX} ${CY}) scale(${(0.94 + arrived * 0.06) * (1 + jolt)}) translate(${-CX} ${-CY})`}
        >
          <rect {...CARD} rx={30} fill={T.paper} stroke={T.line} strokeWidth={3} />

          <circle cx={CX} cy={CY} r={R} fill="none" stroke={T.line} strokeWidth={18} />
          {/* The ring shows time *elapsed*, not time left. Depleting it read as
              a dead app at 0:00 — an empty circle and a zero. Filling it means
              each reset visibly wipes the ring back to nothing, and the clean
              three-minute run finishes on a complete ember circle. */}
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke={edited ? T.ember : T.bronze}
            strokeWidth={18}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (remaining / total)}
            transform={`rotate(-90 ${CX} ${CY})`}
          />

          <text
            x={CX}
            y={CY + 34}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={104}
            fill={T.ink}
          >
            {clock(remaining)}
          </text>

          <text
            x={CX}
            y={CY + 232}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={32}
            fill={T.muted}
          >
            {edited ? "three minutes, moving" : "guided session"}
          </text>
        </g>

        <Walker at={EDIT + 6} over={132} />
        {/* Left, not right: the walker exits stage right and was standing on it. */}
        <Mug x={96} y={1876} color={T.slate} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink}>&ldquo;Have you tried meditating?&rdquo;</Beat>
        <Sub at={150} color={T.bronze}>
          Sitting still, alone, with your own attention.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

/** Scene two. The advice, rewritten to start where the brain already is. */
const StartWhere: React.FC = () => (
  <AbsoluteFill name="Start where" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper}>Start where your brain already is.</Beat>
      <Sub at={48} color={T.band} size={56}>
        Shorter. Moving. Or with somebody else in the room.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const I01Meditating: React.FC = () => (
  <AbsoluteFill name="I01 Have you tried meditating" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={252} name="The timer">
        <TheTimer />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Start where">
        <StartWhere />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={188} name="End card">
        <ReelEnd
          code="I01"
          line="The number got edited. You did not need fixing."
          signature="Twenty minutes of sitting still is the hardest possible place to begin."
          send="Send this to whoever suggested meditating."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
