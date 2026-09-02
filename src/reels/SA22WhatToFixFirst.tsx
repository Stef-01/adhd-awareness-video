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
 * SA22 — what to fix first, ranked.
 *
 * ⚕ AND ✎. Ordering interventions edges towards clinical advice, so the
 * reel presents this as where the leverage is rather than as a treatment
 * sequence, and says so on the least-sure line.
 *
 * DO NOT PUT MEDICATION ANYWHERE ON THIS LIST. Not first, not last. It is a
 * conversation with a clinician and it is not rankable in a reel.
 */

export const SA22WhatToFixFirst: React.FC = () => (
  <Ranked
    name="SA22 what to fix first ranked"
    length="s14"
    headline={["Where the leverage", "actually is."]}
    items={["Sleep timing", "Structure you did not build", "The room you work in", "One deadline, externally set", "Everything else"]}
    leastSure="Not a treatment order. Just where leverage tends to sit."
    source="Medication is not on this list. That is deliberate · adhdme.au"
    send="Send this to whoever is starting."
  />
);
