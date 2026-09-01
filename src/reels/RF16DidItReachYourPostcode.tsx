import { BriefReel } from "./shared/SlateFour";

/**
 * RF16 — did it reach your postcode? Series RF, and the block closer.
 *
 * The only reel in the block that asks rather than tells. What to check,
 * where to check it, and the instruction to report back.
 *
 * WHY IT ASKS. Every other reel in this block is us telling people what
 * changed nationally. The thing we cannot know is whether any of it arrived
 * where they live, and the honest position is that a directory should be
 * finding that out rather than assuming it.
 *
 * FEEDS CM12 if the consent process ever gets built. Until it does, replies
 * are read and not republished, and the reel should not imply otherwise.
 *
 * Block rule, inherited from TR11: we do not draw the map. Check your own
 * state at source.
 */

export const RF16DidItReachYourPostcode: React.FC = () => (
  <BriefReel
    name="RF16 Did it reach your postcode?"
    code="RF16"
    length="m"
    headline="Did any of it reach you?"
    sub="Eight jurisdictions changed something this year. Whether it arrived in your postcode is a different question and we cannot answer it from here."
    art={{"kind": "steps", "items": ["Ring your own practice and ask", "Ask if anyone there is endorsed", "Ask what the wait is, in weeks", "Tell us what they said"], "markLast": true}}
    turnA="We can tell you what changed."
    turnB="Only you can tell us where."
    endLine="A reform that did not arrive is not a reform."
    endSignature="Replies are read, not republished. Nothing goes back out without asking first."
    send="Send this to someone in a different state."
  />
);
