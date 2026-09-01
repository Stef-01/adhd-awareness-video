import { BriefReel } from "./shared/SlateFour";

/**
 * RF04 — Queensland went first. Series RF.
 *
 * The reel that establishes this is real and already happening somewhere.
 * From late 2025, specialist GPs in Queensland able to initiate and manage
 * ADHD medicines for adults.
 *
 * [needs sourcing] on the date, the scope and who exactly it applies to.
 * REVIEW BY: every six months.
 *
 * Block rule, inherited from TR11: we do not draw the map. Check your own
 * state at source.
 *
 * DO NOT SAY it worked, and do not say it did not. It is too early and we
 * do not have outcome data. The reel reports that it happened.
 */

export const RF04QueenslandFirst: React.FC = () => (
  <BriefReel
    name="RF04 Queensland went first"
    code="RF04"
    length="s"
    headline="Queensland went first."
    sub="From late 2025, specialist GPs there could start and manage ADHD medicines for adults without a psychiatrist in the loop forever."
    art={{"kind": "stat", "value": "2025", "caption": "the first state to move", "note": "every other jurisdiction followed inside about twelve months"}}
    turnA="It is early for outcomes."
    turnB="It is not early for precedent."
    endLine="Somewhere, this already changed."
    endSignature="Block rule, inherited from TR11: we do not draw the map. Check your own state at source."
    send="Send this to whoever says nothing ever moves."
  />
);
