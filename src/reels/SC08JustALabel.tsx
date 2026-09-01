import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC08 — "it's just a label." Send cut, Block C response set.
 *
 * The reply is not a defence of labels in the abstract. It is a list of things
 * that only become available once the label exists, which is what separates a
 * diagnosis from a description.
 *
 * DO NOT SAY that a diagnosis fixes anything, and do not promise any of these
 * are easy to get — half this library is about how hard they are. The claim is
 * narrower: none of them are reachable without it.
 */

const OPENS = [
  "a treatment that is actually studied",
  "adjustments your employer must consider",
  "a plan, instead of a personality trait",
];

export const SC08JustALabel: React.FC = () => (
  <SendCut
    name="SC08 Just a label"
    claim={["“It’s just", "a label.”"]}
    mark="strike"
    markWidths={[330, 340]}
    counter="Labels don’t open doors."
    turn={["Diagnoses do. That is", "the entire difference."]}
    send="Send this to whoever calls it a label."
    source="adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={28} letterSpacing={3} fill={T.grey}>
          WHAT IT UNLOCKS
        </text>
        {OPENS.map((o, i) => (
          <g key={o}>
            <rect x={140} y={1010 + i * 92} width={30} height={6} rx={3} fill={T.band} />
            <text x={192} y={1024 + i * 92} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.paper}>
              {o}
            </text>
          </g>
        ))}
      </SendCard>
    }
  />
);
