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

const TheMessage: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The message" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={330} y={1140} width={420} height={720} rx={44} fill="#FFF0B5" />
        <rect x={356} y={1178} width={368} height={648} rx={14} fill="#1C0F2B" />
        <g opacity={smooth((frame - 26) / 24)}>
          <rect x={384} y={1236} width={352} height={104} rx={26} fill="#33204A" />
          <text x={412} y={1300} fontFamily={grotesk} fontWeight={600} fontSize={38} fill="#9385A0">
            Can we talk later?
          </text>
        </g>
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Four words, and your whole day is gone.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheAmplifier: React.FC = () => {
  const frame = useReelFrame();
  const inBar = smooth((frame - 24) / 26);
  const outBar = smooth((frame - 78) / 44);
  return (
    <AbsoluteFill name="The amplifier" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={110} y={1732} width={860} height={8} fill="#2B193D" />
        {/* What was actually said */}
        <rect x={190} y={1732 - 82 * inBar} width={230} height={82 * inBar} rx={12} fill="#2B193D" />
        <text x={305} y={1798} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill="#4F3076" opacity={inBar}>
          what was said
        </text>
        {/* What it did on the inside */}
        <rect x={640} y={1732 - 640 * outBar} width={230} height={640 * outBar} rx={12} fill="#9660D8" />
        <text x={755} y={1798} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill="#4F3076" opacity={outBar}>
          what it felt like
        </text>
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Nothing was wrong. You spiralled anyway.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute", left: 90, top: 692, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 54, lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [96, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Rejection sensitivity is one of the most widely reported parts of ADHD.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NotFragile: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not fragile"
      style={{
        backgroundColor: "#D4BCFF", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 44,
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
        That is not fragility.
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
        It is a nervous system with the volume turned up. Name it at assessment.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const J02Rejection: React.FC = () => (
  <AbsoluteFill name="J02 Rejection sensitivity" style={{ backgroundColor: "#2B193D" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="The message"><TheMessage /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={161} name="The amplifier"><TheAmplifier /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Not fragile"><NotFragile /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={174} name="End card">
        <ReelEnd code="J02" line="Find a doctor who already knows this." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
