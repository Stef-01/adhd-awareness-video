import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X08 — they told him it was iron.
 *
 * An in-tray from above with a modest stack in it. Not overflowing — that is
 * the point, it is a manageable amount of work. A hand reaches for the top
 * item, touches it, withdraws. Five times. The light goes from morning to
 * evening across the whole shot and the stack never changes height.
 *
 * Five reaches, one unmoved pile, one full day. Nothing is dropped, nothing
 * spills, nobody gives up dramatically. That restraint is what makes it his
 * description rather than a cartoon of procrastination.
 */

const TRAY = { x: 220, y: 1240, w: 640, h: 380 };
/** Reel frames each reach begins. Five, evenly spread across the day. */
const REACHES = [56, 104, 152, 200, 248];

const InTray: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  // Morning to evening, once, across the whole shot.
  const dusk = smooth((frame - 30) / 260);

  // The hand: out, touch, back. It never picks anything up.
  const reach = REACHES.reduce((acc, at) => {
    const p = (frame - at) / 34;
    if (p < 0 || p > 1) return acc;
    return Math.max(acc, Math.sin(p * Math.PI));
  }, 0);

  return (
    <AbsoluteFill name="The in-tray" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The light shifting, across the whole frame. Washing only the lower
            half left a hard horizontal seam that read as two backgrounds
            rather than as a room getting later. */}
        <rect x={0} y={0} width={1080} height={1920} fill={T.deep} opacity={dusk * 0.3} />

        <g opacity={up}>
          {/* The stack, sitting on the floor of the tray rather than floating
              near its rim. Modest, and exactly this tall at the end. */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={TRAY.x + 40 + (i % 2) * 5}
              y={TRAY.y + TRAY.h - 104 + i * 13}
              width={TRAY.w - 80}
              height={16}
              rx={4}
              fill={T.paper}
              stroke={T.line}
              strokeWidth={2}
            />
          ))}
          {/* The tray itself, drawn over the front edge of the stack. */}
          <path
            d={`M ${TRAY.x} ${TRAY.y} L ${TRAY.x} ${TRAY.y + TRAY.h}
                L ${TRAY.x + TRAY.w} ${TRAY.y + TRAY.h} L ${TRAY.x + TRAY.w} ${TRAY.y}
                L ${TRAY.x + TRAY.w - 26} ${TRAY.y} L ${TRAY.x + TRAY.w - 26} ${TRAY.y + TRAY.h - 26}
                L ${TRAY.x + 26} ${TRAY.y + TRAY.h - 26} L ${TRAY.x + 26} ${TRAY.y} Z`}
            fill={T.ink}
          />
        </g>

        {/* The hand. Reaches, touches, withdraws — five times, empty each time. */}
        {/* Fingers over a palm. Three bars on their own read as three bars. */}
        <g opacity={up} transform={`translate(0 ${(1 - reach) * 380})`}>
          <rect x={452} y={1520} width={54} height={190} rx={27} fill={T.ink} />
          <rect x={508} y={1490} width={62} height={220} rx={31} fill={T.ink} />
          <rect x={572} y={1524} width={54} height={186} rx={27} fill={T.ink} />
          <rect x={438} y={1652} width={210} height={230} rx={62} fill={T.ink} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X08TheInTray: React.FC = () => (
  <PersonReel
    code="X08"
    ground={T.tint}
    artefact={<InTray />}
    hook="&ldquo;I&rsquo;d look at it, know that I need to do it, know that nothing in there was particularly overwhelming.&rdquo;"
    hookColor={T.ink}
    cost="&ldquo;And then you&rsquo;d get to the end of the day, and you&rsquo;d be lucky to have touched one item.&rdquo;"
    costColor={T.deep}
    name="Simon Behrakis"
    credential="Member of the Tasmanian House of Assembly."
    moment="He went to a GP. The GP was openly cynical and suggested iron. From there to a psychiatrist took"
    age="10 months"
    quote="Sluggish outwardly, but inside my brain it was going at a million miles an hour, like a car spinning its wheels."
    source="Simon Behrakis MP — ABC News, 23 December 2024"
    closing="He used his seat in parliament to force an inquiry into ADHD."
    signature="It reported in August 2026, with 31 recommendations."
  />
);
