import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X16 — he tried it and stopped.
 *
 * A coaching whiteboard covered in dense tactical diagrams and arrows, wiped
 * clean in one horizontal sweep. Then, in the empty space, a single figure and
 * one arrow — the same instruction, stripped to what he could actually use.
 *
 * Density to clarity, one wipe, one redraw. The accommodation is the point of
 * the reel: a hard-man AFL midfielder describing what he needed, without
 * embarrassment, and describing stopping his medication in the same breath.
 * Neither is framed as the lesson.
 *
 * DATED 31 August 2026. AFL.com.au, "LISTEN: Star Lion on ADHD diagnosis and
 * shock Carlton axing", by Michael Whiting, 17 April 2019 — Robinson on the
 * In The Game with Damian Barrett podcast. Both quotes the reel leans on are
 * verbatim there:
 *
 *   · "I'm more a show me on the field what I'm doing instead of in the books."
 *   · On stopping the medication: "I started taking the tablets for a bit and
 *     then I just didn't feel right and I stopped that. It didn't mellow me
 *     out, it just made me drowsy and a little bit sick. I didn't like that."
 *
 * The diagnosis came out of counselling in his first season at Brisbane, 2015,
 * after he was delisted by Carlton. Neither the accommodation nor the stopping
 * is framed as the lesson, which is the whole reason both are in.
 */

const BOARD = { x: 110, y: 1120, w: 860, h: 560 };
const WIPE_AT = 150;

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 21.7 + salt * 43.1) * 5117.9;
  return h - Math.floor(h);
};

const Whiteboard: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  // One sweep, left to right.
  const wiped = smooth((frame - WIPE_AT) / 34);
  const redraw = smooth((frame - WIPE_AT - 50) / 40);

  return (
    <AbsoluteFill name="The whiteboard" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={10} fill={T.paper} stroke={T.slate} strokeWidth={6} />
        </g>

        {/* Everything a coach draws, all at once. */}
        <clipPath id="x16-wipe">
          <rect
            x={BOARD.x + wiped * BOARD.w}
            y={BOARD.y}
            width={BOARD.w * (1 - wiped)}
            height={BOARD.h}
          />
        </clipPath>
        <g clipPath="url(#x16-wipe)" opacity={up}>
          {Array.from({ length: 34 }, (_, i) => {
            const x = BOARD.x + 40 + rand(i, 1) * (BOARD.w - 120);
            const y = BOARD.y + 50 + rand(i, 2) * (BOARD.h - 110);
            const dx = -80 + rand(i, 3) * 160;
            const dy = -60 + rand(i, 4) * 120;
            return rand(i, 5) < 0.42 ? (
              <circle key={i} cx={x} cy={y} r={13} fill="none" stroke={T.ember} strokeWidth={5} />
            ) : (
              <path
                key={i}
                d={`M ${x} ${y} l ${dx} ${dy}`}
                stroke={rand(i, 6) < 0.5 ? T.slate : T.ember}
                strokeWidth={5}
                strokeLinecap="round"
                fill="none"
              />
            );
          })}
        </g>

        {/* One figure. One arrow. The same instruction. */}
        <g opacity={redraw}>
          <circle cx={400} cy={1360} r={30} fill="none" stroke={T.ink} strokeWidth={8} />
          <path
            d="M 452 1400 L 660 1470"
            stroke={T.ink}
            strokeWidth={8}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={230}
            strokeDashoffset={(1 - redraw) * 230}
          />
          <path
            d="M 630 1440 L 664 1472 L 622 1482"
            stroke={T.ink}
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity={smooth((frame - WIPE_AT - 78) / 16)}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X16TheWhiteboard: React.FC = () => (
  <PersonReel
    code="X16"
    ground={T.stone}
    artefact={<Whiteboard />}
    hook="The same season he was axed by his club, he got a diagnosis."
    hookColor={T.ink}
    cost="A career rupture and a diagnosis in the same year."
    costColor={T.bronze}
    name="Mitch Robinson"
    credential="AFL. Carlton, then Brisbane."
    moment="He tried the medication, did not like it, and said so publicly."
    quote="I'm more a show me on the field what I'm doing instead of in the books."
    source="Mitch Robinson — AFL.com.au, 17 April 2019"
    closing="&ldquo;It didn't mellow me out, it just made me drowsy.&rdquo; So he stopped."
    signature="What worked instead was how he was coached."
  />
);
