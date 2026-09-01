import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC20 — "it's just awareness month." Send cut, Block A, October.
 *
 * A counting exercise rather than an argument. The reel does not tell anyone
 * what to conclude; it tells them what to notice, and the noticing does the
 * work. That is also why the send trigger is the colleague organising morning
 * tea rather than a sceptic — this one travels sideways, not adversarially.
 *
 * DO NOT SAY that awareness campaigns are worthless or that every advertiser is
 * acting in bad faith. Some of the ads are from services that help. The claim
 * is only that a month of attention is a market, and that the market is visible
 * once you count it.
 */

const SEEN = ["a clinic promising a fast assessment", "a supplement", "a planner", "a quiz"];

export const SC20CountTheAds: React.FC = () => (
  <SendCut
    name="SC20 Count the ads"
    claim={["“It’s just", "awareness month.”"]}
    mark="strike"
    markWidths={[360, 640]}
    counter="Count the ads."
    turn={["Awareness has a", "supply side now."]}
    send="Send this to whoever booked the morning tea."
    source="Not every ad is bad faith. Counting them is still free · adhdme.au"
    artefact={
      <SendCard y={880} height={420}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHAT YOU WILL SEE THIS MONTH
        </text>
        {SEEN.map((s, i) => (
          <text key={s} x={140} y={1032 + i * 72} fontFamily={grotesk} fontWeight={500} fontSize={36} fill={T.paper}>
            {s}
          </text>
        ))}
      </SendCard>
    }
  />
);
