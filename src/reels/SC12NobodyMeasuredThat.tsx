import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC12 — "the cold plunge fixed my ADHD." Send cut, Block C response set.
 *
 * The generic answer to every wellness protocol that arrives claiming to have
 * treated the condition. It is deliberately not about cold water specifically,
 * because the same reel would otherwise have to be made eleven more times.
 *
 * THE MARK IS A STRIKE ON THE SECOND LINE ONLY. Someone feeling better after a
 * cold plunge is not a false statement and the reel does not call them a liar;
 * what is false is "fixed my ADHD". Splitting the claim across two lines is how
 * that distinction gets drawn without a sentence of hedging.
 *
 * DO NOT SAY the protocol is worthless or that the person is stupid. TR05 sets
 * the tone for this whole pattern: keep the practice, drop the claim.
 */

export const SC12NobodyMeasuredThat: React.FC = () => (
  <SendCut
    name="SC12 Nobody measured that"
    claim={["“The cold plunge", "fixed my ADHD.”"]}
    mark="strike"
    markWidths={[0, 590]}
    counter="Feeling alert isn’t treatment."
    turn={["Keep the plunge.", "Drop the claim."]}
    send="Send this under the ice bath reel."
    source="No trial has measured this outcome · adhdme.au"
    artefact={
      <SendCard y={880} height={400}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHAT WAS MEASURED
        </text>
        <text x={140} y={1030} fontFamily={grotesk} fontWeight={500} fontSize={36} fill={T.paper}>
          how the water felt
        </text>
        <rect x={140} y={1076} width={800} height={2} fill={T.slate} />
        <text x={140} y={1146} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHAT WAS NOT
        </text>
        <text x={140} y={1220} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.band}>
          anything about ADHD
        </text>
      </SendCard>
    }
  />
);
