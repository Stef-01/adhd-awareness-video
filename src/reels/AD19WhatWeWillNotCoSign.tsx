import { BriefReel } from "./shared/SlateFour";

/**
 * AD19 — the thing we will not co-sign. Series AD.
 *
 * Where ADHDme declines to join a campaign, and why. Idea 98 in the
 * performance spec. Refusing publicly is the most credibility we can buy in
 * twenty seconds.
 *
 * THIS ONE NEEDS THE OWNER. Like AD13, it is the project taking a position
 * rather than reporting one, and the specific refusals below are
 * placeholders illustrating the shape.
 *
 * DO NOT NAME THE CAMPAIGN OR THE ORGANISATION. The reel is about our own
 * line, not about somebody else's conduct, and naming turns a statement of
 * principle into a fight we cannot fund.
 */

export const AD19WhatWeWillNotCoSign: React.FC = () => (
  <BriefReel
    name="AD19 The thing we will not co-sign"
    code="AD19"
    length="m"
    headline="Three things we will not sign."
    sub="Stating a line in public is the only version of a line that means anything."
    art={{"kind": "rows", "items": [{"label": "Anything with a product attached", "note": "a directory that sells is not a directory"}, {"label": "Anything claiming a cure", "note": "including the ones that mean well"}, {"label": "Anything that needs a villain", "note": "clinicians included, and especially"}]}}
    turnA="Nobody is named here."
    turnB="The line is ours, not theirs."
    endLine="A line you have never refused anything with is not a line."
    endSignature="Owner-authored. These three are the shape, not the final list."
    send="Send this to whoever asked us to sign something."
  />
);
