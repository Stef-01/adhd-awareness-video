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
 * SA13 — send this to the version of you from ten years ago.
 *
 * UNSENDABLE BY DESIGN, and that is the mechanic. It cannot convert to a
 * send, so it converts to a save and a comment instead — which are the two
 * signals a nomination reel normally leaves on the table.
 *
 * ⚑ The most emotionally loaded idea on the slate and the easiest to make
 * mawkish. If a line here would embarrass somebody reading it in public,
 * cut it.
 */

export const SA13TheVersionOfYou: React.FC = () => (
  <Nominate
    name="SA13 send this to you ten years ago"
    length="s12"
    headline={["You cannot send this", "to the person who", "needed it."]}
    reason={["They spent ten years", "thinking it was character."]}
    source="Save it instead. That is a different signal · adhdme.au"
    send="Save this one."
  />
);
