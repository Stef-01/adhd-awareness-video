import { InCommonReel } from "./shared/SlateFour";

/**
 * CM13 — the thing nobody says at the school gate. Series CM.
 *
 * Parents of diagnosed kids, saying the quiet part: that it is relentless,
 * that they are not always warm about it, and that they would still not
 * change the child.
 *
 * CROSS-REFERENCE F04, which is the "it was not your parenting" reel.
 *
 * ✎ Needs a real reader, and specifically a parent.
 *
 * DO NOT MAKE THE CHILD THE PROBLEM. Every sentence here is about the
 * adult's capacity. If a line reads as a complaint about a kid, cut it.
 */

export const CM13TheSchoolGate: React.FC = () => (
  <InCommonReel
    name="CM13 The thing nobody says at the school gate"
    code="CM13"
    length="m"
    headline="Nobody says it at the school gate."
    sub="That it is relentless, that you are not always warm about it, and that both of those are true at once."
    rows={[{"label": "what gets said", "note": "“she is such a character”"}, {"label": "what does not", "note": "that this morning took ninety minutes"}, {"label": "why", "note": "because it sounds like blaming the child"}]}
    first="You are not complaining about them."
    second="You are describing your own week."
    endLine="Saying it is hard is not saying they are the problem."
    endSignature="Every sentence here is about the adult's capacity. None of it is about the kid."
    send="Send this to the parent standing next to you."
  />
);
