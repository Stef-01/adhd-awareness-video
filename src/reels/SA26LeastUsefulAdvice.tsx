import { Ranked } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block three — the ranked list. Ranking is arguable and argument
 * is reach. THE LEAST-SURE LINE IS REQUIRED: naming the item we are least
 * confident about is what makes the ranking honest and what makes people
 * reply.
 *
 * SA26 — the least useful advice, ranked.
 *
 * AMUSEMENT IS A HIGH-AROUSAL REGISTER AND WE ALMOST NEVER USE IT. The
 * research is clear that it travels as well as anger. This is the funniest
 * reel on either slate and it is still true.
 *
 * DO NOT BE UNKIND ABOUT THE PEOPLE GIVING THE ADVICE. Every one of them
 * was trying to help. The joke is on the advice.
 */

export const SA26LeastUsefulAdvice: React.FC = () => (
  <Ranked
    name="SA26 least useful advice ranked"
    length="s12"
    headline={["Ranked, by people", "who have heard", "all of it."]}
    items={["\"Have you tried a planner?\"", "\"Everyone is a bit like that.\"", "\"Just start earlier.\"", "\"Have you tried meditating?\"", "\"You do not seem ADHD.\""]}
    leastSure="Number four is genuinely useful for some. Just not first."
    source="All five were said by somebody trying to help · adhdme.au"
    send="Send this to whoever said one."
  />
);
