import { BriefReel } from "./shared/SlateFour";

/**
 * CM14 — what we do with what you tell us. Series CM.
 *
 * SPEC AMENDED. The slate planned "the one word you all used" — a word
 * recurring across hundreds of messages — and set its own condition: only
 * build it if a word genuinely does recur, and cut it rather than pick one.
 * We have no corpus, so by that rule it is unbuildable, and picking a word
 * would be exactly the failure the rule exists to prevent.
 *
 * What replaces it is the thing the whole block was waiting on. CM12, CM19
 * and CM20 were all held behind "a consent process that does not exist
 * yet". This reel is that process, written down and published, which is the
 * only version anybody can hold us to.
 *
 * WHY IT IS A REEL AND NOT A POLICY PAGE. A policy page is where an
 * organisation puts the things it hopes nobody reads. Putting it in the
 * feed, in the same format as everything else, is the difference between
 * having a rule and being accountable to one.
 *
 * DO NOT SOFTEN ANY OF THE FOUR LINES. Each is a commitment that costs us
 * something — paraphrase costs impact, asking first costs speed, removal on
 * request costs an asset, and never using a comment as a testimonial costs
 * the easiest marketing there is. A version of this reel with a hedge in it
 * is worse than not posting it.
 */

export const CM14WhatWeDoWithIt: React.FC = () => (
  <BriefReel
    name="CM14 What we do with what you tell us"
    code="CM14"
    length="l"
    headline="What we do with what you tell us."
    sub="Four rules, published so somebody can hold us to them. Each one costs us something, which is how you know they are real."
    art={{"kind": "rows", "items": [{"label": "We paraphrase", "note": "your words stay yours unless you say otherwise"}, {"label": "We ask first", "note": "every time, before anything of yours goes out"}, {"label": "We remove on request", "note": "no reason required, no conversation needed"}, {"label": "We never use it to sell", "note": "a comment is not a testimonial"}]}}
    turnA="A rule nobody can check"
    turnB="is a preference."
    endLine="Published so you can hold us to it."
    endSignature="Each of the four costs us something. That is the only reason to believe them."
    send="Send this to anyone deciding whether to reply to us."
  />
);
