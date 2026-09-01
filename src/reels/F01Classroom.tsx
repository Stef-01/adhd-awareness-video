import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * F01 — signs in kids, cut down from the 60-second film.
 *
 * Device: inventory. The addition the film does not have is the misdirect:
 * for the first three seconds one desk fidgets, hard, in the middle of the
 * room, and it is the only thing moving. Then two entirely different desks
 * are ringed. The fidgeting one is never ringed and never stops fidgeting,
 * because it was never wrong — it was just the one you were already looking at.
 */

const COLS = 5;
const ROWS = 6;
const DESK = { w: 124, h: 78 };
// 4·164 + 124 = 780 wide, so 150 centres the plan on the 1080 canvas.
const X0 = 150;
const Y0 = 1030;
const DX = 164;
const DY = 122;

/** The desk that fidgets. Middle of the room, impossible to miss. */
const LOUD = 13;
/** The two that are actually ringed. Back corner and front edge. */
const RINGED = [5, 26];
const RING_AT = 150;

const seat = (i: number) => ({
  x: X0 + (i % COLS) * DX,
  y: Y0 + Math.floor(i / COLS) * DY,
});

const Desk: React.FC<{ i: number }> = ({ i }) => {
  const frame = useReelFrame();
  const { x, y } = seat(i);
  const cx = x + DESK.w / 2;
  const cy = y + DESK.h / 2;

  // Ramped from zero so the fidget never snaps in mid-cycle. 52 reel frames a
  // cycle is about 1.2s on screen, which reads as restless rather than strobing.
  const fidget =
    i === LOUD ? Math.sin(frame * 0.12) * 2.6 * smooth((frame - 10) / 34) : 0;
  const shove = i === LOUD ? Math.sin(frame * 0.12 + 1.1) * 5 * smooth((frame - 10) / 34) : 0;

  const arrive = smooth((frame - 6 - (i % COLS) * 3 - Math.floor(i / COLS) * 5) / 26);

  return (
    <g
      opacity={arrive}
      transform={`rotate(${fidget} ${cx} ${cy}) translate(${shove} 0)`}
    >
      <rect
        x={x}
        y={y}
        width={DESK.w}
        height={DESK.h}
        rx={9}
        fill={T.soft}
        stroke={T.line}
        strokeWidth={3}
      />
      {/* T.line vanished against the sand ground in the first render; the
          chart axis grey is cool enough to separate from it. */}
      <circle cx={cx} cy={y + DESK.h + 20} r={19} fill={T.axis} />
    </g>
  );
};

/** The quiet amber ring. Lands late, on the desks nobody was watching. */
const Ring: React.FC<{ i: number; delay: number }> = ({ i, delay }) => {
  const frame = useReelFrame();
  const { x, y } = seat(i);
  const at = RING_AT + delay;
  const on = smooth((frame - at) / 26);

  // Perimeter of the rounded rect below: 2·104 + 2·88 + 2π·26 ≈ 547. Drawing
  // the dash along it is what makes the ring read as being pencilled on rather
  // than switched on.
  return (
    <rect
      x={x - 16}
      y={y - 16}
      width={DESK.w + 32}
      height={DESK.h + 62}
      rx={26}
      fill="none"
      stroke={T.bronze}
      strokeWidth={7}
      opacity={on}
      strokeDasharray={560}
      strokeDashoffset={(1 - on) * 560}
    />
  );
};

/** Scene one. Thirty desks, seen the way a teacher sees the room. */
const TheRoom: React.FC = () => (
  <AbsoluteFill name="The room" style={{ backgroundColor: T.tint }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {Array.from({ length: COLS * ROWS }, (_, i) => (
        <Desk key={i} i={i} />
      ))}
      {RINGED.map((i, n) => (
        <Ring key={i} i={i} delay={n * 22} />
      ))}
      <Mug x={992} y={1856} color={T.deep} scale={0.66} />
    </svg>

    <Copy>
      <Beat color={T.ink}>One or two kids in an average Australian classroom.</Beat>
      <Sub at={196} color={T.deep}>
        Not the two you were watching.
      </Sub>
    </Copy>
  </AbsoluteFill>
);

/** Scene two. The line the film has to carry and so does this. */
const NotADiagnosis: React.FC = () => (
  <AbsoluteFill name="Not a diagnosis" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>Signs are not a diagnosis.</Beat>
      <Sub at={44} color={T.paper} size={56}>
        Children are assessed by a paediatric specialist. That is not something
        we do — and we will point you to the right person.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const F01Classroom: React.FC = () => (
  <AbsoluteFill name="F01 Signs in kids" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={252} name="The room">
        <TheRoom />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Not a diagnosis">
        <NotADiagnosis />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={188} name="End card">
        <ReelEnd
          code="F01"
          line="The two you notice are not always the two who need looking at."
          signature="If a teacher has said something, that is worth taking somewhere."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
