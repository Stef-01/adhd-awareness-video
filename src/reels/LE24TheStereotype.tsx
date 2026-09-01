import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE24 — the stereotype you had to argue past. Series LE.
 *
 * What people had to disprove before they were assessed. Not the criteria —
 * the picture in the room.
 *
 * CROSS-REFERENCE D06, which is about the checklist being written watching
 * boys. This is the same problem at the point of contact rather than in the
 * manual.
 *
 * ✎ Half-satisfied by the study. Still needs a real reader.
 */

export const LE24TheStereotype: React.FC = () => (
  <LivedEvidenceReel
    name="LE24 The stereotype you had to argue past"
    code="LE24"
    length="s"
    headline="You had to argue past the picture."
    mechanism="Not the criteria. The image in the room: a boy, a chair he cannot stay in, and a school that rang home."
    looks={["Too organised. Too calm. Too employed.", "Too good at school, thirty years ago.", "Not the picture, so not assessed."]}
    helps={["Describe the cost, not the coping.", "Bring the school reports. They read differently.", "Say the word inattentive, out loud."]}
    first="You did not fit the picture."
    second="The picture was drawn watching somebody else."
    endLine="The image in the room is older than the criteria."
    endSignature="Being organised is a strategy. It is not evidence against."
    send="Send this to whoever was told they are too together for this."
  />
);
