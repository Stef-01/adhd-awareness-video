import { InCommonReel } from "./shared/SlateFour";

/**
 * CM08 — you are not flaky. Series CM.
 *
 * Cancelling as a capacity event rather than a character one.
 *
 * CROSS-REFERENCE the adult film's Cancelling scene so the copy does not
 * collide, and CM01, which is the longer-arc version of the same thing.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY that cancelling has no cost to the other person. It does. The
 * reel is about cause, and CM16 is the reel for the person who got
 * cancelled on.
 */

export const CM08NotFlaky: React.FC = () => (
  <InCommonReel
    name="CM08 You are not flaky"
    code="CM08"
    length="s"
    headline="You are not flaky."
    sub="You meant it when you said yes. Something ran out between then and Friday."
    rows={[{"label": "Monday", "note": "genuinely wanted to. Genuinely said yes."}, {"label": "Friday", "note": "nothing left to spend on getting there"}, {"label": "the message", "note": "drafted six times, sent an hour late"}]}
    first="You meant the yes."
    second="You could not fund the Friday."
    endLine="Two different people said yes and cancelled."
    endSignature="It still costs the other person something. CM16 is the reel for them."
    send="Send this to whoever you cancelled on."
  />
);
