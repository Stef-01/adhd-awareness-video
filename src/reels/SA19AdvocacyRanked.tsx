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
 * SA19 — advocacy actions, ranked by what they actually move.
 *
 * Runs cheapest-feeling to most effective, which is almost exactly
 * backwards, and the inversion is the reel. Draws AD14 and AD17.
 *
 * DO NOT SAY PETITIONS ARE POINTLESS. Some carry real procedural weight.
 * The claim is about the ratio between how an action feels and what it
 * does.
 */

export const SA19AdvocacyRanked: React.FC = () => (
  <Ranked
    name="SA19 advocacy actions ranked"
    length="s14"
    headline={["Ranked by what", "actually moves."]}
    items={["Booking an electorate meeting", "Writing your own email", "Making a submission", "Signing a petition", "Sharing a post"]}
    leastSure="Least sure about: petitions. Some carry real weight."
    source="Offices sort by topic and count. Volume moves · adhdme.au"
    send="Send this to whoever just shared one."
  />
);
