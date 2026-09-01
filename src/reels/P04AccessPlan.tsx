import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * P04 — what an access plan gets you.
 *
 * Device: reveal. A closed, unmarked door in a corridor, walked past three
 * times. On the third pass a small sign appears on it that was always supposed
 * to be there.
 *
 * The door never changes and was never locked. That is the argument: the
 * barrier is information, not access, so the animation has to be about the
 * sign and not about the door opening. If it opens, the reel is about
 * permission, which is the wrong reel.
 *
 * ⚕ Never promises a specific adjustment at a specific institution — what is
 * granted varies, and the caption carries that.
 */

const FLOOR = 1780;
const DOOR = { x: 620, y: 1240, w: 200, h: FLOOR - 1240 };
const SIGN_AT = 360;

/** Three walk-pasts. Nothing else happens in the shot. */
const PASSES = [
  { from: 40, to: 150, dir: 1 },
  { from: 170, to: 280, dir: -1 },
  { from: 300, to: 410, dir: 1 },
];

const Walker: React.FC = () => {
  const frame = useReelFrame();
  const pass = PASSES.find((p) => frame >= p.from && frame <= p.to);
  if (!pass) return null;

  const p = (frame - pass.from) / (pass.to - pass.from);
  const x = pass.dir === 1 ? -120 + p * 1320 : 1200 - p * 1320;
  // Ramped at both ends of each pass so nobody snaps into a stride.
  const amp = smooth(p / 0.12) * smooth((1 - p) / 0.12);
  const gait = Math.sin(frame * 0.3) * 26 * amp;

  return (
    <g transform={`translate(${x} ${FLOOR - 144}) scale(${pass.dir * 2} 2)`} opacity={amp}>
      <Adult
        color={T.band}
        armL={-gait * 0.6}
        armR={gait * 0.6}
        legL={gait}
        legR={-gait}
        lean={3}
      />
    </g>
  );
};

const TheCorridor: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 28);
  const sign = smooth((frame - SIGN_AT) / 22);

  return (
    <AbsoluteFill name="The corridor" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={0} y={1100} width={1080} height={FLOOR - 1100} fill={T.sInk} />
          <rect x={0} y={FLOOR} width={1080} height={8} fill={T.slate} />

          <rect
            x={DOOR.x}
            y={DOOR.y}
            width={DOOR.w}
            height={DOOR.h}
            rx={6}
            fill={T.scrim}
            stroke={T.grey}
            strokeWidth={4}
          />
          <circle cx={DOOR.x + DOOR.w - 26} cy={1520} r={9} fill={T.grey} />
        </g>

        {/* The only thing that changes in the whole shot. */}
        <g
          opacity={sign}
          transform={`translate(${DOOR.x + DOOR.w / 2} 1352) scale(${0.86 + sign * 0.14}) translate(${-(DOOR.x + DOOR.w / 2)} -1352)`}
        >
          {/* 176, not 156: "ACCESS PLAN" measures ~168px at 22/800 and the
              first cut sheared both ends off. */}
          <rect x={DOOR.x + 12} y={1326} width={176} height={52} rx={8} fill={T.band} />
          <text
            x={DOOR.x + DOOR.w / 2}
            y={1361}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={22}
            letterSpacing={1}
            fill={T.ink}
          >
            ACCESS PLAN
          </text>
        </g>

        <Walker />
        <Mug x={104} y={1856} color={T.slate} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.paper}>A diagnosis at uni is not a label. It is a key.</Beat>
        <Sub at={382} color={T.band}>
          Most students never find out it is there.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NeedsDocumentation: React.FC = () => (
  <AbsoluteFill name="Needs documentation" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>Extra time. Alternative formats. Extensions without begging.</Beat>
      <Sub at={52} color={T.paper} size={56}>
        It needs documentation — which needs an assessment.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const P04AccessPlan: React.FC = () => (
  <AbsoluteFill name="P04 What an access plan gets you" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={300} name="The corridor">
        <TheCorridor />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Needs documentation">
        <NeedsDocumentation />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="P04"
          line="The door was never locked. Nobody put a sign on it."
          signature="Search your university plus 'access plan'."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
