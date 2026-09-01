import { BriefReel } from "./shared/SlateFour";

/**
 * AD18 — who else is already asking. Series AD.
 *
 * The colleges, the advocacy bodies, the professional associations. The
 * turn is that they mostly agree, which makes the absence of movement the
 * story rather than the disagreement.
 *
 * [needs sourcing] on every organisation named and on what each has
 * actually called for. **Do not put a body's name on screen implying a
 * position it has not taken publicly.** That is a fast way to lose the
 * relationships this project depends on.
 *
 * DO NOT IMPLY UNANIMITY. RACGP and RANZCP have taken meaningfully
 * different positions on parts of this and Z03 exists because that
 * disagreement is real and reasonable.
 */

export const AD18WhoElseIsAsking: React.FC = () => (
  <BriefReel
    name="AD18 Who else is already asking"
    code="AD18"
    length="m"
    headline="They already agree with each other."
    sub="Colleges, advocacy bodies and professional associations, mostly asking for the same first thing."
    art={{"kind": "rows", "items": [{"label": "The colleges", "note": "have published positions. Read them, do not summarise them"}, {"label": "The advocacy bodies", "note": "have been asking since before the inquiry"}, {"label": "The disagreement", "note": "is real, and it is narrower than the agreement"}]}}
    turnA="The argument is not the obstacle."
    turnB="Nobody is being asked to settle it."
    endLine="Broad agreement, and no movement. That is the story."
    endSignature="Check every position at source. Do not put a body's name to something it has not said."
    send="Send this to whoever thinks the sector is split."
  />
);
