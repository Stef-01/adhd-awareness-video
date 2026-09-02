import { Ranked } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block three — the ranked list. Ranking is arguable and argument
 * is reach. THE LEAST-SURE LINE IS REQUIRED: naming the item we are least
 * confident about is what makes the ranking honest and what makes people
 * reply.
 *
 * SA24 — who gets diagnosed fastest in Australia, ranked.
 *
 * ⚑ REACH-RISK AND THIS IS THE SHARPEST ONE ON THE SLATE. The ranking is
 * real and it will read as an accusation. The structural line has to be ON
 * SCREEN, not in the caption, or the reel becomes a fight between the
 * groups it lists rather than a statement about the system that sorts them.
 *
 * [needs sourcing] on every position. Do not build this from inference — if
 * the ordering cannot be evidenced, the reel is cut rather than softened.
 */

export const SA24DiagnosedFastest: React.FC = () => (
  <Ranked
    name="SA24 who gets diagnosed fastest"
    length="s14"
    headline={["Who gets found", "first, and why."]}
    items={["Boys, at school, who disrupt", "Adults who can pay privately", "Adults in a capital city", "Girls, and much later", "Almost everybody else"]}
    leastSure="This is a ranking of a system, not of who deserves it."
    source="[needs sourcing] on every position before this ships · adhdme.au"
    send="Send this to whoever designs it."
  />
);
