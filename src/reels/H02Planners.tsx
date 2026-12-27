import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const STOPS = [1.5, 2, 1, 2.5, 1, 3, 1.5, 1, 2];

const Planners: React.FC<{ fill: number; cover: string; page: string; accent: string }> = ({
  fill,
  cover,
  page,
  accent,
}) => (
  <g>
    {STOPS.map((stop, i) => {
      const x = 240 + (i % 3) * 300;
      const y = 1090 + Math.floor(i / 3) * 300;
      const inn = smooth((fill * 260 - i * 12) / 24);
      const months = Math.min(
        Math.ceil(stop),
        Math.floor(Math.max(0, (fill * 260 - 60 - i * 12) / 4)),
      );
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${inn})`} opacity={inn}>
          <rect x={-125} y={-136} width={250} height={272} rx={12} fill={cover} />
          <rect x={-106} y={-118} width={212} height={200} rx={6} fill={page} />
          {Array.from({ length: 12 }, (_, m) => (
            <rect
              key={m}
              x={-106 + m * 18}
              y={98}
              width={14}
              height={20}
              rx={3}
              fill={m < months ? accent : page}
              opacity={m < months ? 1 : 0.28}
            />
          ))}
        </g>
      );
    })}
  </g>
);

const NinePlanners: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Nine planners" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Planners fill={smooth((frame - 16) / 120)} cover="#2B193D" page="#FFFDF8" accent="#9660D8" />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Nine planners. None used past February.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const BuiltForOthers: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Built for others" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Planners fill={1} cover="#FFF0B5" page="#3C2854" accent="#9660D8" />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 96, lineHeight: 1.0,
          letterSpacing: -3, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Every productivity system assumes you can already start things.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NotYourFailure: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not your failure"
      style={{
        backgroundColor: "#D4BCFF", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 46,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 112,
          lineHeight: 0.97, letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        You did not fail the system.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 58,
          lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [30, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        It was never designed with you in the room.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const H02Planners: React.FC = () => (
  <AbsoluteFill name="H02 Nine planners" style={{ backgroundColor: "#FFF0B5" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={119} name="Nine planners"><NinePlanners /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={121} name="Built for others"><BuiltForOthers /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={97} name="Not your failure"><NotYourFailure /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd code="H02" line="Systems help. They do not replace support." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
