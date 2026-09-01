import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE26 — the self-esteem nobody assessed. Series LE.
 *
 * A documented impact that appears in no diagnostic instrument. The
 * assessment measures attention and impulsivity; the thing most people
 * arrive carrying is thirty years of conclusions about themselves.
 *
 * ⚕ AND IT SITS NEXT TO DEPRESSION. The reel must acknowledge that boundary
 * and must not cross it. The ✓ panel is about naming and raising, not about
 * treating.
 *
 * ✎ Half-satisfied by the study. Still needs a real reader.
 */

export const LE26SelfEsteem: React.FC = () => (
  <LivedEvidenceReel
    name="LE26 The self-esteem nobody assessed"
    code="LE26"
    length="m"
    headline="Nobody assessed what it cost you."
    mechanism="The instrument measures attention. It does not measure thirty years of conclusions you drew about yourself from failing at it."
    looks={["Assumes incompetence before evidence arrives.", "Braced for the criticism, permanently.", "Assessed for attention. Not for the rest."]}
    helps={["Say it in the appointment. It is relevant.", "Ask what support exists for the aftermath.", "Separate the pattern from the verdict on you."]}
    first="They assessed the attention."
    second="You brought thirty years of conclusions."
    endLine="It is not in the instrument. It is still the thing."
    endSignature="If this has become heavier than low confidence, that is worth raising with someone directly."
    send="Send this to whoever only asked about focus."
  />
);
