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
 * RS04 — ninety-seven and a half per cent. Series RS, the evidence desk.
 *
 * ⚕ Clinical sign-off before this is posted.
 *
 * Two life stages, two bars, and a caveat that is on screen rather than in the
 * caption. D03 covers the monthly cycle; this is the other two moments, and one
 * of the numbers is close to unanimous.
 *
 * SOURCE: Osianlis et al., Monash University, 2026 — survey of ADHD in females
 * across hormonal life stages. 70.4% of participants perceived a worsening of
 * symptoms postpartum; 97.5% at menopause. Australian research.
 *
 * WHY THE WORD ON SCREEN IS "SAID". This is self-reported perception, collected
 * from people engaged enough to complete a survey about it, not measured
 * symptom change against a baseline. A 97.5% figure presented as measurement
 * would be the most over-claimed number on either slate. The caveat therefore
 * sits inside the artefact, in the same visual weight as the numbers, and the
 * payoff is about the gap between "said" and "were".
 *
 * DO NOT SAY that menopause causes ADHD to worsen, or imply any treatment
 * conclusion — including anything about hormone therapy, which this study does
 * not address and which is a clinical decision.
 *
 * REVIEW BY: when a measured-outcome study lands. That is the reel's own ask.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const BARS = [
  { label: "POSTPARTUM", pct: 70.4, y: 1160, at: 80 },
  { label: "MENOPAUSE", pct: 97.5, y: 1400, at: 170 },
];

const X0 = 150;
const W = 780;

const Artefact: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Two life stages" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {BARS.map((b) => {
          const on = smooth((frame - b.at) / 22);
          const grown = interpolate(frame, [b.at + 10, b.at + 74], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          });
          return (
            <g key={b.label} opacity={on}>
              <text x={X0} y={b.y - 16} fontFamily={grotesk} fontWeight={600} fontSize={20} letterSpacing={4} fill={T.muted}>
                {b.label}
              </text>
              <rect x={X0} y={b.y} width={W} height={58} rx={29} fill={T.line} />
              <rect x={X0} y={b.y} width={W * (b.pct / 100) * grown} height={58} rx={29} fill={T.ember} />
              <text
                x={X0}
                y={b.y + 148}
                fontFamily={slab}
                fontWeight={700}
                fontSize={92}
                fill={T.ink}
                opacity={grown}
              >
                {b.pct}%
              </text>
              <text
                x={X0 + 260}
                y={b.y + 148}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={30}
                fill={T.slate}
                opacity={grown}
              >
                said it got worse
              </text>
            </g>
          );
        })}

        {/* The caveat is in the artefact, at the weight of the numbers. */}
        <g opacity={smooth((frame - 300) / 30)}>
          <rect x={X0} y={1640} width={W} height={130} rx={12} fill={T.ink} />
          {[
            "Self-reported perception, not measured",
            "symptom change. Said — not were.",
          ].map((ln, i) => (
            <text key={ln} x={X0 + 32} y={1692 + i * 40} fontFamily={grotesk} fontWeight={600} fontSize={30} fill={T.band}>
              {ln}
            </text>
          ))}
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          Almost every woman surveyed said menopause made it worse.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const NobodyMeasured: React.FC = () => (
  <AbsoluteFill name="Nobody measured it" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Nobody has run the measured version.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Which is the finding underneath the finding — two life stages this
        common, and the evidence is a survey.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS04HormonalStages: React.FC = () => (
  <AbsoluteFill name="RS04 Ninety-seven and a half per cent" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={360} name="Two life stages">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Nobody measured it">
        <NobodyMeasured />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS04"
          line="Perception data is worth having. It is not measurement."
          signature="Osianlis et al., Monash University, 2026. Australian research. General information, not medical advice."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
