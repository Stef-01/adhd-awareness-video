import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * RS03 — scripts are not people. Series RS, the evidence desk.
 *
 * Two numbers and the division between them. 4.1 million prescriptions is the
 * number in the headline; 530,537 patients is the number underneath it. A
 * person on a monthly script generates twelve data points a year, so the two
 * quantities cannot be compared and are compared constantly.
 *
 * SOURCE: Australian Financial Review, 11 April 2026, on PBS data — 4.1m
 * scripts to 530,537 patients in 2023, against 3.2m to 413,753 in 2022.
 * ABC News, 19 April 2026: the share of adults filling ADHD prescriptions has
 * risen more than six-fold since 2017.
 *
 * DO NOT SAY that the rise is only an artefact of counting. It is not, and the
 * payoff says so explicitly — patients rose from 413,753 to 530,537 in a single
 * year, which is a real increase in people. The reel is about which of the two
 * numbers gets printed, not about denying the trend.
 *
 * WHY THE DIVISION IS ON SCREEN. 4.1m ÷ 530,537 is about eight, and eight
 * scripts a year per patient is roughly what a monthly-ish repeat looks like.
 * Showing the arithmetic is the whole argument; asserting it is not.
 *
 * REVIEW BY: when the next PBS year lands. The 2024 figures will date this.
 */

const REVEAL_B = 110;
const DIVIDE_AT = 210;

const TwoNumbers: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const second = smooth((frame - REVEAL_B) / 26);
  const divided = smooth((frame - DIVIDE_AT) / 30);

  return (
    <AbsoluteFill name="Two numbers" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <text x={150} y={1094} fontFamily={grotesk} fontWeight={600} fontSize={20} letterSpacing={4} fill={T.muted}>
            PRESCRIPTIONS, 2023
          </text>
          <text x={150} y={1200} fontFamily={slab} fontWeight={700} fontSize={110} fill={T.ember}>
            4,100,000
          </text>
        </g>

        <g opacity={second}>
          <text x={150} y={1330} fontFamily={grotesk} fontWeight={600} fontSize={20} letterSpacing={4} fill={T.muted}>
            PATIENTS, 2023
          </text>
          <text x={150} y={1436} fontFamily={slab} fontWeight={700} fontSize={110} fill={T.ink}>
            530,537
          </text>
        </g>

        {/* The arithmetic, done on screen. Asserting it would not work. */}
        <g opacity={divided}>
          <rect x={150} y={1512} width={780} height={3} fill={T.line} />
          <text x={150} y={1610} fontFamily={grotesk} fontWeight={500} fontSize={44} fill={T.slate}>
            about eight scripts each, a year
          </text>
          <text x={150} y={1690} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.muted}>
            which is what a monthly repeat looks like
          </text>
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={80}>
          Four point one million prescriptions. Five hundred and thirty thousand
          patients.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const TheRiseIsReal: React.FC = () => (
  <AbsoluteFill name="The rise is real" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        The rise is real. It is just not eight times as many people.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        A year earlier: 3.2 million scripts, 413,753 patients. The patient number
        moved too.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS03ScriptsNotPeople: React.FC = () => (
  <AbsoluteFill name="RS03 Scripts are not people" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={320} name="Two numbers">
        <TwoNumbers />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The rise is real">
        <TheRiseIsReal />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS03"
          line="Ask which number the headline is using."
          signature="AFR, 11 April 2026, on PBS data. Three quantities get swapped in these stories — prevalence, diagnoses, scripts."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
