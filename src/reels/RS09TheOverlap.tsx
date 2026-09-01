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
 * RS09 — the overlap nobody wants. Series RS, the evidence desk.
 *
 * ⚕ Clinical sign-off before posting, and a support signpost in the caption.
 *
 * SOURCE: Nature Outlook: ADHD, 21 January 2026 — genetic and clinical overlap
 * between ADHD and cannabis use disorder.
 *
 * THIS IS THE ONE THE COMMUNITY WILL NOT ENJOY, which is exactly why publishing
 * it is worth something. An account that only reports the flattering findings
 * has no standing when it reports the others.
 *
 * FRAMED AS SHARED LIABILITY, NEVER AS A WARNING TO AN INDIVIDUAL. A genetic
 * correlation between two conditions at population level says nothing about any
 * person's choices and implies no prediction about them. The copy is written so
 * that a viewer who uses cannabis is not being told anything about themselves.
 *
 * DO NOT SAY that ADHD causes cannabis use disorder, or the reverse. Shared
 * genetic liability means neither.
 */

const ROWS = [
  { t: "Genetic overlap", s: "the same variants raise the odds of both" },
  { t: "Clinical overlap", s: "the two are diagnosed together more than chance" },
  { t: "What that is not", s: "one causing the other, in either direction" },
  { t: "What it is not either", s: "a prediction about any individual person" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Shared liability" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            Nature Outlook: ADHD
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            21 January 2026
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
        <Beat hard color={T.ink} size={82}>
          ADHD and cannabis use disorder share genetic ground.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="Neither causes the other" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Shared liability means neither one causes the other.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        It means some of the same underlying variation raises the odds of both. That is a population statement and it predicts nothing about you.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS09TheOverlap: React.FC = () => (
  <AbsoluteFill name="RS09 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Neither causes the other">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS09"
          line="We publish the findings we would rather not have."
          signature="Nature, January 2026. If any of this is live for you right now, the National Alcohol and Other Drug Hotline is 1800 250 015."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
