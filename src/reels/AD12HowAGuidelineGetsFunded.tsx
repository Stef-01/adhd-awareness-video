import { BriefReel } from "./shared/SlateFour";

/**
 * AD12 — how a guideline gets funded. Series AD.
 *
 * The Australian ADHD guideline exists and is endorsed. Endorsement is not
 * implementation and implementation is not funding, and almost nobody
 * outside the sector knows those are three separate events.
 *
 * [needs sourcing] on the guideline's current status at every step. This is
 * the reel most likely to be quietly wrong six months after it is built.
 * **REVIEW BY: every twelve months.**
 *
 * CROSS-REFERENCE Z07, the guideline nobody funded.
 *
 * DO NOT NAME A VILLAIN. Each of the three steps stalls for boring
 * institutional reasons and pretending otherwise makes the reel easy to
 * dismiss.
 */

export const AD12HowAGuidelineGetsFunded: React.FC = () => (
  <BriefReel
    name="AD12 How a guideline gets funded"
    code="AD12"
    length="l"
    headline="Three steps, and we are on the first."
    sub="A guideline existing, a guideline being endorsed, and a guideline being paid for are three different events."
    art={{"kind": "steps", "items": ["Written, by the people who know", "Endorsed, by the colleges", "Implemented, in actual services", "Funded, so it can be"], "markLast": true}}
    turnA="We have the first two."
    turnB="Nobody pays for a document."
    endLine="Endorsed is not implemented. Implemented is not funded."
    endSignature="Check the guideline's status before quoting this. It is the reel most likely to date quietly."
    send="Send this to whoever thinks the guideline settled it."
  />
);
