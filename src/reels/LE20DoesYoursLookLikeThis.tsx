import { BriefReel } from "./shared/SlateFour";

/**
 * LE20 — does yours look like this? Series LE, the set closer.
 *
 * Taken straight from slide 6 of 6 of the recon's first post, which ends on
 * exactly this question and the instruction to save it. It is the only reel
 * in the block that does not use the pattern-card device, because its job
 * is to point at the other thirty-one rather than to add a thirty-third.
 *
 * BUILD IT LAST AND KEEP IT UPDATED. A closer that lists patterns which do
 * not exist yet is a broken promise. If the block ever grows, this reel's
 * list grows with it, and that is a maintenance cost accepted on purpose.
 *
 * DO NOT TURN THIS INTO A CHECKLIST WITH A SCORE. The moment a number of
 * ticks implies a threshold, this stops being a set of descriptions and
 * becomes an unvalidated screener, which is the exact thing SC14 exists to
 * argue against.
 */

export const LE20DoesYoursLookLikeThis: React.FC = () => (
  <BriefReel
    name="LE20 Does yours look like this?"
    code="LE20"
    length="l"
    headline="Does yours look like this?"
    sub="Not a test, and not a score. Just the list, in case you have been carrying one of them without a name."
    art={{"kind": "steps", "items": ["The brain that starts at 10pm", "Awake at 3am, fully alert", "The forty-minute shower", "The message answered in your head", "Still, and nowhere near at rest"], "markLast": false}}
    turnA="Recognising one is not a diagnosis."
    turnB="It is a reason to ask."
    endLine="Thirty-two of these. None of them is a test."
    endSignature="If several of these are your week, that is worth taking to someone who can actually assess it."
    send="Send this to whoever has been calling it something else."
  />
);
