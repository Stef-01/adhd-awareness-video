import { Ranked } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block three — the ranked list. Ranking is arguable and argument
 * is reach. THE LEAST-SURE LINE IS REQUIRED: naming the item we are least
 * confident about is what makes the ranking honest and what makes people
 * reply.
 *
 * SA23 — the most misused ADHD statistics, ranked.
 *
 * WE HAVE USED ONE OF THEM OURSELVES AND IT IS ON THE LIST. Draws CX43,
 * where the correction is published. A ranking of other people's errors
 * that omits our own is the kind of thing this account exists not to do.
 *
 * [sourced] on each entry via the SC and RS libraries.
 */

export const SA23StatsRanked: React.FC = () => (
  <Ranked
    name="SA23 most misused statistics ranked"
    length="s14"
    headline={["Ranked by how", "often they are", "misused."]}
    items={["Prescriptions quoted as people", "A rise quoted as prevalence", "A range quoted as one number", "\"Everyone has it these days\"", "A category label we got wrong"]}
    leastSure="Number five is ours. We published it and corrected it."
    source="CX43 has the correction, with what changed · adhdme.au"
    send="Send this to whoever quotes numbers."
  />
);
