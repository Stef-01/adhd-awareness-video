import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * L02 — your postcode should not decide.
 *
 * Device: artefact. One unbroken shot of a search field. The first postcode
 * returns a screenful. The second returns a spinner that never resolves, and
 * the reel ends while it is still going.
 *
 * WHY A SPINNER AND NOT "NO RESULTS". The brief's DO NOT SAY is: never promise
 * or deny coverage in a specific town. A zero-results state next to a real
 * postcode is a claim about that town. A spinner is a claim about the wait,
 * which is the actual argument — "in others there is a six-month list" — and
 * it is the more uncomfortable image anyway.
 */

const FIELD = { x: 130, y: 1080, w: 820, h: 116 };
const ROWS = 8;

/** Reel frames. One continuous sequence, no cuts. */
const TYPE_ONE = 30;
const RESULTS = 84;
const CLEAR = 178;
const TYPE_TWO = 206;
const SPIN = 258;

const typed = (frame: number, at: number, text: string) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor((frame - at) / 10))));

const Result: React.FC<{ i: number; on: number }> = ({ i, on }) => {
  const y = 1252 + i * 70;
  return (
    <g opacity={on} transform={`translate(${(1 - on) * -24} 0)`}>
      <rect x={130} y={y} width={820} height={58} rx={12} fill={T.stone} />
      <circle cx={172} cy={y + 29} r={16} fill={T.bronze} />
      <rect x={204} y={y + 17} width={300} height={13} rx={6} fill={T.slate} />
      <rect x={204} y={y + 38} width={186} height={9} rx={4} fill={T.axis} />
    </g>
  );
};

/** The whole reel, in one shot. */
const TheSearch: React.FC = () => {
  const frame = useReelFrame();

  // The first query's results are wiped when the field is cleared, and never
  // come back — the second half of the shot has nothing in the results area
  // except the spinner.
  const wiped = smooth((frame - CLEAR) / 18);
  const query =
    frame < CLEAR
      ? typed(frame, TYPE_ONE, "3000")
      : typed(frame, TYPE_TWO, "2880");

  const spin = smooth((frame - SPIN) / 22);

  return (
    <AbsoluteFill name="The search" style={{ backgroundColor: T.paper }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect
          x={FIELD.x}
          y={FIELD.y}
          width={FIELD.w}
          height={FIELD.h}
          rx={58}
          fill={T.stone}
          stroke={T.line}
          strokeWidth={3}
          opacity={smooth(frame / 24)}
        />
        <g opacity={smooth((frame - 10) / 20)}>
          <circle cx={200} cy={1132} r={19} fill="none" stroke={T.muted} strokeWidth={7} />
          <line x1={214} y1={1146} x2={230} y2={1162} stroke={T.muted} strokeWidth={7} strokeLinecap="round" />
        </g>
        <text
          x={268}
          y={1156}
          fontFamily={slab}
          fontWeight={700}
          fontSize={54}
          fill={T.ink}
        >
          {query}
        </text>

        <g opacity={1 - wiped}>
          {Array.from({ length: ROWS }, (_, i) => (
            <Result key={i} i={i} on={smooth((frame - RESULTS - i * 9) / 20)} />
          ))}
        </g>

        {/* Still going when the reel ends. 51 reel frames a revolution is
            about 1.2s on screen — a real spinner, not a strobe. */}
        <g opacity={spin} transform={`translate(540 1500)`}>
          <circle cx={0} cy={0} r={46} fill="none" stroke={T.line} strokeWidth={11} />
          <path
            d="M 46 0 A 46 46 0 0 1 0 46"
            fill="none"
            stroke={T.bronze}
            strokeWidth={11}
            strokeLinecap="round"
            transform={`rotate(${frame * 7})`}
          />
        </g>

        <Mug x={986} y={1856} color={T.slate} scale={0.62} />
      </svg>

      <Copy>
        <Beat color={T.ink}>
          In some towns there is nobody. In others there is a six-month list.
        </Beat>
        <Sub at={300} color={T.bronze}>
          Online options exist. Most people cannot tell which are legitimate.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

export const L02Postcode: React.FC = () => (
  <AbsoluteFill name="L02 Your postcode should not decide" style={{ backgroundColor: T.paper }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={430} name="The search">
        <TheSearch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="L02"
          line="That is what a vetted list is for."
          signature="Fragmentation is not evenly distributed."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
