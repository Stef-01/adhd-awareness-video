import { BriefReel } from "./shared/SlateFour";

/**
 * AD10 — say it in the room, not the comments. Series AD.
 *
 * One sentence to say at a practice, a school meeting or an HR review, and
 * the observation that it lands harder there than anywhere online.
 *
 * DELIBERATELY ANTI-ENGAGEMENT, which is why it will be sent rather than
 * liked. A reel telling people that the comments section is the least
 * useful place to be angry is not going to do well in a comments section,
 * and that is fine.
 *
 * DO NOT MAKE THE SENTENCE A DEMAND. It is a question, because a question
 * has to be answered and a demand can be absorbed.
 */

export const AD10SayItInTheRoom: React.FC = () => (
  <BriefReel
    name="AD10 Say it in the room, not the comments"
    code="AD10"
    length="s"
    headline="Say it in the room."
    sub="The comment costs you nothing and changes nothing. The sentence in the room costs something and occasionally works."
    art={{"kind": "rows", "items": [{"label": "At the practice", "note": "“what is the wait, and is there a cancellation list?”"}, {"label": "At the school", "note": "“what is written into the plan, exactly?”"}, {"label": "At work", "note": "“can we put that adjustment in writing?”"}]}}
    turnA="Three questions, in three rooms."
    turnB="All of them harder than a comment."
    endLine="A question has to be answered. A post does not."
    endSignature="This reel will do badly in a comments section, which is approximately the point."
    send="Send this to whoever has a meeting this week."
  />
);
