import { BriefReel } from "./shared/SlateFour";

/**
 * AD05 — where your letter actually lands. Series AD.
 *
 * The path from an electorate inbox to a departmental brief. Demystifying
 * it is the reel; the turn is that volume on one topic is the thing that
 * moves, which is also why AD04's email is short.
 *
 * [needs sourcing] on the specifics of how correspondence is handled. The
 * general shape is well documented; the detail varies by office and should
 * not be asserted with false precision.
 *
 * DO NOT PROMISE A REPLY. Many offices reply and some do not, and the value
 * of writing does not depend on it.
 */

export const AD05WhereYourLetterLands: React.FC = () => (
  <BriefReel
    name="AD05 Where your letter actually lands"
    code="AD05"
    length="m"
    headline="Where does the letter go?"
    sub="Not into a void, and not onto a minister's desk either. Somewhere more useful than the first and less glamorous than the second."
    art={{"kind": "steps", "items": ["An electorate office inbox", "Sorted by topic, and counted", "A staffer's weekly summary", "A brief, if the count is unusual"], "markLast": true}}
    turnA="Nobody reads yours closely."
    turnB="Everybody counts it."
    endLine="One letter is a data point. That is not an insult."
    endSignature="Volume on one topic is the thing that moves, which is why AD04's email is four lines."
    send="Send this to whoever says it makes no difference."
  />
);
