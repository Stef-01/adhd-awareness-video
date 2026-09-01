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
 * RS02 — they moved the age. Series RS, the evidence desk.
 *
 * One number in the diagnostic manual changed, and a measurable share of "the
 * ADHD explosion" is that edit. Then the turn, which is the only reason this is
 * a reel and not a smug fact: the people the new criterion found were just as
 * unwell as the ones it already had.
 *
 * READ IN FULL 31 AUGUST 2026, not from a press release:
 *   Cortese S. "Incidence of ADHD Diagnoses on the Rise—Good or Bad News?"
 *   JAMA Network Open, published 8 April 2026.
 *   doi:10.1001/jamanetworkopen.2026.5784. Open access, CC-BY.
 *
 * It is an INVITED COMMENTARY, not the primary study, and the end card says so.
 * The study it discusses is Cui et al., JAMA Netw Open 2026;9(4):e265775 —
 * linked administrative data on more than 2.7 million people aged 3–29 in
 * British Columbia, incidence rising 2003–2023, accelerating after 2013 and
 * after COVID, steepest among female adolescents and young adults.
 *
 * The figures on screen: extending age-of-onset from 7 to 12 was associated
 * with estimated prevalence moving from 7.38% to 10.84% (Vande Voort et al.,
 * JAACAP 2014) — and later-onset youth "did not differ from those with an
 * earlier onset in terms of symptom severity or patterns of psychiatric
 * comorbidity".
 *
 * THE TWO BARS MUST BE EXACTLY EQUAL. They are drawn from one constant, not two
 * that happen to match, for the same reason Z12's panels share one opacity: the
 * whole claim is that there is no difference, and a two-pixel discrepancy would
 * be the viewer's takeaway.
 *
 * DO NOT SAY that the criterion change explains the rise. Cortese's word is
 * "among" — it was among the factors. The reel's end card is built around that
 * one word.
 *
 * REVIEW BY: August 2027, or when Cui et al. is replicated outside BC.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const FLIP_AT = 100;
const FLIP_OVER = 18;
const PREV_AT = 170;
const BARS_AT = 250;

/** One value. Both bars. See the note above. */
const BAR_H = 150;
const BAR_Y = 1730;

const Bar: React.FC<{ x: number; grown: number; label: string }> = ({ x, grown, label }) => (
  <g>
    <rect
      x={x}
      y={BAR_Y - BAR_H * grown}
      width={190}
      height={BAR_H * grown}
      rx={8}
      fill={T.ember}
    />
    <text
      x={x + 95}
      y={BAR_Y + 42}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={600}
      fontSize={26}
      fill={T.slate}
    >
      {label}
    </text>
  </g>
);

const TheCriterion: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const flip = interpolate(frame, [FLIP_AT, FLIP_AT + FLIP_OVER], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const prev = smooth((frame - PREV_AT) / 26);
  const grown = interpolate(frame, [BARS_AT, BARS_AT + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <AbsoluteFill name="The criterion" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <clipPath id="rs02-age">
            <rect x={752} y={1078} width={160} height={110} />
          </clipPath>
        </defs>

        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={190} rx={12} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={150} y={1080} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            DIAGNOSTIC CRITERION
          </text>
          <text x={150} y={1160} fontFamily={grotesk} fontWeight={500} fontSize={40} fill={T.ink}>
            Symptoms present before age
          </text>
        </g>

        {/* The edit. It does not fade — a manual is revised, not dissolved. */}
        <g clipPath="url(#rs02-age)" opacity={up}>
          <text x={764} y={1168 + flip * 110} fontFamily={slab} fontWeight={700} fontSize={92} fill={T.ink}>
            7
          </text>
          <text x={764} y={1168 - 110 + flip * 110} fontFamily={slab} fontWeight={700} fontSize={92} fill={T.ember}>
            12
          </text>
        </g>

        <g opacity={prev}>
          <text x={150} y={1330} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            ESTIMATED PREVALENCE
          </text>
          <text x={150} y={1420} fontFamily={slab} fontWeight={700} fontSize={72} fill={T.slate}>
            7.38%
          </text>
          <text x={430} y={1420} fontFamily={slab} fontWeight={700} fontSize={72} fill={T.muted}>
            →
          </text>
          <text x={530} y={1420} fontFamily={slab} fontWeight={700} fontSize={72} fill={T.ember}>
            10.84%
          </text>
        </g>

        {/* Same height, from one constant. The claim is that there is no gap. */}
        <g opacity={grown}>
          <text x={150} y={1520} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            SYMPTOM SEVERITY
          </text>
          {/* A baseline, so two equal bars read as a measurement rather than
              as two decorative blocks that happen to match. */}
          <rect x={140} y={BAR_Y} width={500} height={3} fill={T.line} />
          <Bar x={150} grown={grown} label="onset before 7" />
          <Bar x={390} grown={grown} label="onset 7 to 12" />
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={80}>
          Part of the reason more people are diagnosed is that the rulebook
          changed one number.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const JustAsUnwell: React.FC = () => (
  <AbsoluteFill name="Just as unwell" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        The people it found were just as unwell.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Later-onset youth did not differ from earlier-onset youth in symptom
        severity, or in psychiatric comorbidity.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS02TheyMovedTheAge: React.FC = () => (
  <AbsoluteFill name="RS02 They moved the age" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="The criterion">
        <TheCriterion />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Just as unwell">
        <JustAsUnwell />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS02"
          line="It was among the factors. Not the explanation."
          signature="Cortese, JAMA Network Open, April 2026 — a commentary on Cui et al., 2.7 million people in British Columbia."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
