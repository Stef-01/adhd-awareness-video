import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * E05 — what the three-month reviews are for.
 *
 * Device: single-shot. One continuous push down a line of repeating
 * appointments, no cuts, and the reel ends still moving with more ahead than
 * behind. There is deliberately no turn: the absence of an endpoint is the
 * whole argument, and cutting away from it would undo it.
 *
 * ⚕ Review frequency varies by clinician and by state regulation, so the reel
 * never says "every clinician". The caption carries that; see the slate.
 */

const HORIZON_Y = 1120;
const NEAR_Y = 1860;
const CARD_W = 620;
const CARD_H = 400;

/** How many appointments are in shot at once, from the camera to the horizon. */
const DEPTH = 9;
const PUSH = 0.0165;
/** How fast the cards shrink with depth. */
const FALLOFF = 0.6;

const QUARTERS = ["JAN", "APR", "JUL", "OCT"];

/** One appointment, sitting at depth z. z = 0 is at the camera. */
const Appointment: React.FC<{ k: number; z: number }> = ({ k, z }) => {
  const s = 1 / (1 + z * FALLOFF);
  const cx = 540;
  const cy = HORIZON_Y + (NEAR_Y - HORIZON_Y) * s;

  // Faded at both ends of the corridor: in as it appears out of the horizon,
  // out as it passes the camera. Without the near fade the wrap point pops.
  //
  // The near fade runs from z = 0 down to z = -0.8, i.e. it only starts once
  // the card has reached the camera plane. The first version faded from z = 0.9
  // upward, which dissolved every card before it got anywhere near full size —
  // the corridor rendered as a small staircase in the bottom third instead of
  // something you travel through.
  const fade = smooth((DEPTH - z) / 1.4) * smooth((z + 0.8) / 0.8);
  if (fade <= 0) return null;

  const w = CARD_W * s;
  const h = CARD_H * s;

  return (
    <g opacity={fade}>
      <rect
        x={cx - w / 2}
        y={cy - h / 2}
        width={w}
        height={h}
        rx={16 * s}
        fill={T.panel}
        stroke={T.grey}
        strokeWidth={Math.max(1, 3 * s)}
      />
      <text
        x={cx}
        y={cy - h * 0.14}
        textAnchor="middle"
        fontFamily={slab}
        fontWeight={700}
        fontSize={54 * s}
        fill={T.band}
      >
        {QUARTERS[k % 4]}
      </text>
      <text
        x={cx}
        y={cy + h * 0.1}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={500}
        fontSize={26 * s}
        fill={T.grey}
      >
        {2026 + Math.floor(k / 4)}
      </text>

      {/* The marked day. Same slot, every quarter. */}
      {Array.from({ length: 7 }, (_, d) => (
        <circle
          key={d}
          cx={cx + (d - 3) * 30 * s}
          cy={cy + h * 0.29}
          r={(d === 4 ? 9 : 5) * s}
          fill={d === 4 ? T.ember : T.slate}
        />
      ))}
    </g>
  );
};

/**
 * The whole reel, in one shot. The push ramps up from a standstill over the
 * first two seconds and then never slows down again.
 */
const TheCorridor: React.FC = () => {
  const frame = useReelFrame();
  const t = Math.max(0, frame - 16);
  const travelled = PUSH * t * smooth(t / 60);
  const first = Math.floor(travelled);

  return (
    <AbsoluteFill name="The corridor" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The floor the appointments stand on, converging on the horizon. */}
        <path
          d={`M 96 ${NEAR_Y + 130} L ${540 - 26} ${HORIZON_Y} L ${540 + 26} ${HORIZON_Y} L 984 ${NEAR_Y + 130} Z`}
          fill={T.sInk}
        />

        {/* Drawn back-to-front so nearer cards overlap the ones behind, and
            starting one card behind the camera so there is always one passing
            through frame at full size. */}
        {Array.from({ length: DEPTH + 3 }, (_, n) => {
          const k = first + (DEPTH + 1 - n);
          return <Appointment key={k} k={k} z={k - travelled} />;
        })}

        <Mug x={100} y={1858} color={T.slate} scale={0.62} />
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          Diagnosis is the start of the relationship, not the end of it.
        </Beat>
        <Sub at={210} color={T.band}>
          Every three months: what is working, what is not, what has changed.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

export const E05Reviews: React.FC = () => (
  <AbsoluteFill name="E05 The three-month reviews" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={430} name="The corridor">
        <TheCorridor />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={195} name="End card">
        <ReelEnd
          code="E05"
          line="You are not handed a script and shown the door."
          signature="Doses get adjusted. Jobs change. Kids arrive. Life moves."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
