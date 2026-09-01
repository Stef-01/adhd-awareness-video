import { BriefReel } from "./shared/SlateFour";

/**
 * AD01 — fifteen recommendations, one fully supported. Series AD, advocacy.
 *
 * The Senate inquiry's report against the government's answer, as a tally
 * that does not close. The block's establishing reel and the one most
 * likely to be sent to an MP.
 *
 * [needs sourcing] AND THE NUMBER IS THE WHOLE REEL. The inquiry reported
 * fifteen recommendations in November 2023 and the government response is
 * widely described as fully supporting one of them. Before this ships
 * somebody opens the response document and counts the categories themselves
 * — supported, supported in principle, noted — because "one fully
 * supported" is a summary and summaries are what X02 taught us to check. If
 * the count is different, the reel changes, not the source.
 *
 * REVIEW BY: every federal budget.
 *
 * DO NOT SAY nothing has happened. AD20 exists because that is not true and
 * because a block that only ever describes failure teaches people it is
 * hopeless.
 */

export const AD01FifteenRecommendations: React.FC = () => (
  <BriefReel
    name="AD01 Fifteen recommendations, one funded"
    code="AD01"
    length="l"
    headline="Fifteen recommendations. One funded."
    sub="The Senate inquiry reported in November 2023. This is what the answer looked like."
    art={{"kind": "ledger", "left": "RECOMMENDED", "right": "FULLY SUPPORTED", "leftItems": ["a national framework", "uniform prescribing", "workforce training", "Medicare access", "and eleven more"], "rightItems": ["one"]}}
    turnA="The rest were noted, or supported"
    turnB="in principle. Which commits to nothing."
    endLine="Fifteen asks. One answer."
    endSignature="Count the categories in the response yourself before you quote this. Summaries are what we check."
    send="Send this to your local member."
  />
);
