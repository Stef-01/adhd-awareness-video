import { BriefReel } from "./shared/SlateFour";

/**
 * CM12 — tell us about your mornings. Series CM.
 *
 * SPEC AMENDED, AND THE AMENDMENT IS THE POINT. The slate planned this as
 * "what five hundred of you said about mornings" — our own comments,
 * aggregated, as evidence. That reel cannot be built, because we have no
 * comments to aggregate and no permission to use them if we did, and
 * inventing a community's words is fabrication with extra steps.
 *
 * So it is built as the reel that comes first: the one that asks. It poses
 * one narrow question and states, on screen, exactly what happens to the
 * answers. That is not a placeholder for the consent process — **it is the
 * consent process, made public and specific**, which is the only form of it
 * worth having.
 *
 * The aggregated version becomes possible roughly a month after this posts.
 * If the answers do not come, there is no reel and that is a real answer
 * too.
 *
 * THE TERMS ON SCREEN ARE BINDING. Paraphrase by default, nothing
 * republished without asking that person, and removal on request without
 * anyone having to explain themselves. If a future reel breaks any of
 * those, this reel was a lie and the whole block loses the thing it is
 * built on.
 *
 * DO NOT ASK AN OPEN QUESTION. "Tell us your experience" gets nothing
 * usable. One narrow question about one ordinary hour is what produces
 * answers somebody can actually count.
 */

export const CM12TellUsAboutMornings: React.FC = () => (
  <BriefReel
    name="CM12 Tell us about your mornings"
    code="CM12"
    length="l"
    headline="What is your morning actually like?"
    sub="Not the routine you meant to have. The forty minutes between the alarm going off and leaving the house."
    art={{"kind": "steps", "items": ["One question. Reply if you want to", "We paraphrase. We do not quote you", "Nothing goes out without asking you first", "Ask us to remove it and we do, no reason needed"], "markLast": true}}
    turnA="If enough people answer,"
    turnB="that becomes evidence."
    endLine="Answer or do not. The terms are the same either way."
    endSignature="These terms are binding. If a later reel breaks one of them, this reel was a lie."
    send="Send this to whoever has the same forty minutes."
  />
);
