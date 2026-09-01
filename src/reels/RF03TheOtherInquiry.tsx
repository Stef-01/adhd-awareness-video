import { BriefReel } from "./shared/SlateFour";

/**
 * RF03 — the other inquiry got a budget line. Series RF.
 *
 * THE MOST INCENDIARY REEL ON THE SLATE AND IT MUST NOT BECOME WHAT IT
 * LOOKS LIKE. Read this before touching the copy.
 *
 * The autism select committee's recommendations were accompanied by a
 * substantial budget measure. The ADHD inquiry's were not. That is a fact
 * about a government's choices between two of its own processes.
 *
 * IT IS NOT AN ARGUMENT THAT AUTISM FUNDING WAS WRONG, AND IT IS NOT A
 * CLAIM ON SOMEBODY ELSE'S MONEY. Autistic people fought for that funding
 * for decades and a great many people are both autistic and ADHD — Series M
 * exists precisely because that overlap is the norm rather than the
 * exception. A reel that reads as resentment towards autism funding would
 * be a genuine harm to people this project serves, and it would deserve
 * every bit of the response it got.
 *
 * The copy therefore says the comparison out loud and names the wrong
 * reading explicitly, on screen, in the payoff. If a future edit removes
 * that line, the reel comes down.
 *
 * [needs sourcing] on the budget figure, the year and the exact scope of
 * the measure.
 */

export const RF03TheOtherInquiry: React.FC = () => (
  <BriefReel
    name="RF03 The other inquiry got funded"
    code="RF03"
    length="l"
    headline="One inquiry got a budget line."
    sub="Two Senate processes, two sets of recommendations, one of them with money attached. Both communities asked. One got answered."
    art={{"kind": "ledger", "left": "AUTISM INQUIRY", "right": "ADHD INQUIRY", "leftItems": ["recommendations", "a budget measure", "in the same", "budget cycle"], "rightItems": ["fifteen", "recommendations", "one supported", "no measure"]}}
    turnA="That funding was fought for and"
    turnB="deserved. This is not about it."
    endLine="Two processes. One answer. Same government."
    endSignature="Not an argument against autism funding. Many of the people in both columns are the same people."
    send="Send this to whoever holds the budget."
  />
);
