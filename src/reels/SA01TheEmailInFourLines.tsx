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
 * SA01 — the email, in four lines. The most useful reel on the slate.
 *
 * AD04 gives the shape of this in twenty-three seconds; this gives the text
 * in fourteen and asks for nothing but a screenshot. No party, no minister
 * and no electorate named — the letter works whoever holds the seat.
 *
 * [needs sourcing] on the recommendation wording. The generic version ships
 * if the specific one cannot be checked.
 */

export const SA01TheEmailInFourLines: React.FC = () => (
  <Pasteable
    name="SA01 the email in four lines"
    length="s14"
    headline={["Four lines. That is", "the whole email."]}
    lines={["I live in your electorate.", "I am writing about ADHD waits.", "Which recommendations were funded?", "I would like a reply in writing."]}
    source="Offices sort by topic and count. Four lines is enough · adhdme.au"
    send="Send this to one person nearby."
  />
);
