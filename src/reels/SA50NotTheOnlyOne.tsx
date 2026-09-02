import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA50 — you are not the only one holding it.
 *
 * ⚑ REACH-RISK, AND IT IS THE ONLY REEL HERE WITH NO ARGUMENT IN IT. A bare
 * reassurance with no mechanism is exactly what CX49 criticises, and this
 * earns its place only as the last reel of a set that spent forty-nine
 * reels showing the mechanism.
 *
 * If it is ever posted first, or alone, it is the thing it was written
 * against.
 */

export const SA50NotTheOnlyOne: React.FC = () => (
  <OneLiner
    name="SA50 not the only one"
    sentence={["You are not the", "only one holding", "it."]}
    source="The last reel of fifty. The other forty-nine show why · adhdme.au"
    send="Send this to one person."
  />
);
