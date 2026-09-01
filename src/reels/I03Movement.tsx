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
 * I03 — movement, honestly.
 *
 * Device: split. Two claims on a literal balance: "cure" against "thirty
 * minutes". It tips hard away from *cure* and then — the entire point — does
 * not tip all the way. It settles at nine degrees and stays there.
 *
 * Most wellness-debunk content animates a total collapse, which is easy and
 * dishonest. The ghosted beam at 32° is the collapse this reel declines to
 * perform; the solid beam visibly stops short of it.
 *
 * ⚕ The size of the claim is the claim. Never say exercise treats ADHD.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const PIVOT = { x: 540, y: 1380 };
// 300, not 330: at full tilt a 330 arm put the right-hand pan bar within 50px
// of the canvas edge.
const ARM = 300;
const HANG = 150;
const COLLAPSE = 32;
const PAN_W = 320;

const endOf = (deg: number, side: -1 | 1) => {
  const r = (deg * Math.PI) / 180;
  return {
    x: PIVOT.x + side * ARM * Math.cos(r),
    y: PIVOT.y + side * ARM * Math.sin(r),
  };
};

/** A pan, hanging straight down from wherever its end of the beam has got to. */
const Pan: React.FC<{
  deg: number;
  side: -1 | 1;
  label: string;
  weight: string;
  on: number;
}> = ({ deg, side, label, weight, on }) => {
  const { x, y } = endOf(deg, side);
  const bar = y + HANG;

  // "thirty minutes" is the constraint: ~271px at 34, so half-width 136. The
  // strings hang from the pan rim at ±152 rather than ±118, which is both what
  // a real pan does and the only way the label clears them — at 44px on ±118
  // strings it ran straight through both.
  return (
    <g opacity={on}>
      <line x1={x - 152} y1={y} x2={x - 152} y2={bar} stroke={T.deep} strokeWidth={4} />
      <line x1={x + 152} y1={y} x2={x + 152} y2={bar} stroke={T.deep} strokeWidth={4} />
      <rect x={x - PAN_W / 2} y={bar} width={PAN_W} height={14} rx={7} fill={T.ink} />
      <text
        x={x}
        y={bar - 26}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={800}
        fontSize={34}
        fill={weight}
      >
        {label}
      </text>
    </g>
  );
};

/** Scene one. The weighing. */
const TheBalance: React.FC = () => {
  const frame = useReelFrame();

  // Swing, overshoot, come back, settle — and the settle is not zero.
  const deg = interpolate(frame, [62, 102, 126, 150, 176], [0, 26, 5, 11, 9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  const built = smooth((frame - 12) / 28);
  const ghost = smooth((frame - 158) / 30) * 0.3;

  const left = endOf(deg, -1);
  const right = endOf(deg, 1);
  const gr = endOf(COLLAPSE, 1);

  return (
    <AbsoluteFill name="The balance" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Where a debunk would have put it. The reel never gets there.
            Only the right-hand half is drawn, plus the arc from where the beam
            actually stopped to where it would have gone: a full ghost beam
            crossed the real one at the pivot and read as a stray diagonal
            rather than as a limit. */}
        <g opacity={ghost}>
          <line
            x1={PIVOT.x}
            y1={PIVOT.y}
            x2={gr.x}
            y2={gr.y}
            stroke={T.deep}
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray="18 16"
          />
          <path
            d={`M ${right.x} ${right.y} A ${ARM} ${ARM} 0 0 1 ${gr.x} ${gr.y}`}
            stroke={T.deep}
            strokeWidth={5}
            strokeDasharray="10 12"
            fill="none"
          />
        </g>

        <g opacity={built}>
          <path
            d={`M ${PIVOT.x - 70} 1560 L ${PIVOT.x + 70} 1560 L ${PIVOT.x} ${PIVOT.y + 8} Z`}
            fill={T.ink}
          />
          <line
            x1={left.x}
            y1={left.y}
            x2={right.x}
            y2={right.y}
            stroke={T.ink}
            strokeWidth={18}
            strokeLinecap="round"
          />
          <circle cx={PIVOT.x} cy={PIVOT.y} r={18} fill={T.ember} />
        </g>

        <Pan deg={deg} side={-1} label="cure" weight={T.deep} on={smooth((frame - 30) / 24)} />
        <Pan
          deg={deg}
          side={1}
          label="thirty minutes"
          weight={T.ink}
          on={smooth((frame - 44) / 24)}
        />

        <Mug x={92} y={1868} color={T.deep} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink}>Exercise is not a cure. It is also not nothing.</Beat>
        <Sub at={196} color={T.deep}>
          Twenty minutes buys you about thirty.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

/** Scene two. The size of the claim, said out loud. */
const HonestSize: React.FC = () => (
  <AbsoluteFill name="Honest size" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={86}>
        Real, useful, and about half an hour long.
      </Beat>
      <Sub at={48} color={T.paper} size={56}>
        Anyone selling it to you as the treatment is selling something.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const I03Movement: React.FC = () => (
  <AbsoluteFill name="I03 Movement, honestly" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={250} name="The balance">
        <TheBalance />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Honest size">
        <HonestSize />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={188} name="End card">
        <ReelEnd
          code="I03"
          line="It never tips all the way. That is the honest amount."
          signature="Useful. Time-limited. Not a substitute for an assessment."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
