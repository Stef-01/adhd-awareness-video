import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC15 — "free ADHD quiz." Send cut, Block G, the credibility set.
 *
 * UNDERLINE. The quiz genuinely is free. What it is not is independent, and the
 * reel is about where the funnel ends rather than about whether anyone lied.
 *
 * THIS ONE POINTS AT OUR OWN CATEGORY. ADHDme is a directory and could be
 * accused of the same shape, which is why the last card row is the test a
 * reader can run on us: whether the result sends you to one place or to a list.
 *
 * DO NOT NAME A CLINIC. The pattern is the subject; a named target turns a
 * public-good reel into a competitor attack and invites a reply we cannot fund.
 */

const STEPS = ["ten questions", "a score", "“you may have ADHD”", "book here →"];

export const SC15TheFreeQuiz: React.FC = () => (
  <SendCut
    name="SC15 The free quiz"
    claim={["“Free ADHD", "quiz.”"]}
    mark="underline"
    markWidths={[430, 300]}
    counter="Free is not independent."
    turn={["Ask where the last", "button goes."]}
    send="Send this to whoever shared the quiz."
    source="If the result has one destination, it is a funnel · adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        {STEPS.map((s, i) => (
          <g key={s}>
            <rect x={140} y={946 + i * 88} width={8} height={44} rx={4} fill={i === 3 ? T.ember : T.slate} />
            <text
              x={186}
              y={982 + i * 88}
              fontFamily={grotesk}
              fontWeight={i === 3 ? 700 : 500}
              fontSize={38}
              fill={i === 3 ? T.band : T.paper}
            >
              {s}
            </text>
          </g>
        ))}
      </SendCard>
    }
  />
);
