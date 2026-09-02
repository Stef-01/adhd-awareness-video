import { Nominate } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block two — the nomination. Naming a NUMBER of people rather
 * than a category is what converts a viewer into a recruiter. "Send this to
 * whoever said it" names a category, which is the weak version.
 *
 * THE REASON IS NOT OPTIONAL. A number without a reason is a chain letter,
 * and the only thing separating this mechanic from one is that the reel
 * says why.
 *
 * SA12 — the one person who called it laziness.
 *
 * ONE PERSON, NOT THREE. Specific beats plural for anything with an edge to
 * it — three is a broadcast and one is a decision.
 *
 * Draws B01 and SC07.
 */

export const SA12TheOneWhoCalledItLaziness: React.FC = () => (
  <Nominate
    name="SA12 the one who called it laziness"
    length="s10"
    headline={["One person called", "it laziness."]}
    reason={["You know exactly who.", "That is the whole instruction."]}
    source="Trying is not the part that is impaired · adhdme.au"
    send="Send this to them. Just them."
  />
);
