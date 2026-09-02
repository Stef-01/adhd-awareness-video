import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA40 — trying is not the part that is impaired.
 *
 * Draws SC07 and B01. The most common thing said to people with ADHD and
 * the hardest to answer without sounding defensive.
 */

export const SA40TryingIsNotImpaired: React.FC = () => (
  <OneLiner
    name="SA40 trying is not impaired"
    sentence={["Trying is not the", "part that is", "impaired."]}
    source="Executive function, plainly stated · adhdme.au"
    send="Send this to whoever says that."
  />
);
