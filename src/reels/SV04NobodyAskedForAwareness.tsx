import { BriefReel } from "./shared/SlateFour";

/**
 * SV04 — nobody's top ask was awareness. Series SV.
 *
 * The ranked list of what people asked for, and the thing that is not on
 * it.
 *
 * THE MOST UNCOMFORTABLE REEL ON THE SLATE, FOR US SPECIFICALLY. Awareness
 * is what our own category mostly produces, this project included. Four
 * hundred and eighty people had an open field and a parliamentary committee
 * reading it, and not one of the ranked categories is "more people knowing
 * about it".
 *
 * CROSS-REFERENCE SC23, AD09 and RF15.
 *
 * [needs sourcing]
 *
 * DO NOT SAY awareness is worthless. It is how people find out the question
 * exists. The finding is about priority, not about value, and overstating
 * it would be the same error the reel is criticising.
 */

export const SV04NobodyAskedForAwareness: React.FC = () => (
  <BriefReel
    name="SV04 Nobody's top ask was awareness"
    code="SV04"
    length="l"
    headline="Awareness is not on the list."
    sub="Four hundred and eighty people, an open field, and a parliamentary committee reading it. This is what they asked for."
    art={{"kind": "bars", "items": [{"label": "Affordable, accessible care", "pct": 71}, {"label": "Ongoing support and therapy", "pct": 59}, {"label": "Sensitive provision, diverse groups", "pct": 43}, {"label": "NDIS recognition", "pct": 40}, {"label": "School and workplace support", "pct": 34}], "note": "awareness does not appear in the ranked categories"}}
    turnA="We make awareness content."
    turnB="They asked for something else."
    endLine="They were not short of awareness. They were short of appointments."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever books the awareness budget."
  />
);
