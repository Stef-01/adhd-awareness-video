import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC11 — "just use your hyperfocus." Send cut, Block C response set.
 *
 * The superpower argument in its most practical form: someone has watched a
 * person with ADHD spend nine hours on something and concluded the attention is
 * available on request. The answer is that it is not aimable.
 *
 * THE CARD IS TWO COLUMNS, and the joke is that the left one is full. Nothing
 * on it is a claim about anyone in particular; it is the shape of the problem.
 *
 * NO CORRELATIONS ON SCREEN. S10 carries four of them and they are not sourced
 * there. A twelve-second cut pasted into an argument is the last format that
 * should be repeating an unsourced number, so this reel makes a structural
 * point instead and needs no figure at all.
 *
 * DO NOT SAY that hyperfocus is unique to ADHD. It is reported in autism, in
 * schizophrenia, and in people with neither.
 */

const LANDED = ["a 4am rabbit hole", "someone else’s spreadsheet", "the wrong project entirely"];

export const SC11YouCannotAimIt: React.FC = () => (
  <SendCut
    name="SC11 You cannot aim it"
    claim={["“Just use your", "hyperfocus.”"]}
    mark="strike"
    markWidths={[600, 470]}
    counter="You cannot aim it."
    turn={["It picks. You are", "not consulted."]}
    send="Send this to whoever suggested it."
    source="Attention is not the problem. Steering is · adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHERE IT WENT
        </text>
        {LANDED.map((l, i) => (
          <text key={l} x={140} y={1030 + i * 66} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.paper}>
            {l}
          </text>
        ))}
        <rect x={140} y={1226} width={800} height={2} fill={T.slate} />
        <text x={140} y={1284} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={T.band}>
          Where it was needed: the tax return.
        </text>
      </SendCard>
    }
  />
);
