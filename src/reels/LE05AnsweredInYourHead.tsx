import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE05 — the message you answered in your head. Series LE, lived evidence.
 *
 * Fully composed, never sent, and then filed by the sender as though it had
 * been. The gap between the two is where friendships quietly go.
 *
 * ✎ Widely reported and almost never described. Needs a real reader.
 *
 * CROSS-REFERENCE A03, which is the recognition version, and CM01, which is
 * the exoneration. This one is the mechanism, and it is the one with the ✓
 * panel.
 *
 * DO NOT SAY that the other person did not notice. Sometimes they did. The
 * claim is about what happened in the sender, not about the damage.
 */

export const LE05AnsweredInYourHead: React.FC = () => (
  <LivedEvidenceReel
    name="LE05 The message you answered in your head"
    code="LE05"
    length="m"
    headline="You answered it. In your head."
    mechanism="The reply was written, considered and revised. The only step missing was the one that sends it."
    looks={["Reads it, composes the whole answer, closes it.", "Files it mentally as done.", "Finds it eleven days later, unsent."]}
    helps={["Answer badly and immediately. Two words.", "A voice note when the words will not order.", "Reply from the notification, not the inbox."]}
    first="You did not ignore them."
    second="Your brain marked it delivered."
    endLine="The reply existed. It just never left."
    endSignature="Eleven days is not indifference. It is a step that did not fire."
    send="Send this to whoever is still waiting."
  />
);
