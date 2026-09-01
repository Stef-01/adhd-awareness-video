import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC26 — "we can't afford adjustments." Send cut, Block H, supply side.
 *
 * Aimed at an HR lead rather than at a person with ADHD, which is why the send
 * trigger is professional. Three adjustments with no budget line at all, so the
 * cost objection has nowhere to stand.
 *
 * DO NOT SAY that adjustments are always free or always easy. Some cost real
 * money and some are genuinely hard to run in a small team. Three of them are
 * not, and three is the whole claim.
 */

const FREE = [
  { what: "put it in writing", why: "instructions survive the walk back to the desk" },
  { what: "one deadline, not a cluster", why: "sequencing is the part that fails" },
  { what: "a door that closes", why: "or a corner nobody walks past" },
];

export const SC26ThreeThatCostNothing: React.FC = () => (
  <SendCut
    name="SC26 Three that cost nothing"
    claim={["“We can’t afford", "adjustments.”"]}
    mark="strike"
    markWidths={[610, 470]}
    counter="Three of them are free."
    turn={["Cost was not the", "thing in the way."]}
    send="Send this to your HR lead."
    source="Some adjustments do cost money. These three do not · adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        {FREE.map((f, i) => (
          <g key={f.what}>
            <text x={140} y={962 + i * 118} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={T.paper}>
              {f.what}
            </text>
            <text x={140} y={1010 + i * 118} fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.band}>
              {f.why}
            </text>
          </g>
        ))}
      </SendCard>
    }
  />
);
