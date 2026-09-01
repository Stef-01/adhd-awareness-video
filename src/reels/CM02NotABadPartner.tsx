import { InCommonReel } from "./shared/SlateFour";

/**
 * CM02 — you are not a bad partner. Series CM, in common.
 *
 * All day spent managing needs, and by bedtime one more person needing
 * something is impossible. The recon's version of this is the slide people
 * screenshot and send to the person they live with.
 *
 * CROSS-REFERENCE K01, which covers the same house from the other side —
 * the partner who has become a manager. Do not repeat its copy.
 *
 * THE EXCULPATION RULE. Two clauses, second removes blame, nothing after
 * it.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY the other person is fine about it. Some are not, and telling
 * them they should be is not this reel's business. The claim is about
 * cause.
 */

export const CM02NotABadPartner: React.FC = () => (
  <InCommonReel
    name="CM02 You are not a bad partner"
    code="CM02"
    length="m"
    headline="You are not a bad partner."
    sub="It is not that they come last. It is that there was nothing left by the time they arrived."
    rows={[{"label": "the day", "note": "decisions, reminders, logistics, other people"}, {"label": "the evening", "note": "the same, with less left to spend on it"}, {"label": "bedtime", "note": "one more person needing something"}]}
    first="Your capacity ran out."
    second="Your love did not."
    endLine="They were not last. There was nothing left."
    endSignature="K01 covers the same house from the other side, if that is the one you need."
    send="Send this to whoever waits up."
  />
);
