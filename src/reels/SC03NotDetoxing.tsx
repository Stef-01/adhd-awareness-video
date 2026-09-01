import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { useReelFrame } from "./shared/tempo";

/**
 * SC03 — "dopamine detox." Send cut, Block C response set.
 *
 * The response-cut version of TR05, for pasting under the reel that used the
 * phrase. TR05 takes twenty-two seconds to separate the practice from the name;
 * this does it in twelve, and keeps the concession, because a response cut that
 * only says "you're wrong" gets replied to rather than forwarded.
 *
 * NO STATISTIC ON SCREEN, DELIBERATELY. Every other cut in this tier carries a
 * number and a citation. This one carries a mechanism, and the mechanism is not
 * contested by anybody: dopamine is a signalling molecule the body makes
 * continuously, there is no accumulation, and nothing is being flushed. Adding
 * a fake-looking figure to match the house style would weaken it.
 *
 * THE CONCESSION IS LOAD-BEARING. "Keep the practice" is on screen before the
 * send line, and it is the reason this is forwardable to someone who has been
 * doing it. Cutting it turns the reel into a correction, and nobody sends a
 * correction of themselves.
 *
 * DO NOT SAY the practice works for ADHD. We have no evidence that it does, and
 * TR05 is careful about exactly this. The claim is narrower and stays narrow:
 * the name describes something that is not happening.
 *
 * REVIEW BY: never. The chemistry is not going to change.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const SEND_CUT_FRAMES = 360;

const STRIKE_AT = 20;
const L1_AT = 56;
const L2_AT = 110;
const KEEP_AT = 210;
const SEND_AT = 320;
/** Reel frames, not composition frames. See the note in SC01. */
const FADE_FROM = 455;
const FADE_OVER = 55;

export const SC03NotDetoxing: React.FC = () => {
  const frame = useReelFrame();
  /** Only the first word is struck. The second one survives the edit. */
  const strike = interpolate(frame, [STRIKE_AT, STRIKE_AT + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const out = 1 - smooth((frame - FADE_FROM) / FADE_OVER);

  return (
    <AbsoluteFill name="SC03 Not detoxing" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text x={90} y={520} fontFamily={grotesk} fontWeight={800} fontSize={92} letterSpacing={-3} fill={T.slate}>
          &ldquo;Dopamine
        </text>
        <text x={90} y={624} fontFamily={grotesk} fontWeight={800} fontSize={92} letterSpacing={-3} fill={T.slate}>
          detox.&rdquo;
        </text>
        {/* The strike lands on "detox" only. */}
        <rect x={84} y={594} width={330 * strike} height={10} rx={5} fill={T.ember} />

        <g opacity={out}>
          <text
            x={90}
            y={840}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ink}
            opacity={smooth((frame - L1_AT) / 16)}
          >
            Nothing accumulates.
          </text>
          <text
            x={90}
            y={932}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ink}
            opacity={smooth((frame - L2_AT) / 16)}
          >
            Nothing is flushed.
          </text>
          <text
            x={90}
            y={1024}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={40}
            fill={T.muted}
            opacity={smooth((frame - L2_AT - 26) / 18)}
          >
            Your body makes it continuously.
          </text>

          {/* The concession, and the reason this is sendable. */}
          <g opacity={smooth((frame - KEEP_AT) / 22)}>
            <rect x={90} y={1180} width={900} height={240} rx={16} fill={T.ink} />
            <text x={140} y={1272} fontFamily={grotesk} fontWeight={800} fontSize={58} letterSpacing={-2} fill={T.band}>
              Keep the practice.
            </text>
            <text x={140} y={1348} fontFamily={grotesk} fontWeight={500} fontSize={36} fill={T.axis}>
              Less very-loud stimulation is a fair thing to try.
            </text>
          </g>

          <text
            x={90}
            y={1560}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={46}
            fill={T.bronze}
            opacity={smooth((frame - SEND_AT) / 20)}
          >
            Send this to whoever posted it.
          </text>

          <text
            x={90}
            y={1650}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={27}
            fill={T.muted}
            opacity={smooth((frame - SEND_AT - 20) / 20)}
          >
            Drop the word, not the habit · adhdme.au
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
