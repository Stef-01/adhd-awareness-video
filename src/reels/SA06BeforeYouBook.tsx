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
 * SA06 — what to ask before you book.
 *
 * Four questions, one email, before any money moves. The report fee is the
 * most common surprise on an assessment invoice. Draws CX30 and RF11.
 *
 * [needs sourcing] on any figure. This reel deliberately carries none — the
 * questions are the content and they do not date.
 */

export const SA06BeforeYouBook: React.FC = () => (
  <Pasteable
    name="SA06 what to ask before you book"
    length="s14"
    headline={["Four questions,", "before you pay."]}
    lines={["What is the total, with the report?", "What is the rebate, if any?", "What if I need a second session?", "What does follow-up cost?"]}
    source="Ask by email. The answers vary enormously · adhdme.au"
    send="Send this before anybody pays."
  />
);
