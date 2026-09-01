import { BriefReel } from "./shared/SlateFour";

/**
 * AD06 — the number they will ask you for. Series AD.
 *
 * Every advocacy conversation ends with "how many people in my electorate?"
 * Knowing the prevalence figure and how to scale it to a seat is the
 * preparation that makes the ask land.
 *
 * [needs sourcing] on the arithmetic. Prevalence estimates vary by method
 * and an average electorate size changes with redistribution; both need
 * checking before this ships, and the reel should show the working so
 * anyone can redo it.
 *
 * DO NOT PUT A PRECISE HEADCOUNT ON SCREEN as though it were measured. It
 * is an estimate scaled from an estimate and the reel says so.
 */

export const AD06TheNumberTheyAsk: React.FC = () => (
  <BriefReel
    name="AD06 The number they will ask you for"
    code="AD06"
    length="m"
    headline="“How many in my electorate?”"
    sub="It is the first thing you will be asked and the answer is arithmetic, not research."
    art={{"kind": "steps", "items": ["Take the adult prevalence estimate", "Take the electorate's adult population", "Multiply. Show the working", "Say it is an estimate, because it is"], "markLast": true}}
    turnA="It is an estimate scaled"
    turnB="from an estimate. Say so."
    endLine="Show the arithmetic and nobody can dismiss it."
    endSignature="Check the prevalence figure and the electorate size before you use this."
    send="Send this to whoever is writing to their MP."
  />
);
