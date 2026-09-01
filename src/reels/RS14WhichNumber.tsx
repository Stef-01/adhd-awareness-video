import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * RS14 — which number is the headline using? Series RS, the evidence desk.
 *
 * The media-literacy keystone of the series. Three quantities that get called
 * "ADHD is rising", stacked, each with its own trajectory drawn beside it. Only
 * one of them is prevalence, and prevalence is the flat one.
 *
 * SOURCES, via Cortese, JAMA Network Open, 8 April 2026 (open access, read in
 * full): epidemiological prevalence measured in representative samples with
 * criterion-standard tools is approximately 5% in children and 3% in adults
 * (Faraone et al., World Federation of ADHD International Consensus Statement,
 * 2021); administrative prevalence — what appears in health records — is
 * "typically lower than epidemiological prevalence" across countries. The
 * prescription trajectory is RS03's: AFR 11 April 2026 and ABC 19 April 2026.
 *
 * THE THREE LINES ARE DRAWN TO THE SAME SCALE. That is the entire device. Put
 * them on separate axes and the flat one stops looking flat, which is exactly
 * the trick the reel is about.
 *
 * DO NOT SAY that diagnoses rising is bad, or that it is good. RS02 covers why
 * both readings are available. This reel is only about which noun the headline
 * has quietly swapped in.
 *
 * REVIEW BY: when the next PBS or AIHW release lands.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const X0 = 430;
const X1 = 930;

/** Same scale for all three. Separate axes would undo the point. */
const LINES = [
  { label: "PREVALENCE", note: "~5% children, ~3% adults", rise: 0.03, y: 1140, at: 70, color: "ink" },
  { label: "DIAGNOSES", note: "up", rise: 0.42, y: 1330, at: 150, color: "bronze" },
  { label: "PRESCRIPTIONS", note: "up much more", rise: 0.92, y: 1520, at: 230, color: "ember" },
];

const Artefact: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Three numbers" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {LINES.map((l) => {
          const on = smooth((frame - l.at) / 22);
          const drawn = interpolate(frame, [l.at + 14, l.at + 74], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          });
          const stroke = l.color === "ink" ? T.ink : l.color === "bronze" ? T.bronze : T.ember;
          const endY = l.y - l.rise * 120;
          return (
            <g key={l.label} opacity={on}>
              <text x={150} y={l.y - 14} fontFamily={grotesk} fontWeight={700} fontSize={30} letterSpacing={2} fill={stroke}>
                {l.label}
              </text>
              <text x={150} y={l.y + 26} fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.muted}>
                {l.note}
              </text>
              <rect x={X0} y={l.y + 6} width={X1 - X0} height={2} fill={T.line} />
              <line
                x1={X0}
                y1={l.y}
                x2={X0 + (X1 - X0) * drawn}
                y2={l.y + (endY - l.y) * drawn}
                stroke={stroke}
                strokeWidth={9}
                strokeLinecap="round"
              />
            </g>
          );
        })}

        <text
          x={150}
          y={1700}
          fontFamily={slab}
          fontWeight={700}
          fontSize={40}
          fill={T.ink}
          opacity={smooth((frame - 330) / 30)}
        >
          Only one of those is prevalence.
        </text>
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          Three different numbers all get called &ldquo;ADHD is rising&rdquo;.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const TheFlatOne: React.FC = () => (
  <AbsoluteFill name="The flat one" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        And prevalence is the flat one.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Measured in representative samples with proper diagnostic tools:
        about 5% of children, about 3% of adults.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS14WhichNumber: React.FC = () => (
  <AbsoluteFill name="RS14 Which number is the headline using" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={400} name="Three numbers">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The flat one">
        <TheFlatOne />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS14"
          line="Ask which of the three the headline is using."
          signature="Faraone et al. 2021, in Cortese, JAMA Network Open, April 2026. All three lines here are drawn to the same scale."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
