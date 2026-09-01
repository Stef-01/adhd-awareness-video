import { BriefReel } from "./shared/SlateFour";

/**
 * AD11 — how to find the one that is open. Series AD.
 *
 * SPEC AMENDED, AND THIS ONE IS STRICTLY BETTER. The slate planned "the
 * consultation closing this month", built only when one is genuinely open
 * and unpublished when it closes. That reel is a maintenance liability with
 * a guaranteed expiry, and a dead link in an advocacy reel fails the exact
 * person it was for.
 *
 * Teaching somebody to find the live one themselves has no expiry, works in
 * every state, and works for the next inquiry as well as this one. It is
 * the difference between handing somebody a fish and telling them which
 * page the fish are on.
 *
 * DO NOT NAME A SPECIFIC CONSULTATION on screen. The moment one is named
 * this reel inherits the expiry it was written to avoid.
 *
 * DO NOT PROMISE ONE IS OPEN. Sometimes nothing is, and the reel says so —
 * a person who checks and finds nothing has still learned where to check,
 * which is the durable part.
 *
 * [needs sourcing] on the names of the places to look. Verify each still
 * exists and is the current front door before this ships. REVIEW BY: every
 * twelve months.
 */

export const AD11FindTheOpenOne: React.FC = () => (
  <BriefReel
    name="AD11 How to find the consultation that is open"
    code="AD11"
    length="m"
    headline="Find the one that is open now."
    sub="Consultations open and close constantly and nobody announces them to you. There are four places they surface, and they are all public."
    art={{"kind": "steps", "items": ["Your state health department's consultation page", "Federal department consultation hubs", "Parliamentary committee inquiry pages", "The advocacy bodies, who track them for you"], "markLast": true}}
    turnA="Sometimes nothing is open."
    turnB="Knowing where to look outlasts that."
    endLine="Four pages. Bookmark them once."
    endSignature="No consultation named on purpose. Naming one gives this reel the expiry date it was written to avoid."
    send="Send this to whoever wants to do more than post."
  />
);
