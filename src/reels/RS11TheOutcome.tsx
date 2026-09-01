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
 * RS11 — the outcome nobody measures. Series RS, the evidence desk.
 *
 * SOURCE: the two adult-ADHD CBT meta-analyses behind Y05 — Knouse et al.,
 * J Consult Clin Psychol 2017, and López-Pinar et al., Behav Res Ther 2026 —
 * both of which found reliable improvement in symptoms and functioning, and
 * repeated failure to move quality of life.
 *
 * THE GENERALISATION IS THE REEL. Symptom scales are cheap, quick, validated
 * and fundable. "Did your life get better" is expensive, slow and nobody's
 * primary endpoint. So the field measures the first one and reports it, and the
 * second question stays open for decades.
 *
 * DO NOT SAY that treatment does not work. It moves the things that were
 * measured. The complaint is about what was chosen for measurement.
 */

const ROWS = [
  { t: "Symptom rating scales", s: "validated, quick, fundable — measured constantly" },
  { t: "Functioning", s: "measured often" },
  { t: "Quality of life", s: "measured, and repeatedly does not move" },
  { t: "Did your life get better", s: "almost never anyone's primary endpoint" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="What gets measured" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            Adult ADHD trials
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            what the endpoints actually are
          </text>
          <rect x={152} y={1164} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - AT - i * STEP) / 24);
          const y = 1240 + i * 112;
          return (
            <g key={r.t} opacity={on}>
              <rect x={152} y={y - 26} width={14} height={14} rx={4} fill={T.ember} />
              <text x={196} y={y} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.ink}>
                {r.t}
              </text>
              <text x={196} y={y + 42} fontFamily={grotesk} fontWeight={500} fontSize={27} fill={T.slate}>
                {r.s}
              </text>
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={86}>
          This field measures what is easy to measure.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="Not the same question" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Symptoms improving and life improving are not the same finding.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Both CBT meta-analyses found the first and not the second. That gap is a fact about the research, not about the people in it.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS11TheOutcome: React.FC = () => (
  <AbsoluteFill name="RS11 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Not the same question">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS11"
          line="Ask what the endpoint was."
          signature="Knouse et al. 2017 and López-Pinar et al. 2026. It is the question in Y05's caption, made into its own reel."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
