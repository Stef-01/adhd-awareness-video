import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE02 — awake at 3am, fully alert. Series LE, lived evidence.
 *
 * Not insomnia as tiredness. The mind arrives switched on, at the hour when
 * there is nothing to point it at, and the person has usually been told
 * they are a light sleeper their whole life.
 *
 * ⚕ THE ✓ PANEL IS THE GATE. Everything here is environmental — no phone,
 * somewhere to put the arriving thought, a non-stimulating anchor. Nothing
 * about medicine, dose or diagnosis, and if an edit adds any it needs sign-
 * off before build, not before posting.
 *
 * ✎ Before this ships, one person who wakes at 3am should read the ✗ panel
 * and say whether it is their week or a stranger's guess at it.
 *
 * DO NOT SAY this is anxiety, and do not say it is not. Both can be true
 * and neither is diagnosable from a reel.
 */

export const LE02ThreeAmAwake: React.FC = () => (
  <LivedEvidenceReel
    name="LE02 Awake at 3am, fully alert"
    code="LE02"
    length="m"
    headline="Awake at 3am, and completely alert."
    mechanism="Not tired-awake. Switched on, with nothing to point it at, at the worst hour of the night."
    looks={["Wakes at 3am. Mind already running.", "An hour or two before sleep returns.", "Called a light sleeper for thirty years."]}
    helps={["No phone — light and content both wake it.", "A notepad for whatever arrived.", "A slow, dull anchor. Breathing counts."]}
    first="You were not failing at sleep."
    second="Nobody had told you it was a symptom."
    endLine="Waking is not the same as not sleeping."
    endSignature="One of a set. If this is your 3am, the rest of the patterns are on the grid."
    send="Send this to whoever calls you a light sleeper."
  />
);
