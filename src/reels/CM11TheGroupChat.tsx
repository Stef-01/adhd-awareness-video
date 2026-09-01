import { InCommonReel } from "./shared/SlateFour";

/**
 * CM11 — the group chat you went quiet in. Series CM.
 *
 * One thread, months of gaps, nobody angry. The turn is that the other
 * people mostly did not notice, and the shame was doing all of the work on
 * its own.
 *
 * ✎ Needs a real reader, and this one is easy to get wrong: for some people
 * the others did notice, and hurt.
 *
 * DO NOT PROMISE that nobody minded. The reel says most of the time, which
 * is honest, and leaves room for the times it is not true.
 */

export const CM11TheGroupChat: React.FC = () => (
  <InCommonReel
    name="CM11 The group chat you went quiet in"
    code="CM11"
    length="s"
    headline="You went quiet in the group chat."
    sub="Four months of reading and not replying, and then it was too late to say anything at all."
    rows={[{"label": "month one", "note": "read it. Meant to reply. Did not."}, {"label": "month three", "note": "too late to reply without explaining"}, {"label": "month four", "note": "stopped opening it entirely"}]}
    first="Most of them did not notice."
    second="The shame was doing all the work."
    endLine="It was never too late. It only felt sealed."
    endSignature="Sometimes people did notice and it did hurt. Both happen."
    send="Send this to the chat, with no explanation."
  />
);
