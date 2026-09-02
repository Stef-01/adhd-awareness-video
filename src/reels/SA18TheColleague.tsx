import { Nominate } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block two — the nomination. Naming a NUMBER of people rather
 * than a category converts a viewer into a recruiter. THE REASON IS NOT
 * OPTIONAL: a number without one is a chain letter.
 *
 * SA18 — the colleague who covers for you.
 *
 * GRATITUDE RATHER THAN GRIEVANCE, which is the rarest register in this
 * whole category and the only reel on either slate that occupies it. High-
 * arousal in the warm direction, which the research says travels as well as
 * anger does.
 *
 * Draws CM16.
 */

export const SA18TheColleague: React.FC = () => (
  <Nominate
    name="SA18 the colleague who covers"
    length="s10"
    headline={["Somebody covers", "for you at work."]}
    reason={["They have never mentioned it.", "You have never thanked them."]}
    source="The warm version of this travels too · adhdme.au"
    send="Send this to them. Today."
  />
);
