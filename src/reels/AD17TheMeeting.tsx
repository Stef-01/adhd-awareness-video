import { BriefReel } from "./shared/SlateFour";

/**
 * AD17 — the meeting you are allowed to ask for. Series AD.
 *
 * Electorate offices take meetings and almost nobody books one. What to say
 * when you call, in nine words.
 *
 * DO NOT OVERSELL IT. You will most likely meet a staffer, not the member,
 * and that is genuinely fine — the staffer writes the brief. The reel says
 * this plainly so nobody arrives disappointed.
 *
 * [needs sourcing] on nothing, but check the phrasing against how an
 * electorate office actually books, which varies.
 */

export const AD17TheMeeting: React.FC = () => (
  <BriefReel
    name="AD17 The meeting you are allowed to ask for"
    code="AD17"
    length="s"
    headline="You can just ask for a meeting."
    sub="Electorate offices take them. Almost nobody books one, which is exactly why booking one works."
    art={{"kind": "steps", "items": ["Call the electorate office", "“I would like fifteen minutes about ADHD”", "Take one page and one ask", "Expect a staffer. That is the useful person"], "markLast": true}}
    turnA="You will probably meet a staffer."
    turnB="The staffer writes the brief."
    endLine="Fifteen minutes, one page, one ask."
    endSignature="Meeting the member is not the goal. Being in the brief is."
    send="Send this to whoever has never done this."
  />
);
