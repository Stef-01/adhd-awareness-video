import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE19 — the room you cleaned instead. Series LE, lived evidence.
 *
 * Productive avoidance, named without contempt. Every other version of this
 * content is a joke at the reader's expense; this one points out that the
 * room did genuinely need doing and the tax return still does.
 *
 * CROSS-REFERENCE I04, which is about support not being a productivity
 * hack.
 *
 * ✎ Needs a real reader.
 */

export const LE19TheRoomYouCleaned: React.FC = () => (
  <LivedEvidenceReel
    name="LE19 The room you cleaned instead"
    code="LE19"
    length="s"
    headline="The kitchen has never been cleaner."
    mechanism="Anything with a visible end is easier to start than the thing with a deadline, and the brain will take that trade every time."
    looks={["Deep-cleans a room to avoid one email.", "Genuinely productive. Wrong thing entirely.", "The avoided task is still there, larger."]}
    helps={["Do two minutes of the real thing first.", "Put the avoided task somewhere physical.", "Let the cleaning be the warm-up, not the day."]}
    first="You were not avoiding work."
    second="You were avoiding one task, expensively."
    endLine="The room needed doing. So does the other thing."
    endSignature="Productive avoidance is still productive. It is just not the thing."
    send="Send this to whoever came home to a clean house."
  />
);
