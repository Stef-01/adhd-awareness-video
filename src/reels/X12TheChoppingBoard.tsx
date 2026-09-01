import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X12 — a bit of a zombie.
 *
 * A chopping board and a knife, mid-prep. The chopping is perfectly rhythmic —
 * a beat you could set a metronome to — and then it loses the rhythm. Not
 * stopping. The intervals just stretch until it is mechanically correct and
 * completely lifeless. Same knife, same board, same task, no rhythm.
 *
 * That is what he described, and it is the most nuanced medication account in
 * the set: it works, and the cost is real, and he says both. The reel does not
 * resolve it in either direction, and the caption must not either.
 *
 * The phase is integrated rather than scaled, so the beat only ever slows —
 * multiplying elapsed time by a falling rate makes the knife jump backwards.
 */

const BOARD = { x: 170, y: 1360, w: 740, h: 300 };
const PIVOT = { x: 880, y: 1300 };
/** Where the rhythm starts going, and where it settles. */
const DECAY_FROM = 120;
const DECAY_TO = 300;
const FAST = 0.16;
const SLOW = 0.045;

/** Accumulated phase. Monotonic by construction — it cannot run backwards. */
const phaseAt = (f: number) => {
  if (f <= DECAY_FROM) return FAST * f;
  const span = DECAY_TO - DECAY_FROM;
  const t = Math.min(f, DECAY_TO) - DECAY_FROM;
  // Integral of a rate falling linearly from FAST to SLOW.
  const ramp = FAST * t - ((FAST - SLOW) * t * t) / (2 * span);
  const after = f > DECAY_TO ? SLOW * (f - DECAY_TO) : 0;
  return FAST * DECAY_FROM + ramp + after;
};

const ChoppingBoard: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const phase = phaseAt(Math.max(0, frame - 30));
  // Down on the beat, up between. Amplitude never changes — only the timing.
  const lift = 0.5 + 0.5 * Math.cos(phase);
  const chops = Math.floor(phase / (Math.PI * 2));

  return (
    <AbsoluteFill name="The board" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={18} fill={T.soft} stroke={T.deep} strokeWidth={4} />
          <rect x={BOARD.x + 22} y={BOARD.y + 22} width={BOARD.w - 44} height={4} rx={2} fill={T.line} />

          {/* One mark per completed chop. Evenly spaced, then not. */}
          {Array.from({ length: Math.min(chops, 22) }, (_, i) => (
            <rect
              key={i}
              x={BOARD.x + 60 + i * 30}
              y={BOARD.y + 150}
              width={7}
              height={54}
              rx={3}
              fill={T.deep}
              opacity={0.55}
            />
          ))}
        </g>

        {/* The knife. Same arc every time, whatever the interval. */}
        <g
          opacity={up}
          transform={`rotate(${-4 - lift * 26} ${PIVOT.x} ${PIVOT.y})`}
        >
          <rect x={PIVOT.x - 470} y={PIVOT.y + 34} width={430} height={46} rx={6} fill={T.slate} />
          <rect x={PIVOT.x - 40} y={PIVOT.y + 30} width={150} height={30} rx={14} fill={T.ink} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X12TheChoppingBoard: React.FC = () => (
  <PersonReel
    code="X12"
    ground={T.tint}
    artefact={<ChoppingBoard />}
    hook="A boy who is good at nothing at school is handed a kitchen."
    hookColor={T.ink}
    cost="&ldquo;It gave me something that was mine and helped me go into school and feel like I was actually good at something.&rdquo;"
    costColor={T.deep}
    name="Loyle Carner"
    credential="Rapper. Runs a cookery school for teenagers with ADHD."
    moment="Diagnosed as a child — before anyone knew how to talk about it. His mother knew first."
    quote="It does a good job of taking your ADHD away, but the ADHD is basically all of you. You just become a bit of a zombie."
    source="Loyle Carner — The Big Issue, 20 August 2026"
    closing="The most honest account of medication in this series."
    signature="It works. The cost is real. He says both, and so does this."
  />
);
