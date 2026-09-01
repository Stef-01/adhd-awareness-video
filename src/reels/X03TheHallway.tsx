import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X03 — the desk in the hallway.
 *
 * An empty school corridor seen from down the hall, one small desk against the
 * wall. Drawings accumulate on it and keep accumulating, spilling out of the
 * punishment and down the corridor toward camera until the paper fills the
 * frame. The desk never moves and the corridor never changes.
 *
 * SOURCED 31 August 2026, and the flag is cleared. The corridor detail is now
 * on Pilkey's own first-person account rather than a publisher blurb —
 * TeachingBooks.net, In-depth Written Interview with Dav Pilkey, 28 February
 * 2014. His words, for the caption:
 *
 *   · "I was a bit of a misfit as a kid. I had ADHD, dyslexia, and behavior
 *     issues that usually resulted in my spending a great deal of time out in
 *     the hallway."
 *   · On doodling: "Especially when I was alone in the hallway at school.
 *     That's where I taught myself to draw and make comic books."
 *   · "Back then, I was usually sitting in the hallway because I'd been
 *     disrupting the class, trying to entertain everyone and make my friends
 *     laugh, just like George and Harold." And: "George and Harold are more
 *     confident versions of me when I was a kid."
 *   · "When I was in 2nd grade, a teacher said 'underpants' in class one day...
 *     I began drawing Captain Underpants shortly thereafter."
 *
 * WHAT THE CHECK TOOK OUT. This reel used to say both series were invented at
 * that desk in Grade 2, and carried a signature claiming he invented two
 * best-selling series there. He does not say that. Captain Underpants in Grade
 * 2 is his own account; Dog Man at that desk in that year is the publisher's
 * blurb — the exact paraphrase the slate told us not to lean on. The copy now
 * says only what he says: the hallway is where he taught himself to draw and
 * make comic books, and George and Harold are the kid who sat in it.
 */

const VANISH = { x: 540, y: 1210 };
const NEAR_Y = 1820;
const SHEETS = 64;

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 27.9 + salt * 13.4) * 7723.61;
  return h - Math.floor(h);
};

const Corridor: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 10) / 26);
  // Paper arrives for the whole shot and never stops.
  const arrived = smooth((frame - 34) / 250) * SHEETS;

  return (
    <AbsoluteFill name="The corridor" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          {/* Walls converging on the far end, and the floor between them. */}
          <path d={`M 0 1080 L ${VANISH.x - 130} ${VANISH.y} L ${VANISH.x - 130} ${VANISH.y + 210} L 0 1920 Z`} fill={T.sPaper} />
          <path d={`M 1080 1080 L ${VANISH.x + 130} ${VANISH.y} L ${VANISH.x + 130} ${VANISH.y + 210} L 1080 1920 Z`} fill={T.sPaper} />
          <path d={`M 0 1920 L ${VANISH.x - 130} ${VANISH.y + 210} L ${VANISH.x + 130} ${VANISH.y + 210} L 1080 1920 Z`} fill={T.line} />
          <rect x={VANISH.x - 130} y={VANISH.y} width={260} height={210} fill={T.axis} />

          {/* The desk. Small, against the wall, and it never moves. */}
          <rect x={VANISH.x - 116} y={VANISH.y + 128} width={86} height={12} rx={4} fill={T.slate} />
          <rect x={VANISH.x - 110} y={VANISH.y + 140} width={7} height={44} fill={T.slate} />
          <rect x={VANISH.x - 42} y={VANISH.y + 140} width={7} height={44} fill={T.slate} />
        </g>

        {/* Drawings, spilling out of a punishment toward the camera. */}
        {Array.from({ length: SHEETS }, (_, i) => {
          if (i > arrived) return null;
          const p = (i / SHEETS) ** 1.35;
          const on = Math.min(1, arrived - i);
          const scale = 0.1 + p * 1.9;
          const x = VANISH.x - 80 + (rand(i, 1) - 0.5) * 1180 * p;
          const y = VANISH.y + 150 + (NEAR_Y - VANISH.y - 150) * p;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={92 * scale}
              height={120 * scale}
              rx={4 * scale}
              fill={T.paper}
              stroke={T.line}
              strokeWidth={2}
              opacity={on}
              transform={`rotate(${(rand(i, 2) - 0.5) * 60} ${x + 46 * scale} ${y + 60 * scale})`}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const X03TheHallway: React.FC = () => (
  <PersonReel
    code="X03"
    ground={T.stone}
    artefact={<Corridor />}
    hook="A second-grader's desk is carried out of the classroom and put in the corridor."
    hookColor={T.ink}
    cost="He was sent to sit at it, again and again, for disrupting the class. He filled the time drawing."
    costColor={T.bronze}
    name="Dav Pilkey"
    credential="Captain Underpants. Dog Man."
    moment="It is where he taught himself to draw and make comic books. Captain Underpants started in"
    age="Grade 2"
    quote="My ADHD helped me to write stories that were not boring, and my dyslexia helped me too. It helped me choose my words very, very carefully."
    source="Dav Pilkey — Understood.org, 2019"
    closing="They put his desk in the hallway."
    signature="George and Harold, the two boys who narrate the books, are the kid who sat in that hallway."
  />
);
