import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC27 — "I'll just take my script with me." Send cut, Block F.
 *
 * TR11 is the long version and its finding is the reason this cut says so
 * little: the state-by-state map could not be drawn from secondary sources
 * because five of them gave five different maps. So this reel makes exactly one
 * claim — the rules differ and they move — and then tells the viewer who to
 * ask. Putting a map on screen would be inventing one.
 *
 * DO NOT list what any particular state requires, and do not say a script will
 * or will not work anywhere. Both are things we cannot stand behind and both
 * are what the viewer will want. The reel's usefulness is the warning and the
 * phone call, not an answer.
 */

const ASK = ["the prescriber, before you go", "a pharmacy at the other end"];

export const SC27TheScriptInterstate: React.FC = () => (
  <SendCut
    name="SC27 The script interstate"
    claim={["“I’ll take my", "script with me.”"]}
    mark="underline"
    markWidths={[480, 560]}
    counter="The rules change at the border."
    turn={["And they move.", "Ask before you fly."]}
    send="Send this to whoever is moving."
    source="We will not draw the map. Nobody can keep it current · adhdme.au"
    artefact={
      <SendCard y={880} height={400}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          TWO CALLS WORTH MAKING
        </text>
        {ASK.map((a, i) => (
          <g key={a}>
            <rect x={140} y={1010 + i * 84} width={8} height={42} rx={4} fill={T.ember} />
            <text x={186} y={1046 + i * 84} fontFamily={grotesk} fontWeight={500} fontSize={36} fill={T.paper}>
              {a}
            </text>
          </g>
        ))}
        <text x={140} y={1234} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.axis}>
          Both know more than any list online.
        </text>
      </SendCard>
    }
  />
);
