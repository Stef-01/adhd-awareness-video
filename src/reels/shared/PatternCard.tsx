import { grotesk } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { T } from "../../theme";
import { useReelFrame } from "./tempo";

/**
 * The pattern-card device. Series LE, and available to anything else.
 *
 * Taken from the post in ~/Downloads/ADHD reels recon that sent 1,126 times
 * against 1,250 likes — the highest send-to-like ratio in the whole teardown by
 * a factor of nearly three. Its engine is two panels on one screen:
 *
 *   ✗ WHAT THIS LOOKS LIKE   the behaviour, in the reader's own week
 *   ✓ WHAT HELPS             something they can do tonight
 *
 * The red panel earns the send and the green panel earns the save, and the
 * reason it works is that one scroll gets both. Split them across two scenes
 * and the mechanism is gone.
 *
 * WHY THE PANELS ARE STROKED. sageWash and emberWash sit at about 1.1 contrast
 * against the stone ground — they separate by hue, not luminance, which is what
 * the originals do against white. Without the stroke they disappear on a phone
 * at low brightness. See the note in theme.ts.
 *
 * WHY THE GREEN IS NOT GREEN. A saturated green beside ember reads as a traffic
 * light, and the ✗ panel is not a warning. It is a description of somebody's
 * Tuesday, offered without judgement. The whole device fails if the left panel
 * feels like a telling-off.
 *
 * THE ✓ PANEL IS THE ⚕ SURFACE. Everything in this component that can drift
 * into clinical advice drifts here. The original's version of this panel
 * recommends a melatonin dose behind a "discuss with your doctor" hedge; that
 * hedge does not do what it looks like it does. Environmental and behavioural
 * suggestions are fine. Anything about medicine, dose or diagnosis needs the
 * gate before the reel is built, not before it is posted.
 */

export const PATTERN_CARD_X = 90;
export const PATTERN_CARD_W = 900;

export const PatternCard: React.FC<{
  y: number;
  /** "looks" is the ✗ panel, "helps" is the ✓ panel. */
  kind: "looks" | "helps";
  lines: string[];
  at: number;
  /** Row height is fixed; pass the panel height the copy actually needs. */
  height: number;
}> = ({ y, kind, lines, at, height }) => {
  const frame = useReelFrame();
  const on = smooth((frame - at) / 22);
  const looks = kind === "looks";
  const ground = looks ? T.emberWash : T.sageWash;
  const rule = looks ? T.ember : T.sageDeep;
  const ink = looks ? T.deep : T.sageDeep;
  const label = looks ? "WHAT THIS LOOKS LIKE" : "WHAT HELPS";

  return (
    <g opacity={on}>
      <rect
        x={PATTERN_CARD_X}
        y={y}
        width={PATTERN_CARD_W}
        height={height}
        rx={14}
        fill={ground}
        stroke={rule}
        strokeWidth={3}
      />
      <text
        x={PATTERN_CARD_X + 40}
        y={y + 62}
        fontFamily={grotesk}
        fontWeight={700}
        fontSize={26}
        letterSpacing={3}
        fill={rule}
      >
        {looks ? "✗" : "✓"}  {label}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={PATTERN_CARD_X + 40}
          y={y + 128 + i * 50}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={34}
          fill={ink}
        >
          {line}
        </text>
      ))}
    </g>
  );
};
