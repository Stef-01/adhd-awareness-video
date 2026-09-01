import { BriefReel } from "./shared/SlateFour";

/**
 * AD15 — your experience is admissible. Series AD.
 *
 * Inquiries take lived experience as evidence and most people do not know
 * that. A list of what a useful submission actually contains.
 *
 * ✎ AND [needs sourcing]. The submission guidance must be read properly
 * rather than summarised from memory, and the list below checked against
 * it. Getting this wrong wastes somebody's afternoon and their courage.
 *
 * CROSS-REFERENCE SV01 and AD03. Four hundred and eighty people already did
 * this and it was counted; that is the argument for doing it.
 *
 * DO NOT PROMISE it will be published or read individually. Submissions can
 * be confidential, can be name-withheld, and are mostly read in aggregate —
 * and the reel says so, because being surprised by that afterwards is
 * worse.
 */

export const AD15YourExperienceIsAdmissible: React.FC = () => (
  <BriefReel
    name="AD15 Your experience is admissible"
    code="AD15"
    length="l"
    headline="Your experience is evidence."
    sub="Not a metaphor. Committees take written submissions from people with lived experience and they are counted as evidence."
    art={{"kind": "steps", "items": ["What happened, with dates", "What it cost, in money and time", "What would have changed it", "You can ask to withhold your name"], "markLast": true}}
    turnA="It is read in aggregate."
    turnB="It is still read."
    endLine="Four hundred and eighty people already did this."
    endSignature="Read the committee's own guidance before writing. Submissions can be confidential or name-withheld."
    send="Send this to whoever says nobody would listen."
  />
);
