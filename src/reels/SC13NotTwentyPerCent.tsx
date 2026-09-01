import { grotesk, slab } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC13 — "twenty per cent of adults have ADHD." Send cut, Block D.
 *
 * Inflated prevalence is quoted by people who mean well and it costs us: it is
 * the single most effective argument handed to anyone who wants to call the
 * whole thing a fashion. The correction is on our side, not against us, and the
 * turn says so out loud.
 *
 * THE BARS ARE TO SCALE. Drawing them otherwise, in a reel about a number being
 * exaggerated, would be the joke writing itself.
 *
 * DO NOT SAY that people quoting the high number are lying. They are repeating
 * something. And do not imply the low number means the problem is small — three
 * per cent of Australian adults is a city.
 */

export const SC13NotTwentyPerCent: React.FC = () => (
  <SendCut
    name="SC13 Not twenty per cent"
    claim={["“Twenty per cent", "of adults.”"]}
    mark="strike"
    markWidths={[650, 420]}
    counter="About three."
    turn={["Inflating it is the best", "argument against us."]}
    send="Send this under the stat."
    source="Roughly 3% of adults, 5% of children · adhdme.au"
    artefact={
      <SendCard y={880} height={400}>
        <text x={140} y={962} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          TO SCALE
        </text>
        <rect x={140} y={1000} width={760} height={54} rx={8} fill={T.deep} />
        <text x={160} y={1038} fontFamily={slab} fontWeight={700} fontSize={34} fill={T.paper}>
          20%
        </text>
        <rect x={140} y={1096} width={114} height={54} rx={8} fill={T.band} />
        <text x={276} y={1134} fontFamily={slab} fontWeight={700} fontSize={34} fill={T.paper}>
          3%
        </text>
        <text x={140} y={1224} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.axis}>
          Three per cent of Australian adults is still a city.
        </text>
      </SendCard>
    }
  />
);
