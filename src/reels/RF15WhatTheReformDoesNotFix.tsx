import { BriefReel } from "./shared/SlateFour";

/**
 * RF15 — what the reform does not fix. Series RF, and the block's honesty
 * reel.
 *
 * A GP pathway does not create psychologists, school support, ongoing care
 * or affordability. Assessment capacity was never the only bottleneck and
 * treating the reform as the answer sets up a disappointment that will be
 * blamed on the wrong thing.
 *
 * WHY IT MATTERS THAT WE SAY THIS FIRST. When the reform underdelivers —
 * and on the numbers in SV03 and SV07 it will, because it does not touch
 * either of them — the accounts that oversold it will lose the audience.
 * This reel is the reason we will still be credible then.
 *
 * CROSS-REFERENCE AD20, which is the win. Both are true and they should be
 * posted together.
 *
 * [needs sourcing] on anything specific that ends up on screen.
 */

export const RF15WhatTheReformDoesNotFix: React.FC = () => (
  <BriefReel
    name="RF15 What the reform does not fix"
    code="RF15"
    length="l"
    headline="This does not fix the thing underneath."
    sub="A prescribing pathway is a real improvement to one step. Almost everything people asked for was a different step."
    art={{"kind": "ledger", "left": "WHAT IT FIXES", "right": "WHAT IT DOES NOT", "leftItems": ["who can start", "and continue", "treatment", "in some states"], "rightItems": ["what it costs", "ongoing support", "school support", "psychology access"]}}
    turnA="It is a real improvement."
    turnB="It is one step of six."
    endLine="The bottleneck moved. It did not close."
    endSignature="AD20 is the win. Post them together or neither is honest."
    send="Send this to whoever says the problem is solved."
  />
);
