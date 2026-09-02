import { Pasteable } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block one — the pasteable. Pre-populating the message is the
 * cheapest intervention in the whole 2026 literature, worth about 30% more
 * shares on its own, and this library had never once put text on screen for
 * somebody to copy. Every send line we have asks the viewer to compose
 * something.
 *
 * THE TEXT HOLDS STILL. Nothing animates over the block, and the
 * instruction arrives once and then stops. A viewer has to be able to
 * screenshot the frame or type it out, and both need the words unmoving and
 * unobstructed.
 *
 * IF THE VIEWER STILL HAS TO WRITE SOMETHING, IT IS NOT A PASTEABLE.
 *
 * SA05 — the adjustment request.
 *
 * The email that turns a conversation into a record, which is the step
 * almost everybody skips. Draws CX18 and SC26.
 *
 * [needs sourcing] on anything about legal obligation — employment law
 * differs by jurisdiction, so the reel says "asking for" rather than
 * "entitled to", which is true everywhere.
 */

export const SA05TheAdjustmentEmail: React.FC = () => (
  <Pasteable
    name="SA05 the adjustment email"
    length="s14"
    headline={["The email that makes", "it real."]}
    lines={["“Thanks for meeting today.", "Confirming we agreed to X and Y,", "starting next week.", "Shall we review in three months?”"]}
    source="A conversation is not a change. An email is · adhdme.au"
    send="Send this before your next meeting."
  />
);
