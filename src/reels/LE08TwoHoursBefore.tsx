import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE08 — the two hours before a deadline. Series LE, lived evidence.
 *
 * The only window in which the work is possible, and what it costs to live
 * there. A05 has the reframe — urgency is not a work ethic — and this reel
 * has the pattern and the ✓ panel A05 does not.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT ROMANTICISE IT. Every version of this content online treats the
 * deadline sprint as a superpower. It is a stress response that happens to
 * produce output, and the cost lands two days later on somebody who has
 * already spent it.
 */

export const LE08TwoHoursBefore: React.FC = () => (
  <LivedEvidenceReel
    name="LE08 The two hours before a deadline"
    code="LE08"
    length="m"
    headline="It only became possible at 4pm."
    mechanism="Nothing was wrong with the six hours before. There was simply no urgency in them, and urgency is the only ignition on offer."
    looks={["Six hours of nothing, then two of everything.", "The work is good. That is the trap.", "Two days of flatness afterwards."]}
    helps={["Borrow urgency: a person, a call, a room.", "Cut the deadline in half, out loud, to someone.", "Plan the recovery day. It is coming regardless."]}
    first="It was never about caring more at 4pm."
    second="That was the first hour with a reason in it."
    endLine="Urgency is not a work ethic. It is the only ignition you were given."
    endSignature="The output is real. So is the two days it costs."
    send="Send this to whoever calls you a procrastinator."
  />
);
