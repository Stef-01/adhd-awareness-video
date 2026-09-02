import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA49 — awareness went up, capacity did not.
 *
 * Draws SC23, AD09 and SV04. DO NOT SAY awareness work is worthless — it
 * found many of the people now waiting, which is the actual argument.
 */

export const SA49AwarenessWentUp: React.FC = () => (
  <OneLiner
    name="SA49 awareness went up"
    sentence={["Awareness went", "up. Capacity", "did not."]}
    source="More people asking. The same number who can assess · adhdme.au"
    send="Send this to whoever plans October."
  />
);
