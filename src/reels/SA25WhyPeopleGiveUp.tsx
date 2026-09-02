import { Ranked } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block three — the ranked list. Ranking is arguable and argument
 * is reach. THE LEAST-SURE LINE IS REQUIRED: naming the item we are least
 * confident about is what makes the ranking honest and what makes people
 * reply.
 *
 * SA25 — reasons people give up before assessment, ranked.
 *
 * ✎ Drawn from LE21, LE22, RF11 and the submissions corpus. Before it
 * ships, somebody who gave up should read the ordering and say whether it
 * matches.
 *
 * DO NOT FRAME GIVING UP AS A FAILURE. Every item is a rational response to
 * a real obstacle, and the reel's tone has to make that obvious.
 */

export const SA25WhyPeopleGiveUp: React.FC = () => (
  <Ranked
    name="SA25 reasons people give up"
    length="s14"
    headline={["Why people stop", "before they start."]}
    items={["The cost, quoted upfront", "The wait, quoted upfront", "Being told they seem fine", "Not knowing who to ask", "Having tried once already"]}
    leastSure="Least sure of the order. All five are common."
    source="Every one of these is a rational response · adhdme.au"
    send="Send this to whoever gave up."
  />
);
