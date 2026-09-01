import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE10 — still, and not at rest. Series LE, lived evidence.
 *
 * Internal hyperactivity, taken directly from the best-liked post in the
 * recon: the body is still and the brain is doing laps. This is the pattern
 * most often missed in adults, and most often missed in women, because the
 * diagnostic image is a boy who cannot stay in a chair.
 *
 * CROSS-REFERENCE M02, which is the tug-of-war, and B04, which is why rest
 * does not work.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY that this is anxiety. It overlaps, it is not the same, and
 * telling somebody which one they have is not a job a reel can do.
 */

export const LE10StillNotAtRest: React.FC = () => (
  <LivedEvidenceReel
    name="LE10 Still, and not at rest"
    code="LE10"
    length="m"
    headline="Sitting still, and not at rest."
    mechanism="The hyperactivity moved inwards. It did not stop, and stillness on the outside is what makes it invisible."
    looks={["On the couch, and should be doing something.", "TV, phone, planning and worrying at once.", "Rarely feels genuinely switched off."]}
    helps={["Give it one task, not none. Rest is not empty.", "Move first, then sit. In that order.", "Name it as restlessness, not as failure."]}
    first="You were never lazy on the couch."
    second="You were never off duty either."
    endLine="Hyperactivity does not always look like hyperactivity."
    endSignature="The body went still. Nobody checked whether anything else had."
    send="Send this to whoever says you never relax."
  />
);
