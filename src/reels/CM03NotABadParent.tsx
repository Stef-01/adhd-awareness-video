import { InCommonReel } from "./shared/SlateFour";

/**
 * CM03 — you are not a bad parent. Series CM.
 *
 * The recon's highest-recognition slide: the whining, the touching, the
 * noise and the "MUM!" all arriving at once, and suddenly needing everyone
 * to stop needing you.
 *
 * ⚕ BECAUSE PARENTAL GUILT IS WHERE THIS CATEGORY DOES THE MOST DAMAGE. Get
 * the tone wrong and this reel either excuses something it should not, or
 * confirms a fear the reader arrived with. It does neither: it names a
 * capacity event and says the love was never the variable.
 *
 * ✎ Needs a real reader, and specifically a parent.
 *
 * DO NOT SAY that anyone's parenting is fine. We cannot know that and it is
 * not the claim.
 */

export const CM03NotABadParent: React.FC = () => (
  <InCommonReel
    name="CM03 You are not a bad parent"
    code="CM03"
    length="m"
    headline="You are not a bad parent."
    sub="You needed everyone to stop needing you, for four minutes, and then you felt sick about it."
    rows={[{"label": "the noise", "note": "questions, touching, volume, all at once"}, {"label": "the tank", "note": "empty two hours before bedtime"}, {"label": "the guilt", "note": "arrives before your voice has finished"}]}
    first="Your capacity ran out."
    second="Your love did not."
    endLine="Capacity is a quantity. Love is not."
    endSignature="T02 and T01 are the practical versions if this is a daily thing rather than a hard week."
    send="Send this to the parent who thinks they are failing."
  />
);
