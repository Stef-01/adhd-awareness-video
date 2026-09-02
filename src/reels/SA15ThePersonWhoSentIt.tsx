import { Nominate } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block two — the nomination. Naming a NUMBER of people rather
 * than a category converts a viewer into a recruiter. THE REASON IS NOT
 * OPTIONAL: a number without one is a chain letter.
 *
 * SA15 — the person who sent you this.
 *
 * ADDRESSED TO THE RECIPIENT, NOT THE SENDER. Nobody in this category does
 * this, and it is the single most likely reel on the slate to be forwarded
 * twice — once to you, and once by you.
 *
 * DO NOT MAKE IT A GUILT TRIP. The person who sent it was being kind, and
 * the reel says so.
 */

export const SA15ThePersonWhoSentIt: React.FC = () => (
  <Nominate
    name="SA15 the person who sent you this"
    length="s10"
    headline={["Somebody sent", "you this."]}
    reason={["They were not being subtle.", "They were being kind."]}
    source="Most people send it to one person. You were the one · adhdme.au"
    send="Send it on, or just reply to them."
  />
);
