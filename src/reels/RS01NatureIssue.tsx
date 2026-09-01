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
 * RS01 — Nature cleared an issue. Series RS, the evidence desk.
 *
 * A contents page, rendering one line at a time. The reel is not about any one
 * of those findings; it is about what it means when a journal of that weight
 * decides a field is worth an issue.
 *
 * SOURCE: Nature Outlook: ADHD, 21 January 2026. The issue includes "Six
 * highlights from ADHD research" (Simon Makin), "ADHD is on the rise, but
 * why?", and "Why do women like me get diagnosed with ADHD late?".
 *
 * DO NOT SAY that this settles anything. An Outlook issue is a survey of open
 * questions and the reel's payoff says exactly that. Treating it as a verdict
 * would be the same error the rest of this series exists to correct.
 *
 * REVIEW BY: January 2028.
 */

const ROWS = [
  "Rare genetic variants, and neuronal biology",
  "Life expectancy, and what drives it",
  "Brain structure under medication",
  "Higher- and lower-order network balance",
  "Overlap with cannabis use disorder",
  "Real-world monitoring after starting treatment",
];

const ROW_AT = 60;
const ROW_STEP = 46;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The contents page" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={730} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <rect x={110} y={1030} width={860} height={10} fill={T.ink} />
          <text x={152} y={1112} fontFamily={slab} fontWeight={700} fontSize={46} fill={T.ink}>
            Nature Outlook: ADHD
          </text>
          <text x={152} y={1158} fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.muted}>
            21 January 2026
          </text>
          <rect x={152} y={1192} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - ROW_AT - i * ROW_STEP) / 20);
          return (
            <g key={r} opacity={on}>
              <text x={152} y={1268 + i * 74} fontFamily={slab} fontWeight={700} fontSize={26} fill={T.ember}>
                {`0${i + 1}`}
              </text>
              <text x={216} y={1268 + i * 74} fontFamily={grotesk} fontWeight={500} fontSize={31} fill={T.ink}>
                {r}
              </text>
              <rect x={152} y={1290 + i * 74} width={776} height={2} fill={T.line} />
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={80}>
          A journal that runs a handful of papers a week on anything gave ADHD a
          whole issue.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const AnIndexNotAVerdict: React.FC = () => (
  <AbsoluteFill name="An index, not a verdict" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        It is an index of open questions, not a settlement.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        One of the six highlights is that nobody has properly measured the
        long-term outcomes.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS01NatureIssue: React.FC = () => (
  <AbsoluteFill name="RS01 Nature cleared an issue" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="The contents page">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="An index, not a verdict">
        <AnIndexNotAVerdict />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS01"
          line="When a journal clears an issue, the field has moved."
          signature="Nature Outlook: ADHD, 21 January 2026. Six highlights, and a lot of open questions."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
