import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const Bars: React.FC<{ a: number; b: number; ink: string; muted: string }> = ({
  a,
  b,
  ink,
  muted,
}) => (
  <g>
    <rect x={110} y={1740} width={860} height={8} fill={ink} />
    <rect
      x={186}
      y={1740 - 560 * a}
      width={250}
      height={560 * a}
      rx={14}
      fill="#B0632C"
    />
    <rect
      x={644}
      y={1740 - 46 * b}
      width={250}
      height={46 * b}
      rx={14}
      fill={ink}
    />
    <text
      x={311}
      y={1806}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={700}
      fontSize={44}
      fill={muted}
      opacity={a}
    >
      wanting to
    </text>
    <text
      x={769}
      y={1806}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={700}
      fontSize={44}
      fill={muted}
      opacity={b}
    >
      starting
    </text>
  </g>
);

const TwoSystems: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Two systems" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Bars
          a={smooth((frame - 26) / 40)}
          b={smooth((frame - 76) / 34)}
          ink="#191A17"
          muted="#6D3F1F"
        />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Wanting to and starting are two different systems.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const WhatLazyMeans: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="What lazy means" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Bars a={1} b={1} ink="#E9D6B4" muted="#8F8D86" />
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
          fontSize: 104,
          lineHeight: 0.98,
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
        Lazy would mean the first bar was empty.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 560,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 56,
          lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: interpolate(frame, [46, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Yours is full. It has always been full.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const ThatsTheHurt: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="That is the hurt"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 46,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 0.97,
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
        That gap is the part that hurts.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 58,
          lineHeight: 1.26,
          color: "#FBFAF7",
          opacity: interpolate(frame, [32, 56], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [32, 64], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        It is an activation problem, not a motivation one. Nobody wanted this
        more than you did.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const B01Activation: React.FC = () => (
  <AbsoluteFill
    name="B01 It isn't laziness"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="Two systems">
        <TwoSystems />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={137} name="What lazy means">
        <WhatLazyMeans />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={121} name="That is the hurt">
        <ThatsTheHurt />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="B01"
          line="You were never the problem."
          send="Send this to whoever calls it laziness."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
