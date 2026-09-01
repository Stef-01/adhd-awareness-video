import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { T } from "../../theme";
import { useReelFrame } from "./tempo";

/**
 * The send-cut chassis. Series SC.
 *
 * SC01 through SC06 were written out longhand, one file each, and by the sixth
 * the structure had stopped changing. This is that structure, so the rest of
 * the tier is content rather than choreography — and so the rules in
 * docs/adhdme-performance-spec.md are enforced by the component instead of
 * being remembered nine more times.
 *
 * What it guarantees:
 *   S1  the claim is at full opacity at frame 0. It cannot fade in; there is no
 *       prop for that.
 *   S2  the mark starts at frame 18. A cut with mark="none" must animate
 *       something itself before frame 20 — pass an artefact that does.
 *   S5  the whole payload is inside the first five seconds.
 *   S6  everything except the claim fades over the last 55 reel frames, so the
 *       final frame is the first frame and the loop is seamless.
 *   S7  the send line is required. There is no default and no way to omit it.
 *   S8  360 frames, twelve seconds.
 *
 * NO END CARD, DELIBERATELY. The standard 190-frame card would be more than
 * half of one of these. The source line carries the brand instead.
 *
 * ON `mark`. "strike" means the claim is false. "underline" means the claim is
 * true but is the wrong number or the wrong frame — SC04's 4.1 million
 * prescriptions is a real figure. "none" is for claims that are simply correct
 * and are answered by something arriving next to them rather than by being
 * contradicted, as in SC05. Choosing strike for a true statement is the easiest
 * way to make one of these reels dishonest, so the prop is required.
 *
 * ALL TIMING BELOW IS IN REEL FRAMES. useReelFrame multiplies by 1/0.7, so this
 * 360-frame composition runs 0..514 here. Confusing the two is the single
 * easiest mistake in this codebase.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const SEND_CUT_FRAMES = 360;

export const MARK_AT = 18;
export const COUNTER_AT = 46;
export const ARTEFACT_AT = 130;
export const TURN_AT = 250;
export const SEND_AT = 330;
const FADE_FROM = 455;
const FADE_OVER = 55;

/** Baselines. Fixed, so the tier is recognisable at a glance in the feed. */
const CLAIM_Y = [500, 594];
const COUNTER_Y = 790;
const TURN_Y = [1420, 1490];
const SEND_Y = 1610;
const SOURCE_Y = 1700;
/** Where a cut with no turn puts its send line instead. */
const SEND_Y_NO_TURN = 1470;
const SOURCE_Y_NO_TURN = 1560;

export const SendCut: React.FC<{
  name: string;
  /** One or two lines, legible at frame 0. Never animated in. */
  claim: string[];
  /** See the note above. Required — the wrong choice makes the reel dishonest. */
  mark: "strike" | "underline" | "none";
  /** Rule width per claim line. Ignored when mark is "none". */
  markWidths?: number[];
  /** The correction. */
  counter: string;
  counterColor?: string;
  /** One or two lines. Usually the concession or the qualification. */
  turn?: string[];
  /** Who to send it to. S7. */
  send: string;
  source: string;
  claimSize?: number;
  /** Drawn between the counter and the turn, in the fading group. */
  artefact?: React.ReactNode;
}> = ({
  name,
  claim,
  mark,
  markWidths = [],
  counter,
  counterColor = T.ink,
  turn,
  send,
  source,
  claimSize = 86,
  artefact,
}) => {
  const frame = useReelFrame();
  const marked = interpolate(frame, [MARK_AT, MARK_AT + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  // One value closes the whole reel back to its own first frame.
  const out = 1 - smooth((frame - FADE_FROM) / FADE_OVER);
  const sendY = turn ? SEND_Y : SEND_Y_NO_TURN;
  const sourceY = turn ? SOURCE_Y : SOURCE_Y_NO_TURN;

  return (
    <AbsoluteFill name={name} style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {claim.map((line, i) => (
          <text
            key={line}
            x={90}
            y={CLAIM_Y[i]}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={claimSize}
            letterSpacing={-3}
            fill={T.slate}
          >
            {line}
          </text>
        ))}

        {mark === "none"
          ? null
          : claim.map((line, i) => (
              <rect
                key={`${line}-mark`}
                x={84}
                y={mark === "strike" ? CLAIM_Y[i] - 28 : CLAIM_Y[i] + 28}
                width={(markWidths[i] ?? 500) * marked}
                height={mark === "strike" ? 9 : 8}
                rx={4}
                fill={T.ember}
              />
            ))}

        <g opacity={out}>
          <text
            x={90}
            y={COUNTER_Y}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={counterColor}
            opacity={smooth((frame - COUNTER_AT) / 16)}
          >
            {counter}
          </text>

          {artefact}

          {turn?.map((line, i) => (
            <text
              key={line}
              x={90}
              y={TURN_Y[i]}
              fontFamily={grotesk}
              fontWeight={800}
              fontSize={58}
              letterSpacing={-2}
              fill={T.ink}
              opacity={smooth((frame - TURN_AT - i * 20) / 20)}
            >
              {line}
            </text>
          ))}

          <text
            x={90}
            y={sendY}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={46}
            fill={T.bronze}
            opacity={smooth((frame - SEND_AT) / 20)}
          >
            {send}
          </text>

          <text
            x={90}
            y={sourceY}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={27}
            fill={T.muted}
            opacity={smooth((frame - SEND_AT - 20) / 20)}
          >
            {source}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** The dark card these cuts hang their evidence on. */
export const SendCard: React.FC<{
  y: number;
  height: number;
  children: React.ReactNode;
  at?: number;
}> = ({ y, height, children, at = ARTEFACT_AT }) => {
  const frame = useReelFrame();
  return (
    <g opacity={smooth((frame - at) / 22)}>
      <rect x={90} y={y} width={900} height={height} rx={16} fill={T.ink} />
      {children}
    </g>
  );
};
