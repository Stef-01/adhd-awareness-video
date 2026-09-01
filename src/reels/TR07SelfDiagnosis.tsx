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
 * TR07 — self-diagnosis, argued properly. Series TR, the feed.
 *
 * Both cases at full strength, in the Z03 manner, and no resolution. Z04
 * already established that self-recognition is not self-diagnosis; this reel
 * goes further and puts the actual arguments on screen.
 *
 * The "against" column is not a caricature: self-report instruments genuinely
 * have poor specificity, and the conditions that mimic ADHD — sleep disorders,
 * anxiety, depression, trauma, thyroid problems — are precisely the ones a
 * person most wants ruled out rather than skipped past. Cortese, JAMA Network
 * Open, 8 April 2026, makes the same point: ADHD symptoms are non-specific
 * rather than pathognomonic, which raises misdiagnosis risk wherever the
 * differential is not properly considered.
 *
 * The "for" column is not a caricature either: assessment is expensive and
 * gatekept, the criteria were written watching boys, and recognising yourself
 * is how almost everyone starts.
 *
 * DO NOT SAY that self-diagnosis is valid, or that it is not. The reel takes no
 * position and the end card says why.
 */

const ROWS = [
  { t: "For: it is how people start", s: "almost nobody arrives at a clinic by accident" },
  { t: "For: the gate is expensive", s: "and the criteria were written watching boys" },
  { t: "Against: poor specificity", s: "self-report instruments over-identify" },
  { t: "Against: the mimics", s: "sleep, anxiety, depression, trauma, thyroid" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Both cases" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            The argument
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            neither column is a straw man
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
          Self-diagnosis. Both sides, at full strength.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="We are not resolving it" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        We are not going to resolve this for you.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        What we will say is that the things ADHD is mistaken for are the things you would most want found. That is an argument for assessment, not against recognising yourself.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR07SelfDiagnosis: React.FC = () => (
  <AbsoluteFill name="TR07 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="We are not resolving it">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR07"
          line="Self-recognition is not self-diagnosis. It is also not nothing."
          signature="See Z04. The mimics are the reason the assessment matters, not a reason to doubt yourself."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
