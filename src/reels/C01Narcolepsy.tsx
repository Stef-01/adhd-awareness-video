import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const TheClaim: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="The claim"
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
          maxWidth: 780,
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 78,
          lineHeight: 1.14,
          paddingTop: 40,
          paddingBottom: 40,
          paddingLeft: 46,
          paddingRight: 46,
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
        &ldquo;Everyone&rsquo;s a bit ADHD.&rdquo;
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheAnalogy: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The analogy" style={{ backgroundColor: "#191A17" }}>
      <Interactive.Div
        name="Line one"
        style={{
          position: "absolute",
          left: 90,
          top: 560,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.99,
          letterSpacing: -4,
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
        Everyone gets tired.
      </Interactive.Div>
      <Interactive.Div
        name="Line two"
        style={{
          position: "absolute",
          left: 90,
          top: 800,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#E0A458",
          opacity: interpolate(frame, [56, 78], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [56, 90], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Not everyone has narcolepsy.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheTest: React.FC = () => {
  const frame = useReelFrame();
  const items = ["Constant.", "Lifelong.", "Costing you things."];
  return (
    <AbsoluteFill name="The test" style={{ backgroundColor: "#B0632C" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {items.map((_, i) => (
          <rect
            key={i}
            x={90}
            y={1000 + i * 180}
            width={900 * smooth((frame - (14 + i * 26)) / 24)}
            height={126}
            rx={20}
            fill="#191A17"
          />
        ))}
      </svg>
      {items.map((t, i) => (
        <Interactive.Div
          key={t}
          name={`Test ${i + 1}`}
          style={{
            position: "absolute",
            left: 134,
            top: 1024 + i * 180,
            width: 820,
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.2,
            color: "#E9D6B4",
            opacity: interpolate(frame, [22 + i * 26, 44 + i * 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {t}
        </Interactive.Div>
      ))}
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 300,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#191A17",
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
        The question was never whether it happens.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const C01Narcolepsy: React.FC = () => (
  <AbsoluteFill
    name="C01 Everyone's a bit ADHD"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={105} name="The claim">
        <TheClaim />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={129} name="The analogy">
        <TheAnalogy />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={105} name="The test">
        <TheTest />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="C01"
          line="Three out of three? Worth a look."
          send="Send this to whoever says everyone’s a bit ADHD."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
