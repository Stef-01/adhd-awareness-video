import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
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

/** The sentence, said the way it is always said: casually. */
const ALot: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="A lot"
      style={{
        backgroundColor: T.tint,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 84,
        paddingRight: 84,
      }}
    >
      <Interactive.Div
        name="Quote"
        style={{
          maxWidth: 800,
          backgroundColor: T.ink,
          color: T.tint,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 92,
          lineHeight: 1.12,
          paddingTop: 44,
          paddingBottom: 44,
          paddingLeft: 48,
          paddingRight: 48,
          borderRadius: 56,
          borderBottomLeftRadius: 6,
          opacity: IN(frame, 0, 16),
          scale: interpolate(frame, [0, 30], [0.78, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.44, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0, 30], ["-5deg", "-2deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        &ldquo;You&rsquo;re a lot.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          marginTop: 44,
          maxWidth: 800,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: T.deep,
          opacity: IN(frame, 62, 26),
        }}
      >
        Usually said by someone who never had to be less.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * J05 — the room that keeps getting smaller.
 *
 * The brief's animation: the walls close in continuously across the whole
 * scene and the figure never resists — it compresses to fit, and is always,
 * technically, fine. It never touches the walls. That is the point: nothing
 * visibly goes wrong.
 */
const TheRoom: React.FC = () => {
  const frame = useReelFrame();
  // One continuous squeeze. No easing steps, no beats — it just keeps going.
  const close = interpolate(frame, [10, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const halfW = 430 - close * 232;
  const halfH = 350 - close * 176;
  const scale = 2.6 - close * 1.0;
  const cy = 1380;

  return (
    <AbsoluteFill name="The room" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect
          x={540 - halfW}
          y={cy - halfH}
          width={halfW * 2}
          height={halfH * 2}
          rx={10}
          fill="none"
          stroke={T.grey}
          strokeWidth={8}
        />
        {/* She fits. She always fits. */}
        <g transform={`translate(540 ${cy + halfH - 24}) scale(${scale})`}>
          <Adult
            color={T.tint}
            armL={10 - close * 14}
            armR={-10 + close * 14}
            legL={5}
            legR={-5}
            lean={0}
          />
        </g>
      </svg>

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
          color: T.paper,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        So you built a whole personality around taking up less room.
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
          fontSize: 50,
          lineHeight: 1.26,
          color: T.grey,
          opacity: IN(frame, 150, 26),
        }}
      >
        Nothing ever visibly went wrong. That is why nobody noticed.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Naming it as a cost rather than an achievement. */
const NotAFix: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not a fix"
      style={{
        backgroundColor: T.ember,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 36,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 116,
          lineHeight: 0.96,
          letterSpacing: -5,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.91, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        That is a cost.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 66,
          lineHeight: 1.14,
          color: T.paper,
          opacity: IN(frame, 30, 22),
        }}
      >
        Not a fix.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const J05YoureALot: React.FC = () => (
  <AbsoluteFill name="J05 You're too much" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="A lot">
        <ALot />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={214} name="The room">
        <TheRoom />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={116} name="Not a fix">
        <NotAFix />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="J05"
          line="Being easier to be around is not the same as being well."
          signature="You were never too much. You were unsupported."
          send="Send this to whoever said you were too much."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
