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
 * PC11 — the memoir shelf. Series PC, on screen.
 *
 * NO TITLES, ON PURPOSE. The brief asked what the ADHD publishing boom is
 * selling. Naming books means either endorsing them or attacking them, neither
 * of which we can support with anything, and a directory that starts issuing
 * literary verdicts is doing a different job. So the reel hands over the test
 * instead of the answers — which is the same move as TR14, and it does not go
 * out of date.
 *
 * The test is deliberately mechanical: does it cite anything, does it say what
 * it does not know, and does it distinguish the author's experience from a
 * claim about everyone. A book can fail all three and still be worth reading as
 * a memoir. The point is knowing which of the two things you bought.
 *
 * DO NOT SAY that memoirs are inferior to research. They do a different job and
 * X-series exists because first-person accounts change what people do.
 */

const ROWS = [
  { t: "Does it cite anything", s: "a bibliography, or footnotes you can follow" },
  { t: "Does it say what it does not know", s: "confident books about uncertain things" },
  { t: "Whose experience is it", s: "one person's life, or a claim about yours" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Three questions" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={506} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            Before you buy the next one
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            three mechanical checks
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
          How to tell a book with a bibliography from one without.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="Both are worth having" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        A memoir that fails all three can still be worth reading.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Just know which of the two things you bought — someone's life, or a claim about yours.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC11TheBookshelf: React.FC = () => (
  <AbsoluteFill name="PC11 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Both are worth having">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC11"
          line="We are not going to review books at you."
          signature="A directory that starts issuing literary verdicts is doing a different job. The test travels better than a list."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
