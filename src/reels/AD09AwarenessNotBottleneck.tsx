import { BriefReel } from "./shared/SlateFour";

/**
 * AD09 — awareness is not the bottleneck. Series AD.
 *
 * The advocacy version of SC23. Awareness went up; the number of people who
 * can assess anybody did not.
 *
 * CROSS-REFERENCE SC23 and SV04. SC23 is the twelve-second send cut, SV04
 * is the finding that nobody's top ask was awareness, and this is the
 * version aimed at whoever is planning next October.
 *
 * DO NOT SAY awareness work is worthless. It found a lot of the people now
 * stuck on the waiting list, which is the reel's actual argument: it
 * worked, and it worked into a system with no capacity behind it.
 */

export const AD09AwarenessNotBottleneck: React.FC = () => (
  <BriefReel
    name="AD09 Awareness is not the bottleneck"
    code="AD09"
    length="m"
    headline="Awareness is not the bottleneck."
    sub="It worked. That is the problem. It found people, and there was nothing behind the door it opened."
    art={{"kind": "rows", "items": [{"label": "What went up", "note": "searches, referrals, people asking the question"}, {"label": "What did not", "note": "the number of people who can assess anybody"}, {"label": "What that makes", "note": "a longer queue, and a better-informed one"}]}}
    turnA="Awareness worked."
    turnB="It worked into a wall."
    endLine="More people knowing is not more people being seen."
    endSignature="SV04: nobody's top ask, across 480 submissions, was awareness."
    send="Send this to whoever is planning next October."
  />
);
