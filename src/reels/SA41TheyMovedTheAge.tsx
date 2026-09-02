import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA41 — the manual moved the age.
 *
 * [sourced] via SC02 and RS02. DO NOT SAY the criterion change explains the
 * rise — Cortese's word is "among".
 */

export const SA41TheyMovedTheAge: React.FC = () => (
  <OneLiner
    name="SA41 they moved the age"
    sentence={["They moved the", "age from 7 to 12."]}
    source="Vande Voort et al. 2014, via Cortese 2026 · adhdme.au"
    send="Send this to whoever said you'd know."
  />
);
