import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC16 — "ADHD-friendly." Send cut, Block G, the credibility set.
 *
 * UNDERLINE, and the concession is doing real work. Plenty of things sold this
 * way are useful; the phrase simply certifies nothing, because there is nothing
 * to certify against. "Some of it works" has to be on screen or the reel reads
 * as telling people their planner is a scam.
 *
 * DO NOT SAY that any particular product does not work. We have not tested any
 * of them, which is the entire point being made.
 */

const NOT = ["a standard", "a certification", "a claim anyone checked"];

export const SC16AdhdFriendly: React.FC = () => (
  <SendCut
    name="SC16 ADHD-friendly"
    claim={["“ADHD-", "friendly.”"]}
    mark="underline"
    markWidths={[350, 420]}
    counter="It certifies nothing."
    turn={["Some of it works.", "None of it was checked."]}
    send="Send this to whoever has a cart open."
    source="There is no standard to be friendly to · adhdme.au"
    artefact={
      <SendCard y={880} height={380}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHAT THE PHRASE IS NOT
        </text>
        {NOT.map((n, i) => (
          <text key={n} x={140} y={1036 + i * 72} fontFamily={grotesk} fontWeight={600} fontSize={40} fill={i === 2 ? T.band : T.paper}>
            {n}
          </text>
        ))}
      </SendCard>
    }
  />
);
