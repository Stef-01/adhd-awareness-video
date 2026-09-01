import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE31 — masking, and what it cost to keep it up. Series LE.
 *
 * M05 covers why AuDHD gets missed. This is the adult-women version and it
 * needs the same care: masking is not deceit, it is an unpaid full-time job
 * that produces the appearance of not needing help.
 *
 * ⚕ Because the crash at the end of it is the part that gets treated as the
 * problem.
 *
 * ✎ Half-satisfied by the UQ study. Still needs a real reader.
 *
 * DO NOT SAY people should stop masking. For a lot of people it is load-
 * bearing and dropping it has real costs at work and at home. The ✓ panel
 * is about choosing where, not about stopping.
 */

export const LE31Masking: React.FC = () => (
  <LivedEvidenceReel
    name="LE31 Masking, and what it cost to keep up"
    code="LE31"
    length="m"
    headline="The performance nobody was paying for."
    mechanism="Rehearsing the small talk, matching the volume, checking the face. It works, which is exactly why nobody offers help."
    looks={["Fine all day. Unable to speak by 6pm.", "Rehearses conversations before having them.", "Everyone says how well she is doing."]}
    helps={["Pick one place to stop performing.", "Budget the recovery, do not be surprised by it.", "Tell one person what it costs."]}
    first="It was working."
    second="That is why nobody offered anything."
    endLine="Coping well is the most expensive way to be ignored."
    endSignature="Not deceit. An unpaid job that produces the appearance of not needing help."
    send="Send this to whoever says you make it look easy."
  />
);
