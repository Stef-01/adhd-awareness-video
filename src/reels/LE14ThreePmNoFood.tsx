import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE14 — you have not eaten and it is 3pm. Series LE, lived evidence.
 *
 * Interoception, stated plainly: the signal did not arrive, or arrived and
 * was not read.
 *
 * ⚕ AND THE GATE IS REAL HERE. This is adjacent to disordered eating and to
 * appetite effects of medication, and the reel must acknowledge that
 * boundary without walking across it. The ✓ panel is scaffolding — alarms,
 * food that needs no decision — and contains nothing about what or how much
 * to eat.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY that this is caused by medication, and do not say it is not.
 * Both happen and neither is diagnosable from here.
 */

export const LE14ThreePmNoFood: React.FC = () => (
  <LivedEvidenceReel
    name="LE14 You have not eaten and it is 3pm"
    code="LE14"
    length="m"
    headline="It is 3pm and you have not eaten."
    mechanism="The signal did not arrive, or arrived quietly enough to lose to whatever was on the screen."
    looks={["Notices hunger as sudden, total collapse.", "Forgets lunch, then cannot decide on food.", "Eats properly when somebody else cooks."]}
    helps={["An alarm, not a hunger cue.", "Food that needs no decision in the house.", "Eat with someone. The cue can be social."]}
    first="You are not being careless."
    second="The alarm was never wired up."
    endLine="Hunger is a signal. Signals can be quiet."
    endSignature="If eating has become difficult in a bigger way than this, that is worth raising with someone."
    send="Send this to whoever asks why you skipped lunch."
  />
);
