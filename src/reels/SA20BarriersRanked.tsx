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
 * SA20 — the five barriers, ranked by how often people named them.
 *
 * [sourced] Hudson et al., IJERPH, January 2026, read at source. 480
 * written submissions. Cost and waits tied at 46%, which is why they share
 * a rank on screen.
 *
 * This is the one in the block that cannot be argued with, which is why it
 * goes early — it establishes that the rankings are real before the
 * arguable ones arrive.
 */

export const SA20BarriersRanked: React.FC = () => (
  <Ranked
    name="SA20 the barriers ranked"
    length="s14"
    headline={["What people", "actually said", "was wrong."]}
    items={["Cost, and waiting — both 46%", "Lack of specialised support 39%", "Ongoing support missing 38%", "Getting diagnosed at all 36%", "Gender bias 27%"]}
    leastSure="Nothing to argue with here. It is a count."
    source="Hudson et al., IJERPH Jan 2026 · 480 submissions · adhdme.au"
    send="Send this to whoever is guessing."
  />
);
