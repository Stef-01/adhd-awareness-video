import { Nominate } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block two — the nomination. Naming a NUMBER of people rather
 * than a category converts a viewer into a recruiter. THE REASON IS NOT
 * OPTIONAL: a number without one is a chain letter.
 *
 * SA17 — send this to your GP, genuinely.
 *
 * ⚕ FOR TONE. It must not read as instructing a patient to lecture a
 * doctor. ADHDme is a directory of clinicians and a reel that sets up an
 * adversarial appointment fails the reader first.
 *
 * The framing is that GPs are the ones absorbing a system change with no
 * national training standard, and that most of them want the information.
 */

export const SA17SendThisToYourGp: React.FC = () => (
  <Nominate
    name="SA17 send this to your gp"
    length="s12"
    headline={["Your GP is not", "the obstacle."]}
    reason={["They are absorbing a reform", "with no national standard."]}
    source="Eight jurisdictions, eight training pathways · adhdme.au"
    send="Send this to a GP you like."
  />
);
