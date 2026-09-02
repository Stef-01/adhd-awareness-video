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
 * SA14 — two people in your phone are waiting right now.
 *
 * [needs sourcing] on both the prevalence figure and the wait figures, and
 * the arithmetic must be shown as an estimate scaled from an estimate —
 * never as a headcount.
 *
 * DO NOT PUT A PRECISE NUMBER OF PEOPLE ON SCREEN. The reel says "about"
 * and means it.
 */

export const SA14TwoInYourPhone: React.FC = () => (
  <Nominate
    name="SA14 two people in your phone"
    length="s12"
    headline={["Somebody in your", "phone is on a list", "right now."]}
    reason={["Not a metaphor. Scale the", "prevalence to your contacts."]}
    source="An estimate scaled from an estimate. Show the working · adhdme.au"
    send="Send this to somebody still waiting."
  />
);
