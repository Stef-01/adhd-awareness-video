import { Pasteable } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block one — the pasteable. Pre-populated text on screen, held
 * still, with an instruction to copy it. The cheapest intervention in the
 * 2026 literature and one this library had never used.
 *
 * IF THE VIEWER STILL HAS TO WRITE SOMETHING, IT IS NOT A PASTEABLE.
 *
 * SA09 — the reply to "have you tried a planner".
 *
 * The lightest reel on the slate and the most sendable, because nothing in
 * it is heavy. Amusement is a high-arousal register and this library almost
 * never uses it.
 *
 * DO NOT BE UNKIND ABOUT THE PERSON ASKING. They are trying to help and the
 * joke is on the advice, not on them.
 */

export const SA09TheReplyToPlanner: React.FC = () => (
  <Pasteable
    name="SA09 the reply to have you tried a planner"
    length="s12"
    headline={["Yes. Nine of them."]}
    lines={["“The planner was never", "the problem. Remembering", "to open it was.”"]}
    source="H02 is the reel with the nine planners in it · adhdme.au"
    send="Send this to whoever bought you one."
  />
);
