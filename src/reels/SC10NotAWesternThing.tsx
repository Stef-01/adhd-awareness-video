import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC10 — "it's a Western construct." Send cut, Block C response set.
 *
 * The claim is that the condition is a product of a particular culture. The
 * answer is that it turns up at broadly similar rates wherever anyone has run
 * the measurement properly, across every region that has been studied.
 *
 * THE TURN IS THE HONEST HALF. Prevalence being similar everywhere is not the
 * same as diagnosis being similar everywhere — it very much is not, and the
 * whole of Series L and Series Z is about who gets found and who does not. A
 * cut that stopped at "it's everywhere" would be smug and half true.
 *
 * DO NOT put a precise global figure on screen. Estimates differ by method and
 * this reel does not need one to make its point.
 */

const REGIONS = ["Europe", "Africa", "South America", "Asia", "the Middle East", "Oceania"];

export const SC10NotAWesternThing: React.FC = () => (
  <SendCut
    name="SC10 Not a Western thing"
    claim={["“It’s a Western", "construct.”"]}
    mark="strike"
    markWidths={[620, 430]}
    counter="Found wherever it is sought."
    turn={["Same condition.", "Very different odds of being found."]}
    send="Send this under the thread."
    source="Broadly similar prevalence across studied regions · adhdme.au"
    artefact={
      <SendCard y={880} height={400}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={28} letterSpacing={3} fill={T.grey}>
          MEASURED IN
        </text>
        {REGIONS.map((r, i) => (
          <text
            key={r}
            x={140 + (i % 2) * 420}
            y={1032 + Math.floor(i / 2) * 74}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={38}
            fill={T.paper}
          >
            {r}
          </text>
        ))}
      </SendCard>
    }
  />
);
