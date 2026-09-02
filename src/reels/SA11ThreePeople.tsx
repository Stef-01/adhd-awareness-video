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
 * SA11 — three people who will recognise this. The block's template.
 *
 * ⚑ REACH-RISK. The mechanic IS the risk. If the reason is thin this is
 * spam with good typography, and the difference between an advocacy reel
 * and a chain letter is one sentence of justification that has to be
 * genuinely true.
 */

export const SA11ThreePeople: React.FC = () => (
  <Nominate
    name="SA11 three people who will recognise this"
    length="s12"
    headline={["Three people", "you know have it", "and do not know."]}
    reason={["Roughly one adult in thirty.", "Count your contacts."]}
    source="About 3% of adults. Scale it to your own phone · adhdme.au"
    send="Send it to the three you thought of."
  />
);
