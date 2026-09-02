import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA46 — endorsed is not funded.
 *
 * [needs sourcing] on the guideline's current status. Draws AD12, Z07 and
 * CX27. Three separate events: written, endorsed, funded. Australia has
 * two.
 */

export const SA46EndorsedIsNotFunded: React.FC = () => (
  <OneLiner
    name="SA46 endorsed is not funded"
    sentence={["Endorsed is", "not funded."]}
    source="A guideline exists. Nobody paid for it to happen · adhdme.au"
    send="Send this to whoever cites the guideline."
  />
);
