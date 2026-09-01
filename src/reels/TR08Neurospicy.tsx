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
 * TR08 — neurospicy. Series TR, the feed.
 *
 * One word at the top and two jobs underneath it. As identity and advocacy the
 * word works and belongs to the people using it. As a research category it does
 * not work, and there is now a citable argument for why.
 *
 * SOURCE, and it is a strong one: Cortese, JAMA Network Open, 8 April 2026
 * (open access, read in full). On neurodiversity and neurodivergence — "these
 * terms... are not clinical diagnoses. Their usage varies substantially across
 * studies, with some applying them exclusively to autism, others to both autism
 * and ADHD, and still others extending them to a broader range of conditions."
 * He concludes that "future research should endeavor not to use neurodiversity
 * or neurodivergence as clinical concepts."
 *
 * THE REEL DOES NOT PICK A SIDE, because there is no conflict to resolve once
 * the two jobs are separated. A word can be exactly right for describing
 * yourself to a friend and useless for defining a study population. That is a
 * property of most identity language and it is not a criticism of anyone.
 *
 * DO NOT SAY that anyone should stop calling themselves anything. Cortese's
 * argument is about research categories and clinical practice, and the reel
 * says so explicitly, twice, because this is exactly the reel that will get
 * clipped without its second half.
 *
 * REVIEW BY: August 2027.
 */

const COLS = [
  {
    x: 130,
    head: "as identity",
    verdict: "works",
    color: "blue",
    lines: [["a word people chose", "for themselves"], ["shorter than the", "alternatives"], ["does advocacy", "work"]],
  },
  {
    x: 560,
    head: "as a research category",
    verdict: "does not",
    color: "ember",
    lines: [["means autism to some", "studies"], ["autism and ADHD", "to others"], ["and far more", "to others again"]],
  },
];

const AT = 90;
const STEP = 40;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="One word, two jobs" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <text x={540} y={1110} textAnchor="middle" fontFamily={slab} fontWeight={700} fontSize={86} fill={T.ink}>
            neurospicy
          </text>
          <rect x={200} y={1148} width={680} height={2} fill={T.line} />
        </g>

        {COLS.map((c) => {
          const accent = c.color === "blue" ? T.blue : T.ember;
          return (
            <g key={c.head}>
              <text
                x={c.x}
                y={1240}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={19}
                letterSpacing={3}
                fill={T.muted}
                opacity={smooth((frame - AT) / 20)}
              >
                {c.head.toUpperCase()}
              </text>
              <text
                x={c.x}
                y={1312}
                fontFamily={slab}
                fontWeight={700}
                fontSize={52}
                fill={accent}
                opacity={smooth((frame - AT - 16) / 20)}
              >
                {c.verdict}
              </text>
              {c.lines.map((pair, i) =>
                pair.map((ln, j) => (
                  <text
                    key={ln}
                    x={c.x}
                    y={1400 + i * 104 + j * 38}
                    fontFamily={grotesk}
                    fontWeight={500}
                    fontSize={29}
                    fill={T.slate}
                    opacity={smooth((frame - AT - 40 - i * STEP) / 22)}
                  >
                    {ln}
                  </text>
                )),
              )}
            </g>
          );
        })}

        <text
          x={150}
          y={1790}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={27}
          fill={T.muted}
          opacity={smooth((frame - 300) / 30)}
        >
          Cortese, JAMA Network Open, 8 April 2026
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          One word is being asked to do two completely different jobs.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const NotAboutPeople: React.FC = () => (
  <AbsoluteFill name="Not about people" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        Describe yourself however you like. That is not what the argument is
        about.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        The case against is a case about research categories — a word that means
        three different populations cannot define a study.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR08Neurospicy: React.FC = () => (
  <AbsoluteFill name="TR08 Neurospicy" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="One word, two jobs">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Not about people">
        <NotAboutPeople />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR08"
          line="A word can be right for you and useless for a study."
          signature="Both at once. Cortese's argument is about research, not about anyone's language for themselves."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
