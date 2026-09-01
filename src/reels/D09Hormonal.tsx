import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const TheDismissal: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="The dismissal"
      style={{
        backgroundColor: "#E9D6B4",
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
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 76,
          lineHeight: 1.14,
          paddingTop: 40,
          paddingBottom: 40,
          paddingLeft: 44,
          paddingRight: 44,
          borderRadius: 52,
          borderBottomLeftRadius: 6,
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 30], [0.76, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.44, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0, 30], ["-5deg", "-2deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;You&rsquo;re probably just hormonal.&rdquo;
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const FullStop: React.FC = () => {
  const frame = useReelFrame();
  // The full stop after "hormonal" stretches out into an arrow.
  const grow = smooth((frame - 56) / 56);
  return (
    <AbsoluteFill
      name="Full stop or arrow"
      style={{ backgroundColor: "#191A17" }}
    >
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <text
          x={120}
          y={1220}
          fontFamily={grotesk}
          fontWeight={800}
          fontSize={130}
          letterSpacing={-5}
          fill="#FBFAF7"
        >
          hormonal
        </text>
        <rect
          x={710}
          y={1178}
          width={44 + 300 * grow}
          height={44}
          rx={22}
          fill="#B0632C"
        />
        <path
          d={`M ${754 + 300 * grow} 1200 L ${700 + 300 * grow} 1148 L ${700 + 300 * grow} 1252 Z`}
          fill="#B0632C"
          opacity={grow}
        />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FBFAF7",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Said like it is the end of the sentence.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: interpolate(frame, [68, 92], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Hormones affecting your brain is a mechanism, not a dismissal.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const WhereItStarts: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Where it starts"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 44,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        &ldquo;Hormonal&rdquo; is where the looking should start.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#FBFAF7",
          opacity: interpolate(frame, [30, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Not where it stops.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D09Hormonal: React.FC = () => (
  <AbsoluteFill
    name="D09 You're probably just hormonal"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="The dismissal">
        <TheDismissal />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={161} name="Full stop">
        <FullStop />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={113} name="Where it starts">
        <WhereItStarts />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="D09"
          line="Ask someone who will keep looking."
          send="Send this to the friend who keeps being told it is hormones."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
