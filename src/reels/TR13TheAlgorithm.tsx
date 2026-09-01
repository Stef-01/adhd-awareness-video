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
 * TR13 — the algorithm's version of you. Series TR, the feed.
 *
 * U02 established that the internet's ADHD is not yours. This is the mechanism
 * underneath it, and the mechanism is not sinister — it is an optimiser doing
 * exactly what it was built to do.
 *
 * NO CLAIM ABOUT ANY SPECIFIC PLATFORM'S SYSTEM. We have no access to how any
 * recommender is weighted and the reel does not pretend to. What it describes
 * is the general property of optimising for watch time against a population:
 * the most relatable content wins, relatable is not the same as accurate, and
 * the content that describes universal human experience is the most relatable
 * of all. That is why "do you ever walk into a room and forget why" outperforms
 * anything about executive function.
 *
 * Z04's finding sits underneath this: of the top hundred ADHD TikToks rated by
 * two clinical psychologists, 48.7% of symptom claims were accurate and 4.1%
 * were nuanced. Nuance is the thing the optimiser cannot reward.
 *
 * DO NOT SAY that people posting are lying, or that the platforms are
 * malicious. Neither is required for the outcome.
 */

const ROWS = [
  { t: "Relatable beats accurate", s: "because relatable is what gets watched" },
  { t: "Universal beats specific", s: "everyone forgets why they walked in" },
  { t: "Certain beats uncertain", s: "'this is ADHD' outperforms 'sometimes, for some'" },
  { t: "Nuance loses", s: "4.1% of the top hundred were rated nuanced" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="What wins" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            What the optimiser rewards
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            no malice required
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
          The feed is optimising for watch time, not for you.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="Not a conspiracy" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Nobody has to be lying for this to happen.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        An optimiser pointed at watch time will find the most relatable version of anything. Relatable and accurate are different targets.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR13TheAlgorithm: React.FC = () => (
  <AbsoluteFill name="TR13 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Not a conspiracy">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR13"
          line="The algorithm has never met you."
          signature="Z04 has the numbers — 48.7% accurate, 4.1% nuanced, in the top hundred. See also U02."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
