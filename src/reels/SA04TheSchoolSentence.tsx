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
 * SA04 — the sentence for the school meeting.
 *
 * Four words that produce a document or reveal that there is not one. Draws
 * CX16.
 *
 * DO NOT MAKE THE TEACHER THE ENEMY. Most of them have thirty children and
 * no training in this, and a parent who arrives adversarial gets less.
 */

export const SA04TheSchoolSentence: React.FC = () => (
  <Pasteable
    name="SA04 the school meeting sentence"
    length="s12"
    headline={["Ask this, then", "wait for the answer."]}
    lines={["“What is written into", "the plan, exactly?”", "", "“Can I have a copy?”"]}
    source="A verbal agreement lasts until the next staff change · adhdme.au"
    send="Send this to a parent with a meeting."
  />
);
