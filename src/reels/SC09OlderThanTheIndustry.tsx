import { grotesk, slab } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC09 — "big pharma invented it." Send cut, Block C response set.
 *
 * Answered with a timeline, because the claim is a claim about chronology and
 * chronology is the one thing that settles it. The description of the condition
 * predates the industry that is supposed to have invented it by well over a
 * century.
 *
 * THE DATES ARE THE STANDARD ONES from the history of the condition — Crichton's
 * account of mental restlessness in 1798, Still's 1902 lectures, Bradley's 1937
 * observation that a stimulant settled rather than excited the children he was
 * treating, and the arrival of the diagnosis in the manual in 1980.
 *
 * DO NOT SAY that the pharmaceutical industry has behaved well, or that
 * prescribing patterns are above criticism. TR06 and RS03 exist precisely
 * because they are not. The claim here is only that the condition was described
 * first.
 */

const YEARS = [
  { y: "1798", what: "described as mental restlessness" },
  { y: "1902", what: "lectured on as a defect of moral control" },
  { y: "1937", what: "a stimulant found to settle, not excite" },
  { y: "1980", what: "enters the diagnostic manual" },
];

export const SC09OlderThanTheIndustry: React.FC = () => (
  <SendCut
    name="SC09 Older than the industry"
    claim={["“Big pharma", "invented it.”"]}
    mark="strike"
    markWidths={[490, 480]}
    counter="It was described in 1798."
    turn={["Before the industry.", "Before the medicine."]}
    send="Send this under the post."
    source="Crichton 1798 · Still 1902 · Bradley 1937 · adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        {YEARS.map((r, i) => (
          <g key={r.y}>
            <text x={140} y={968 + i * 96} fontFamily={slab} fontWeight={700} fontSize={46} fill={i === 0 ? T.band : T.axis}>
              {r.y}
            </text>
            <text x={310} y={968 + i * 96} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.paper}>
              {r.what}
            </text>
          </g>
        ))}
      </SendCard>
    }
  />
);
