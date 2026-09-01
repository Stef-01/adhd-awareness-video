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
 * N07 — the first thing you notice.
 *
 * Device: swap. A wall becomes a step. It does not fall down, crack, explode
 * or open a door — every obvious version of this — it reconfigures from
 * vertical to horizontal until it is ankle height, keeping its footing on the
 * floor the whole way.
 *
 * The turn is the figure not slowing down. Its velocity is constant from the
 * moment it starts walking to the end of the shot: it does not pause at the
 * step, does not brace, does not react. Anticlimax is the point — what people
 * report noticing first is not triumph, it is the thing no longer being a wall.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const FLOOR = 1800;
// The wall holds for the first five and a half seconds. An earlier cut morphed
// at 150 and left seven of the shot's ten seconds as an ankle-high step in an
// otherwise empty frame — the wall needs to be the thing you look at for most
// of it, or the transformation has nothing to be a transformation *from*.
const MORPH = 230;
const WALKS = 300;
const SPEED = 4.2;

/**
 * Vertical, then horizontal. The base stays on the floor throughout, the right
 * edge stays off-canvas throughout, and the shape **widens as it flattens** —
 * it redistributes toward the viewer rather than sinking, which is the
 * difference between "reconfiguring" and "the wall going away".
 */
const WALL = { x: 480, y: 1040, w: 620, h: 760 };
const STEP = { x: 300, y: 1736, w: 800, h: 64 };

const at = (frame: number, from: number, to: number) =>
  interpolate(frame, [MORPH, MORPH + 64], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const TheWall: React.FC = () => {
  const frame = useReelFrame();

  const x = at(frame, WALL.x, STEP.x);
  const y = at(frame, WALL.y, STEP.y);
  const w = at(frame, WALL.w, STEP.w);
  const h = at(frame, WALL.h, STEP.h);

  // One speed, from the first stride to the last frame. Nothing about the step
  // changes it.
  const walked = Math.max(0, frame - WALKS) * SPEED;
  const fx = 180 + walked;
  const lift = STEP.h * smooth((fx - STEP.x + 10) / 70);
  const gait = Math.sin(frame * 0.3) * 26 * smooth((frame - WALKS) / 24);

  return (
    <AbsoluteFill name="The wall" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={60} y={FLOOR} width={1020} height={7} rx={3} fill={T.slate} />

        <g opacity={smooth((frame - 14) / 26)}>
          <rect x={x} y={y} width={w} height={h} rx={6} fill={T.grey} />
          <rect x={x} y={y} width={w} height={14} rx={6} fill={T.axis} />
        </g>

        <g
          transform={`translate(${fx} ${FLOOR - lift - 144}) scale(2)`}
          opacity={smooth((frame - 30) / 26)}
        >
          <Adult
            color={T.band}
            armL={-gait * 0.6}
            armR={gait * 0.6}
            legL={gait}
            legR={-gait}
            lean={3}
          />
        </g>

        <Mug x={110} y={1876} color={T.slate} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          People expect the focus. That is not what they notice first.
        </Beat>
        <Sub at={276} color={T.band}>
          Less noise. Less arguing with yourself.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const ChangesTheWeek: React.FC = () => (
  <AbsoluteFill name="Changes the week" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>That is what changes the week.</Beat>
      <Sub at={44} color={T.paper} size={58}>
        Not the concentration.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const N07TheWall: React.FC = () => (
  <AbsoluteFill name="N07 The first thing you notice" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="The wall">
        <TheWall />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Changes the week">
        <ChangesTheWeek />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="N07"
          line="The task stops being a wall."
          signature="Individual responses vary enormously, and some people notice nothing."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
