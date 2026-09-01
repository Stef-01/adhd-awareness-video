import { InCommonReel } from "./shared/SlateFour";

/**
 * CM04 — you are not a bad employee. Series CM.
 *
 * The performance-review version. O02 and R34 have the facts; this one has
 * the absolution, and the two should be posted near each other.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY that performance problems are never real. Sometimes the job is
 * wrong, sometimes the person is in the wrong role, and pretending
 * otherwise helps nobody. The claim is about what the review measured, not
 * about whether it was fair.
 */

export const CM04NotABadEmployee: React.FC = () => (
  <InCommonReel
    name="CM04 You are not a bad employee"
    code="CM04"
    length="m"
    headline="You are not a bad employee."
    sub="Brilliant in the interview, brilliant in a crisis, and unable to do the recurring thing on a Tuesday."
    rows={[{"label": "the interview", "note": "novel, high stakes, one hour. Excellent."}, {"label": "the crisis", "note": "urgent, clear, everybody watching. Excellent."}, {"label": "the Tuesday", "note": "recurring, unwatched, no deadline. Nothing."}]}
    first="You are not inconsistent."
    second="You are consistently conditional."
    endLine="The pattern is the conditions, not the effort."
    endSignature="O05 has the adjustments that change the conditions. Three of them cost nothing."
    send="Send this to whoever writes your review."
  />
);
