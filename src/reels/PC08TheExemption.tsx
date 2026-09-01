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
 * PC08 — the exemption forms. Series PC, on screen.
 *
 * ⚕ Clinical sign-off before posting.
 *
 * Every time an athlete says they have ADHD, somebody replies that it is a
 * performance drug. This reel is the paperwork that answers them, and the
 * paperwork is the argument: you cannot get an exemption for a condition you
 * have not been diagnosed with, and the diagnosis has to come first.
 *
 * ALL SOURCED FROM SPORT INTEGRITY AUSTRALIA, the Commonwealth agency, checked
 * 31 August 2026:
 *  · ADHD stimulants — methylphenidate, dexamphetamine, lisdexamfetamine — are
 *    prohibited in-competition, and permitted out-of-competition unless
 *    otherwise specified.
 *  · An athlete with diagnosed ADHD may apply for a Therapeutic Use Exemption,
 *    reviewed by ASDMAC, the Australian Sports Drug Medical Advisory Committee.
 *  · "A TUE cannot be approved for an undiagnosed condition" — the formal,
 *    documented diagnosis must exist before the medication starts.
 *  · ASDMAC has 21 days to decide, where the medical evidence is complete.
 *  · A TUE granted by ASDMAC is valid at national level only; international
 *    athletes need theirs recognised by their International Federation.
 *  · Sport Integrity Australia media statement, 13 July 2026: "ADHD medication
 *    warning for athletes" — using it without a formal diagnosis or
 *    prescription carries serious anti-doping consequences.
 *
 * WHY THE FORM IS THE HERO. The accusation is "so it is a performance drug".
 * The answer is not a denial, it is an administrative fact: a whole
 * Commonwealth process exists to distinguish treatment from doping, it starts
 * with a diagnosis nobody can fake into it, and athletes go through it.
 *
 * DO NOT SAY any dose, and do not tell any athlete what to do — the reel points
 * at Sport Integrity Australia and stops. Z05's rule applies here too: nothing
 * that reads as instruction about non-medical use.
 *
 * REVIEW BY: February 2027, or whenever the WADA Prohibited List is reissued.
 */

const STEPS = [
  { n: "01", t: "Diagnosis first", s: "a TUE cannot be approved for an undiagnosed condition" },
  { n: "02", t: "Apply to ASDMAC", s: "the Australian Sports Drug Medical Advisory Committee" },
  { n: "03", t: "21 days to decide", s: "if the medical evidence is complete" },
  { n: "04", t: "National level only", s: "international athletes need it recognised again" },
];

const AT = 70;
const STEP = 58;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The form" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={700} rx={8} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <rect x={110} y={1030} width={860} height={10} fill={T.bronze} />
          <text x={152} y={1100} fontFamily={slab} fontWeight={700} fontSize={40} fill={T.ink}>
            Therapeutic Use Exemption
          </text>
          <text x={152} y={1144} fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.muted}>
            Sport Integrity Australia
          </text>
          <rect x={152} y={1178} width={776} height={2} fill={T.line} />
        </g>

        {STEPS.map((st, i) => {
          const on = smooth((frame - AT - i * STEP) / 24);
          const y = 1256 + i * 118;
          return (
            <g key={st.n} opacity={on}>
              <text x={152} y={y} fontFamily={slab} fontWeight={700} fontSize={30} fill={T.ember}>
                {st.n}
              </text>
              <text x={228} y={y} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.ink}>
                {st.t}
              </text>
              <text x={228} y={y + 40} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.slate}>
                {st.s}
              </text>
              <rect x={152} y={y + 66} width={776} height={2} fill={T.line} />
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          Every athlete who says it gets told it is a performance drug.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const YouCannotFakeIn: React.FC = () => (
  <AbsoluteFill name="You cannot fake into it" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        You cannot get an exemption for a condition you have not been diagnosed
        with.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        The diagnosis has to exist before the medication does. That is the first
        line of the form.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC08TheExemption: React.FC = () => (
  <AbsoluteFill name="PC08 The exemption forms" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="The form">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="You cannot fake into it">
        <YouCannotFakeIn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC08"
          line="A whole Commonwealth process exists to tell treatment from doping."
          signature="Sport Integrity Australia. If you compete, check Global DRO and talk to your doctor — not to us, and not to a comment section."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
