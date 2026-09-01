import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * N06 — telling someone.
 *
 * Device: reveal. A figure carrying something large and badly balanced. A
 * second figure arrives and takes **one corner** — not half, one corner.
 *
 * The load never changes size. That is the point and it is the easy thing to
 * get wrong: every version of this image shrinks the burden, which is a lie
 * about what disclosure does. What changes here is the angle of the slab and
 * the angle of the person under it. One corner, one posture.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const FLOOR = 1730;
const A_X = 380;
const B_REST = 830;
const FEET = 1560;
const SCALE = 2.3;

/**
 * Where the slab pivots — on the carrying figure's raised hands, not on their
 * head. At SCALE the shoulder sits at FEET - 38·s and the arm is 54·s long, so
 * a near-vertical arm puts the hands at about 1349; the slab's underside sits
 * just on top of that.
 */
const PIVOT = { x: A_X, y: 1310 };
/** Up and slightly out. At 180 the arm points straight up and folds over the head. */
const HOLDING = 155;
const HELPS = 200;

const TheLoad: React.FC = () => {
  const frame = useReelFrame();

  // The slab levels out; it does not get smaller.
  const tilt = interpolate(frame, [HELPS, HELPS + 44], [14, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const lean = interpolate(frame, [HELPS, HELPS + 44], [16, 5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  // The second figure walks in. Gait amplitude follows actual velocity, so it
  // stops striding the moment it stops moving.
  const bx = interpolate(frame, [140, HELPS], [1220, B_REST], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const moving = smooth((frame - 140) / 20) * (1 - smooth((frame - HELPS + 24) / 24));
  const step = Math.sin(frame * 0.3) * 24 * moving;
  const reaching = smooth((frame - HELPS + 10) / 30);

  return (
    <AbsoluteFill name="The load" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={90} y={FLOOR} width={900} height={7} rx={3} fill={T.line} />

        {/* One slab, one size, start to finish — and drawn *before* the
            figures. A figure can only reach about 16px above its own head, so
            anything held overhead overlaps the heads; painting the slab first
            lets the heads sit in front of it and the whole thing reads as two
            people under a beam instead of one person wearing it. */}
        <g
          transform={`rotate(${tilt} ${PIVOT.x} ${PIVOT.y})`}
          opacity={smooth((frame - 22) / 26)}
        >
          <rect x={352} y={PIVOT.y - 40} width={556} height={80} rx={12} fill={T.bronze} />
          <rect x={392} y={PIVOT.y - 16} width={476} height={6} rx={3} fill={T.tint} opacity={0.5} />
        </g>

        <g transform={`translate(${A_X} ${FEET}) scale(${SCALE})`} opacity={smooth((frame - 16) / 26)}>
          <Adult
            color={T.ink}
            armL={HOLDING}
            armR={-HOLDING}
            legL={9}
            legR={-9}
            lean={lean}
          />
        </g>

        <g
          transform={`translate(${bx} ${FEET}) scale(${SCALE})`}
          opacity={smooth((frame - 138) / 20)}
        >
          <Adult
            color={T.deep}
            armL={40 + reaching * (HOLDING - 40)}
            armR={-40 - reaching * (HOLDING - 40)}
            legL={step}
            legR={-step}
            lean={-2}
          />
        </g>

        <Mug x={100} y={1876} color={T.deep} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          You do not have to tell everyone. You do have to tell someone.
        </Beat>
        <Sub at={262} color={T.deep}>
          Half the load is carrying it invisibly.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const OneCorner: React.FC = () => (
  <AbsoluteFill name="One corner" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper}>One corner.</Beat>
      <Sub at={44} color={T.band} size={58}>
        The load does not get smaller. You stop carrying it crooked — and the
        next thing you have to ask for gets much easier.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const N06TellingSomeone: React.FC = () => (
  <AbsoluteFill name="N06 Telling someone" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={262} name="The load">
        <TheLoad />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="One corner">
        <OneCorner />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="N06"
          line="One person at work. One at home. That is the whole ask."
          signature="You do not owe anyone your diagnosis — but nobody can adjust for what they do not know."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
