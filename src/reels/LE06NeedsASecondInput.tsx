import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE06 — the podcast you cannot follow without a task. Series LE, lived
 * evidence.
 *
 * Needing a second input to hold the first. Enormously common, almost never
 * named, and one of the few patterns in this block where the ✓ panel is
 * simply permission.
 *
 * ✎ Documented in the attention literature and in every ADHD forum on
 * earth. Still needs a real reader.
 *
 * DO NOT PATHOLOGISE THE FIX. Doing the dishes to hear a podcast is not a
 * symptom being managed, it is a working strategy, and the reel says so.
 */

export const LE06NeedsASecondInput: React.FC = () => (
  <LivedEvidenceReel
    name="LE06 The podcast you cannot follow without a task"
    code="LE06"
    length="s"
    headline="You cannot follow it unless your hands are busy."
    mechanism="A second, undemanding input holds the first one still. Sitting down to listen is the hard version."
    looks={["Cannot follow a podcast sitting down.", "Loses the film unless there is knitting.", "Rewinds five times, then washes up and hears it."]}
    helps={["Give the hands something dull on purpose.", "Walk the call instead of sitting it.", "Stop apologising for doing both."]}
    first="You were not being rude."
    second="One input was never enough."
    endLine="Two things at once is how one of them gets heard."
    endSignature="Not a failure of attention. A different quantity of it."
    send="Send this to whoever thinks you are not listening."
  />
);
