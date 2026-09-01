import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE22 — it took three appointments to be believed. Series LE.
 *
 * Difficulty accessing specialists, told as a sequence rather than as a
 * complaint. The reel counts appointments, because a count is harder to
 * dismiss than a feeling.
 *
 * ✎ Documented in the UQ study and in the McGill 2026 review. Still needs a
 * real reader.
 *
 * DO NOT SAY three is typical. We do not know the distribution and
 * inventing one would be exactly the 87% problem.
 */

export const LE22ThreeAppointments: React.FC = () => (
  <LivedEvidenceReel
    name="LE22 It took three appointments to be believed"
    code="LE22"
    length="s"
    headline="Three appointments before anyone listened."
    mechanism="Not one refusal. A sequence of them, each individually reasonable, adding up to years."
    looks={["First visit: probably stress. Come back.", "Second: a referral that went nowhere.", "Third: finally assessed. Years later."]}
    helps={["Keep a one-page history. Reuse it.", "Ask what would change their mind.", "Take somebody with you who has seen it."]}
    first="You were not being difficult."
    second="You were being persistent, and it worked."
    endLine="Nobody should need three attempts. Many people do."
    endSignature="Each refusal was reasonable on its own. That is how the years accumulate."
    send="Send this to whoever is about to give up asking."
  />
);
