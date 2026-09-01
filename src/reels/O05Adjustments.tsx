import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * O05 — what you are allowed to ask for.
 *
 * Device: inventory. Four adjustments, four price tags, every one of them $0.
 * Then a fifth line whose figure is not zero.
 *
 * WHY THE FIFTH NUMBER OVERFLOWS. The brief wants a real contrast, and the
 * honest problem is that we do not have a sourced figure for what it costs an
 * employer when someone cannot do the job. Rather than invent one — the slate's
 * evidence standard does not allow that — the fifth tag runs off the edge of
 * the frame while it is still counting. It is plainly rhetorical rather than
 * a statistic, and it lands harder than a number would.
 */

const ASKS = [
  "Written instructions, not verbal",
  "Deadlines with checkpoints",
  "A quiet space — or permission for noise",
  "A flexible start time",
];

const TOP = 1090;
const ROW = 112;
const LANDS = [46, 84, 122, 160];
const FIFTH = 232;

const Row: React.FC<{ i: number; text: string }> = ({ i, text }) => {
  const frame = useReelFrame();
  const y = TOP + i * ROW;
  const on = smooth((frame - LANDS[i]) / 22);

  return (
    <g opacity={on} transform={`translate(${(1 - on) * -30} 0)`}>
      <text x={150} y={y} fontFamily={grotesk} fontWeight={600} fontSize={34} fill={T.ink}>
        {text}
      </text>
      <text
        x={946}
        y={y}
        textAnchor="end"
        fontFamily={slab}
        fontWeight={700}
        fontSize={44}
        fill={T.bronze}
        opacity={smooth((frame - LANDS[i] - 10) / 20)}
      >
        $0
      </text>
    </g>
  );
};

/** The fifth number. Still counting when it leaves the frame. */
const Overflow: React.FC = () => {
  const frame = useReelFrame();
  const on = smooth((frame - FIFTH) / 22);
  // Sixteen digits at 132px is about 1390px wide against a 1080px canvas, so
  // it is off the right edge long before it stops growing. At 92px and nine
  // digits the first cut fitted comfortably on screen and read as a real
  // figure — $142,795,384 — which is precisely the fabricated statistic this
  // treatment exists to avoid.
  const digits = Math.max(0, Math.min(16, Math.floor((frame - FIFTH - 14) / 9)));
  const shown = "1427953846215730".slice(0, digits);

  return (
    <g opacity={on}>
      <rect x={150} y={TOP + 3.4 * ROW} width={796} height={3} rx={1.5} fill={T.line} />
      <text
        x={150}
        y={TOP + 4 * ROW}
        fontFamily={grotesk}
        fontWeight={700}
        fontSize={34}
        fill={T.ink}
      >
        What it costs them if you cannot do the job
      </text>
      {/* Left-anchored on purpose: it grows rightward, past the canvas. */}
      <text
        x={150}
        y={TOP + 4 * ROW + 104}
        fontFamily={slab}
        fontWeight={700}
        fontSize={132}
        fill={T.ember}
      >
        ${shown}
      </text>
    </g>
  );
};

const TheList: React.FC = () => (
  <AbsoluteFill name="The list" style={{ backgroundColor: T.stone }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {ASKS.map((text, i) => (
        <Row key={text} i={i} text={text} />
      ))}
      <Overflow />
      <Mug x={100} y={1866} color={T.axis} scale={0.6} />
    </svg>

    <Copy>
      <Beat color={T.ink}>You are allowed to ask for these.</Beat>
      <Sub at={276} color={T.bronze}>
        In Australia these sit under reasonable adjustments.
      </Sub>
    </Copy>
  </AbsoluteFill>
);

const NotAConfession: React.FC = () => (
  <AbsoluteFill name="Not a confession" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper}>Asking is not a confession.</Beat>
      <Sub at={44} color={T.band} size={56}>
        The four cheapest things on that list are also the ones most often
        granted.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const O05Adjustments: React.FC = () => (
  <AbsoluteFill name="O05 What you are allowed to ask for" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={266} name="The list">
        <TheList />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="Not a confession">
        <NotAConfession />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="O05"
          line="Reasonable adjustments are a legal concept, not a favour."
          signature="Four of those cost nothing. Somebody still has to ask."
          send="Send this to your manager before the next review."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
