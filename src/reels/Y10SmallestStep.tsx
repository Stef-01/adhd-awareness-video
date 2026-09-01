import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const SQUEEZE_AT = 74;
const SQUEEZE_OVER = 26;
const RELEASE_AT = SQUEEZE_AT + SQUEEZE_OVER;

/**
 * Y10 — the smallest mechanical step.
 *
 * The brief's animation: the big instruction does not fade. Its letters
 * compress horizontally until the phrase is short enough to be replaced, then
 * the small one expands out of that compressed point. One squeeze, one release.
 * Eight words changing shape.
 */
const TheSqueeze: React.FC = () => {
  const frame = useReelFrame();
  // scaleX only — the phrase crushes along one axis, it does not shrink away.
  const crush = smooth((frame - SQUEEZE_AT) / SQUEEZE_OVER);
  const release = smooth((frame - RELEASE_AT) / 24);

  const shared: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    fontFamily: grotesk,
    fontWeight: 800,
    fontSize: 112,
    lineHeight: 1.0,
    letterSpacing: -5,
    whiteSpace: "nowrap",
    transformOrigin: "left center",
  };

  return (
    <AbsoluteFill name="The squeeze" style={{ backgroundColor: T.tint }}>
      <div style={{ position: "absolute", left: 90, top: 900, height: 200 }}>
        <div
          style={{
            ...shared,
            color: T.ink,
            opacity: IN(frame, 0, 18) * (1 - release),
            transform: `scaleX(${1 - crush * 0.94})`,
          }}
        >
          DO TAX RETURN
        </div>
        <div
          style={{
            ...shared,
            color: T.ember,
            opacity: release,
            transform: `scaleX(${0.06 + release * 0.94})`,
          }}
        >
          OPEN FOLDER
        </div>
      </div>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Don&rsquo;t start the task. Start the smallest thing your body does.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 1180,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 48,
          lineHeight: 1.26,
          color: T.deep,
          opacity: IN(frame, RELEASE_AT + 30, 24),
        }}
      >
        A mechanical action cannot be negotiated with. &ldquo;Start the
        report&rdquo; can, and you will.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Three more, so the pattern is transferable rather than a single trick. */
const MorePairs: React.FC = () => {
  const frame = useReelFrame();
  const pairs: [string, string][] = [
    ["clean the kitchen", "pick up one plate"],
    ["write the email", "type the first name"],
    ["go for a run", "put on one shoe"],
  ];
  return (
    <AbsoluteFill name="More pairs" style={{ backgroundColor: T.blueDeep }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {pairs.map(([a, b], i) => {
          const on = smooth((frame - 24 - i * 34) / 26);
          const y = 1120 + i * 180;
          return (
            <g key={a} opacity={on}>
              <text
                x={140}
                y={y}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={42}
                fill={T.blueMist}
                textDecoration="line-through"
              >
                {a}
              </text>
              <text
                x={140}
                y={y + 66}
                fontFamily={grotesk}
                fontWeight={800}
                fontSize={54}
                letterSpacing={-1}
                fill={T.paper}
                opacity={smooth((frame - 40 - i * 34) / 24)}
              >
                {b}
              </text>
            </g>
          );
        })}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 252,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 90,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
        }}
      >
        Not the task. The first movement.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 46,
          lineHeight: 1.26,
          color: T.tint,
          opacity: IN(frame, 130, 24),
        }}
      >
        And you are allowed to stop there. You have to mean it, or it stops
        working.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const Y10SmallestStep: React.FC = () => (
  <AbsoluteFill name="Y10 The first physical movement" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={196} name="The squeeze">
        <TheSqueeze />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={168} name="More pairs">
        <MorePairs />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="Y10"
          line="If you cannot name the first step, the problem is decomposition, not effort."
          signature="Comment yours. Smallest one wins."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
