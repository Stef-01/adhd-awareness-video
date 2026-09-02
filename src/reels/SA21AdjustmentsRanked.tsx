import { Ranked } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block three — the ranked list. Ranking is arguable and argument
 * is reach. Every one of these is a list somebody could disagree with, and
 * our reasoning is on screen so the disagreement is productive.
 *
 * THE LEAST-SURE LINE IS REQUIRED. Naming the item we are least confident
 * about is what makes the ranking honest, and it is also what makes people
 * reply.
 *
 * SA21 — workplace adjustments, ranked by cost.
 *
 * RANKING BY COST RATHER THAN BY USEFULNESS IS THE MOVE. It takes the only
 * real objection off the table before it is raised. Three of them cost
 * nothing at all.
 *
 * Draws SC26, O05 and CX18.
 */

export const SA21AdjustmentsRanked: React.FC = () => (
  <Ranked
    name="SA21 adjustments ranked by cost"
    length="s12"
    headline={["Ranked by what", "they cost."]}
    items={["Instructions in writing — free", "One deadline at a time — free", "A door that closes — free", "Noise-cancelling headphones", "Assistive software"]}
    leastSure="Least sure: software. Depends entirely on the role."
    source="Cost was never the actual barrier · adhdme.au"
    send="Send this to whoever signs it off."
  />
);
