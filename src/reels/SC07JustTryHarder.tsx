import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC07 — "just try harder." Send cut, Block C response set.
 *
 * The most common thing said to people with ADHD, and the one that is hardest
 * to answer without sounding defensive. The answer is not "I am trying" — that
 * is a plea. The answer is that trying is not the part that is impaired.
 *
 * WHAT IS ON THE CARD. Four verbs, because the deficit is in the machinery that
 * starts, switches, stops and sustains an action, not in the wanting. This is
 * the ordinary executive-function account and it is not controversial.
 *
 * DO NOT SAY that effort is irrelevant or that nothing helps. B01, N03 and Y02
 * are the whole library's answer to that; this cut is only about where the
 * difficulty actually sits.
 */

const VERBS = ["starting", "switching", "stopping", "keeping going"];

export const SC07JustTryHarder: React.FC = () => (
  <SendCut
    name="SC07 Just try harder"
    claim={["“Just try", "harder.”"]}
    mark="strike"
    markWidths={[380, 330]}
    counter="Trying is not the broken part."
    turn={["The effort was always", "there. The starter isn’t."]}
    send="Send this to whoever said it."
    source="Executive function, plainly stated · adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={28} letterSpacing={3} fill={T.grey}>
          WHAT IS ACTUALLY HARD
        </text>
        {VERBS.map((v, i) => (
          <text
            key={v}
            x={140}
            y={1040 + i * 72}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={48}
            fill={i === 0 ? T.band : T.paper}
          >
            {v}
          </text>
        ))}
      </SendCard>
    }
  />
);
