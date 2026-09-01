import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * RS05 — not a gene. Series RS, the evidence desk.
 *
 * Two panels, two architectures. On the left a field of hundreds of tiny marks,
 * none of them individually meaningful. On the right, four large ones. Both are
 * true at the same time and neither is "the ADHD gene".
 *
 * SOURCE: Nature Outlook: ADHD, 21 January 2026 — rare genetic variants
 * conferring high risk and pointing at fundamental disruptions in neuronal
 * biology, alongside the long-established highly polygenic picture.
 *
 * THE DOT FIELD IS DETERMINISTIC. Generated from an index, not from
 * Math.random, which is unavailable here anyway and would make the reel
 * different on every render. Nothing about the arrangement is data — it is a
 * picture of "many small", and the reel says so rather than implying a map.
 *
 * DO NOT SAY "the ADHD gene". The phrase is the thing this reel exists to kill.
 * Also do not say that a genetic finding means anything is fixed or untreatable
 * — heritability is not destiny and the reel makes no prognostic claim at all.
 *
 * REVIEW BY: January 2028.
 */

const COLS = 22;
const ROWS = 9;
const SMALL_AT = 60;
const BIG_AT = 200;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Two architectures" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <text x={150} y={1084} fontFamily={grotesk} fontWeight={600} fontSize={20} letterSpacing={4} fill={T.muted}>
            THOUSANDS OF TINY EFFECTS
          </text>
        </g>

        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <circle
            key={i}
            cx={158 + (i % COLS) * 36}
            cy={1130 + Math.floor(i / COLS) * 34}
            r={7}
            fill={T.slate}
            opacity={smooth((frame - SMALL_AT - i * 0.7) / 14) * 0.75}
          />
        ))}

        <g opacity={smooth((frame - BIG_AT) / 26)}>
          <rect x={150} y={1490} width={780} height={2} fill={T.line} />
          <text x={150} y={1550} fontFamily={grotesk} fontWeight={600} fontSize={20} letterSpacing={4} fill={T.muted}>
            AND A FEW RARE LARGE ONES
          </text>
        </g>

        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            cx={220 + i * 200}
            cy={1660}
            r={54}
            fill={T.ember}
            opacity={smooth((frame - BIG_AT - 26 - i * 20) / 20)}
          />
        ))}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={92}>
          There is no ADHD gene.
        </Beat>
        <Sub at={300} color={T.bronze}>
          There are thousands of tiny effects, and a small number of rare large
          ones. Both, at once.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NeuronalBiology: React.FC = () => (
  <AbsoluteFill name="Neuronal biology" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        The rare ones point straight at neuronal biology.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Which is what makes them worth finding — not because they explain most
        cases, because they show the mechanism.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS05NotAGene: React.FC = () => (
  <AbsoluteFill name="RS05 Not a gene" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="Two architectures">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Neuronal biology">
        <NeuronalBiology />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS05"
          line="Anyone offering you a test for the ADHD gene is offering you nothing."
          signature="Nature, January 2026. Polygenic means thousands. And heritable does not mean fixed."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
