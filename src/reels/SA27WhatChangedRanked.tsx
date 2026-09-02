import { Ranked } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block three — the ranked list. Ranking is arguable and argument
 * is reach. THE LEAST-SURE LINE IS REQUIRED: naming the item we are least
 * confident about is what makes the ranking honest and what makes people
 * reply.
 *
 * SA27 — what actually changed in 2026, ranked by size.
 *
 * Honest about how small most of it was, which is the point. Draws RF15 and
 * AD20.
 *
 * [needs sourcing] on every entry. REVIEW BY: every six months — this is
 * the fastest-dating reel on the slate.
 *
 * DO NOT OVERSELL THE TOP ITEM. It is real and it is one step of six.
 */

export const SA27WhatChangedRanked: React.FC = () => (
  <Ranked
    name="SA27 what changed in 2026 ranked"
    length="s14"
    headline={["What actually", "changed, by size."]}
    items={["GPs can prescribe in some states", "Some free assessments, capped", "A guideline nobody funded", "One recommendation supported", "The wait, the cost, the support"]}
    leastSure="Number five did not change at all. That is the point."
    source="RF15 is the long version of number five · adhdme.au"
    send="Send this to whoever says it is fixed."
  />
);
