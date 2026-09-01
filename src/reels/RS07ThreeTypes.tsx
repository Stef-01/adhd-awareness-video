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
 * RS07 — three types? Not yet. Series RS, the evidence desk.
 *
 * ⚠ DELIBERATELY LIGHT ON THE 2026 PAPER. A study claiming three ADHD biotypes
 * from brain scans circulated widely in March 2026 and we have not read it —
 * only the coverage. So this reel does not describe its methods, its n, or its
 * findings, and it names no authors. What it does instead is state the pattern
 * these claims follow, which is established and which S04 already documented.
 *
 * If someone reads the paper and it holds up, this reel is wrong and should be
 * replaced with one that says so. That is the honest position and the end card
 * says it out loud.
 *
 * DO NOT SAY the study is bad. We have not read it. The claim here is about the
 * base rate of subtype-from-scan findings, not about anyone's work.
 */

const ROWS = [
  { t: "A scan study finds subtypes", s: "usually two to four of them" },
  { t: "The press release lands", s: "'scientists discover types of ADHD'" },
  { t: "Replication is attempted", s: "in a different sample, by other people" },
  { t: "The subtypes do not reappear", s: "and the story is never written" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The pattern" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            What usually happens next
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            the shape of the last several rounds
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
        <Beat hard color={T.ink} size={84}>
          Every few years, someone finds the types of ADHD.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="Not yet" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        This one might be different. We have not read it.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        That is why this reel does not describe it. If it replicates, this reel is wrong and gets replaced.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS07ThreeTypes: React.FC = () => (
  <AbsoluteFill name="RS07 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Not yet">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS07"
          line="Wait for the replication, not the press release."
          signature="See S04 — the biomarker that evaporated. The pattern is the claim here, not any particular study."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
