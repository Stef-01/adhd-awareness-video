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
 * SA03 — the question for your MP.
 *
 * One question, held. A question has to be answered; a statement can be
 * filed as sentiment.
 *
 * [needs sourcing] on the recommendation count. DO NOT NAME A PARTY OR A
 * MINISTER — it works whoever holds the seat and naming anybody dates the
 * reel.
 */

export const SA03TheQuestionForYourMp: React.FC = () => (
  <Pasteable
    name="SA03 the question for your mp"
    length="s12"
    headline={["One question.", "Ask it in writing."]}
    lines={["“Which of the inquiry’s", "recommendations have", "actually been funded?”"]}
    source="A question must be answered. A statement gets filed · adhdme.au"
    send="Send this to one neighbour."
  />
);
