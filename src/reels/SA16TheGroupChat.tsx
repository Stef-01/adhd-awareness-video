import { Nominate } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block two — the nomination. Naming a NUMBER of people rather
 * than a category converts a viewer into a recruiter. THE REASON IS NOT
 * OPTIONAL: a number without one is a chain letter.
 *
 * SA16 — somebody in your group chat has not said it.
 *
 * ✎ RESTRAINT IS THE WHOLE DESIGN. This does not say "tag them". It makes
 * the observation and then explicitly notes they may not want it raised,
 * which is the opposite of what the mechanic normally does and the only
 * version that is not intrusive.
 *
 * Draws CM11 and CX50.
 */

export const SA16TheGroupChat: React.FC = () => (
  <Nominate
    name="SA16 somebody in your group chat"
    length="s12"
    headline={["Somebody in your", "group chat has", "not said it."]}
    reason={["Do not tag them.", "They may not want it raised."]}
    source="Post it. Let them find it themselves · adhdme.au"
    send="Post it. Do not tag anybody."
  />
);
