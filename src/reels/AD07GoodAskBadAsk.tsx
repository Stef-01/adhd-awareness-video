import { BriefReel } from "./shared/SlateFour";

/**
 * AD07 — a good ask and a bad ask. Series AD.
 *
 * Same person, same issue, two letters. The left one is a feeling. The
 * right one names a recommendation, a number and a date. Nothing else
 * differs, and the difference is everything.
 *
 * DO NOT SNEER AT THE FIRST LETTER. It is what almost everybody writes,
 * including us, and it is written by somebody who is genuinely upset. The
 * reel upgrades it; it does not mock it.
 */

export const AD07GoodAskBadAsk: React.FC = () => (
  <BriefReel
    name="AD07 A good ask and a bad ask"
    code="AD07"
    length="m"
    headline="Same issue. Two letters."
    sub="One of them gets logged as sentiment. The other gets logged as a question that needs answering."
    art={{"kind": "ledger", "left": "LOGGED AS SENTIMENT", "right": "LOGGED AS A QUESTION", "leftItems": ["“this is unfair”", "“something must", "change”", "no date", "no ask"], "rightItems": ["one recommendation", "one number", "one date", "one question", "a reply expected"]}}
    turnA="Both are honest."
    turnB="Only one needs an answer."
    endLine="Make it answerable and it has to be answered."
    endSignature="The first letter is what almost everybody writes, including us. This upgrades it."
    send="Send this to whoever is drafting one."
  />
);
