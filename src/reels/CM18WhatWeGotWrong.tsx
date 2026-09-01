import { BriefReel } from "./shared/SlateFour";

/**
 * CM18 — what we got wrong, and who told us. Series CM.
 *
 * Corrections we made because viewers pushed back, credited to the pushing
 * back. Idea 87 in the performance spec, in its community form.
 *
 * WHY THIS IS THE CHEAPEST CREDIBILITY ON THE SLATE. Every account in this
 * category claims to be evidence-led. Almost none of them ever publish a
 * correction, because a correction looks like a loss. It is the opposite:
 * it is the only observable difference between an account that checks
 * things and an account that says it does.
 *
 * THE LIST MUST BE REAL. This reel does not ship with invented examples.
 * X02's attribution, X03's Dog Man claim and PT03's Hansard framing are
 * three genuine corrections already in the repo's git history, and there
 * will be more by the time this is built. Use those.
 *
 * DO NOT CREDIT ANYONE BY NAME without asking. The pushback came from real
 * people and naming them is a decision they get to make.
 */

export const CM18WhatWeGotWrong: React.FC = () => (
  <BriefReel
    name="CM18 What we got wrong, and who told us"
    code="CM18"
    length="m"
    headline="Three things we got wrong."
    sub="Corrected because somebody said so. Every account in this category claims to check things and almost none ever publish a correction."
    art={{"kind": "rows", "items": [{"label": "A quote we could not produce", "note": "pulled, then restored when the source was found"}, {"label": "A claim from a publisher blurb", "note": "narrowed to what the interview actually said"}, {"label": "A submission that was Hansard", "note": "reframed, and the reel rebuilt around it"}]}}
    turnA="A correction looks like a loss."
    turnB="It is the only proof we check."
    endLine="If we get one wrong, tell us. We will say so here."
    endSignature="Real corrections only. Nobody is credited by name without being asked first."
    send="Send this to whoever says we never admit anything."
  />
);
