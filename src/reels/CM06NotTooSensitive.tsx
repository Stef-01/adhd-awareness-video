import { InCommonReel } from "./shared/SlateFour";

/**
 * CM06 — you are not "too sensitive". Series CM.
 *
 * Straight from the recon: emotions at full volume before you know what you
 * are feeling, and a body that reacts before the brain has words.
 *
 * ⚕ BECAUSE THE BOUNDARY MATTERS. Emotional dysregulation overlaps with
 * several other things and this reel must not draw a line it is not
 * qualified to draw. It describes a sequence — reaction, then recognition —
 * and does not tell anybody what they have.
 *
 * ✎ Needs a real reader.
 *
 * CROSS-REFERENCE J02, which handles rejection sensitivity carefully. Do
 * not undo that care.
 */

export const CM06NotTooSensitive: React.FC = () => (
  <InCommonReel
    name="CM06 You are not too sensitive"
    code="CM06"
    length="m"
    headline="You are not too sensitive."
    sub="Your body reacted before your brain had the words for what it was reacting to."
    rows={[{"label": "the reaction", "note": "full volume, immediately, no warning"}, {"label": "the words", "note": "arrive four minutes later, if at all"}, {"label": "the label", "note": "dramatic, from someone who saw the first part"}]}
    first="That is dysregulation."
    second="It is not you being dramatic."
    endLine="The reaction arrived before the reason did."
    endSignature="If this is making life hard rather than just loud, it is worth raising with someone."
    send="Send this to whoever called you dramatic."
  />
);
