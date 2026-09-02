import { Ranked } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block three — the ranked list. Ranking is arguable and argument
 * is reach. THE LEAST-SURE LINE IS REQUIRED: naming the item we are least
 * confident about is what makes the ranking honest and what makes people
 * reply.
 *
 * SA28 — things we are least sure about, ranked.
 *
 * OUR OWN UNCERTAINTY, RANKED. The block's credibility reel and the one
 * most likely to be shared by a clinician, which is a different and useful
 * audience.
 *
 * Draws CX29 and CX43. Every item is a real gap in what this account can
 * stand behind, and the whole list is checkable against our own planning
 * documents.
 */

export const SA28LeastSureRanked: React.FC = () => (
  <Ranked
    name="SA28 what we are least sure about"
    length="s14"
    headline={["What we are least", "sure about."]}
    items={["Long-term outcomes, mostly", "Anything about adults over 60", "Which non-drug supports work", "Our own ordering, above", "How many are actually waiting"]}
    leastSure="Number five is unknowable. Nobody counts it."
    source="An unfalsifiable claim is worth nothing · adhdme.au"
    send="Send this to whoever thinks we oversell."
  />
);
