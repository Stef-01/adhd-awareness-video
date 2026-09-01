import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * S05 — it is not more common, it is more noticed. Evidence grade T1.
 *
 * Device: split. Two strokes drawn at the same time, same speed, same weight
 * and — critically — the same colour, so that for most of the reel you cannot
 * tell which is which. One climbs. One is dead flat. The gap between them is
 * the entire content.
 *
 * The flat line only names itself in the last stretch. The turn is the moment
 * you realise it is not an error, and that only lands if nothing has labelled
 * it for you beforehand.
 */

const X0 = 130;
const X1 = 950;
const START_Y = 1620;
const TOP_Y = 1120;
const BASE = 1700;

const DRAW_FROM = 40;
const DRAW_TO = 300;
const NAME_AT = 306;

/** Path length for the dash reveal. Generous — over-length only delays nothing. */
const SPAN = X1 - X0;

const TwoLines: React.FC = () => {
  const frame = useReelFrame();
  const drawn = smooth((frame - DRAW_FROM) / (DRAW_TO - DRAW_FROM));
  const named = smooth((frame - NAME_AT) / 26);

  // The climbing line eases upward; the flat one does not move at all.
  const climb = `M ${X0} ${START_Y} C ${X0 + 300} ${START_Y - 40}, ${X1 - 300} ${TOP_Y + 150}, ${X1} ${TOP_Y}`;
  const flat = `M ${X0} ${START_Y} L ${X1} ${START_Y}`;
  const len = SPAN * 1.25;

  return (
    <AbsoluteFill name="Two lines" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={X0} y={BASE} width={SPAN} height={5} rx={2} fill={T.slate} />
        <text x={X0} y={BASE + 48} fontFamily={grotesk} fontWeight={600} fontSize={28} fill={T.grey}>
          1994
        </text>
        <text
          x={X1}
          y={BASE + 48}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={28}
          fill={T.grey}
        >
          today
        </text>

        {/* Same colour and weight until the very end. */}
        <path
          d={climb}
          fill="none"
          stroke={T.grey}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={(1 - drawn) * len}
        />
        <path
          d={flat}
          fill="none"
          stroke={named > 0 ? T.band : T.grey}
          strokeOpacity={1}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={(1 - drawn) * len}
        />

        <text
          x={X1}
          y={TOP_Y - 26}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill={T.paper}
          opacity={named}
        >
          diagnoses
        </text>
        <text
          x={X1}
          y={START_Y - 26}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill={T.band}
          opacity={named}
        >
          prevalence
        </text>

        <Mug x={100} y={1866} color={T.slate} scale={0.58} />
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          The number of people with ADHD has not changed in thirty years.
        </Beat>
        <Sub at={330} color={T.band}>
          Diagnoses are up. Prevalence is flat. Both are true.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const TheRiseIsDetection: React.FC = () => (
  <AbsoluteFill name="Detection" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>The rise is detection.</Beat>
      <Sub at={44} color={T.paper} size={56}>
        Mostly adults. Mostly women. And it does not vary by country, which is
        also the end of the &ldquo;American cultural construct&rdquo; argument.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const S05TwoLines: React.FC = () => (
  <AbsoluteFill name="S05 It is not more common" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={272} name="Two lines">
        <TwoLines />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Detection">
        <TheRiseIsDetection />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="S05"
          line="Over-diagnosis and under-diagnosis are happening at once, in different groups."
          signature="That is a harder message than either side wants."
          send="Send this to both people arguing about it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
