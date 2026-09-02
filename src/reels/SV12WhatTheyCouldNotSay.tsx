import { BriefReel } from "./shared/SlateFour";

/**
 * SV12 — what four hundred and eighty submissions could not say. Series SV,
 * and the block's best reel.
 *
 * Who did not write one. People without the executive function to file a
 * submission about not having executive function. People without English.
 * People inside institutions. People who did not know the inquiry existed.
 *
 * WHY THIS IS THE BLOCK'S SELF-CRITIQUE AND NOT AN AFTERTHOUGHT. Every
 * other reel in this series leans on the 480 as authority. This one says
 * what that number is missing, and a block that quotes a corpus eleven
 * times without ever naming its selection bias is doing the thing it
 * accuses headlines of.
 *
 * [sourced] Read at source 1 Sep 2026 on the submission process and on any characterisation of
 * who participates.
 *
 * DO NOT SPEAK FOR THE PEOPLE WHO ARE ABSENT. The reel names the shape of
 * the gap. It does not fill it in with imagined content, and it does not
 * claim to know what those submissions would have said.
 */

export const SV12WhatTheyCouldNotSay: React.FC = () => (
  <BriefReel
    name="SV12 What 480 submissions could not say"
    code="SV12"
    length="l"
    headline="Who did not write one?"
    sub="Four hundred and eighty people managed a written submission to a parliamentary committee. Think about what that selects for."
    art={{"kind": "steps", "items": ["People who knew it was happening", "People who could write it down", "People not in prison, or in crisis", "People for whom English was not the barrier"], "markLast": true}}
    turnA="The corpus is real evidence."
    turnB="It is also a filtered one."
    endLine="Four hundred and eighty is the floor, not the population."
    endSignature="The authors say so themselves. We do not guess at what the missing submissions would have said."
    send="Send this to whoever quotes the number, including us."
  />
);
