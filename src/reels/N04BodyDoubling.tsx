import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const BAR_X = 190;
const BAR_W = 700;
const BAR_Y = 1660;

/** A desk with a figure at it, and the progress bar underneath. */
const Desk: React.FC<{ x: number; ink: string; sway: number }> = ({
  x,
  ink,
  sway,
}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-140} y={1436} width={280} height={16} rx={8} fill={ink} />
    <rect x={-124} y={1452} width={18} height={104} rx={7} fill={ink} />
    <rect x={106} y={1452} width={18} height={104} rx={7} fill={ink} />
    <g transform={`translate(0 ${1418 + sway * 3}) scale(2.0)`}>
      <Adult color={ink} armL={22} armR={-22} legL={5} legR={-5} lean={sway} />
    </g>
  </g>
);

/** Scene one. One desk, one person, and a bar that will not move. */
const Alone: React.FC = () => {
  const frame = useReelFrame();
  const sway = Math.sin(frame * 0.09);
  // It creeps forward about four per cent and then gives up.
  const done = smooth(frame / 60) * 0.04;

  return (
    <AbsoluteFill name="Alone" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Desk x={540} ink="#2B193D" sway={sway} />
        <rect x={BAR_X} y={BAR_Y} width={BAR_W} height={40} rx={20} fill="#EBE4D4" />
        <rect x={BAR_X} y={BAR_Y} width={BAR_W * done} height={40} rx={20} fill="#9660D8" />
        <text
          x={BAR_X + BAR_W}
          y={BAR_Y + 84}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#7137B4"
          opacity={smooth((frame - 40) / 24)}
        >
          ninety minutes in
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 244,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You can do it. Just not alone in a quiet room.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene two. Someone else sits down. They are not helping. It works anyway. */
const SomeoneElse: React.FC = () => {
  const frame = useReelFrame();
  const sway = Math.sin(frame * 0.09);
  const arrive = smooth((frame - 26) / 34);
  // The bar only starts moving once the second desk lands.
  const done = 0.04 + smooth((frame - 44) / 92) * 0.74;

  return (
    <AbsoluteFill name="Someone else" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Desk x={366} ink="#FFFDF8" sway={sway} />
        <g opacity={arrive} transform={`translate(${(1 - arrive) * 120} 0)`}>
          <Desk x={764} ink="#D4BCFF" sway={Math.sin(frame * 0.11 + 1.6)} />
        </g>

        <rect x={BAR_X} y={BAR_Y} width={BAR_W} height={40} rx={20} fill="#47325C" />
        <rect x={BAR_X} y={BAR_Y} width={BAR_W * done} height={40} rx={20} fill="#D4BCFF" />
        <text
          x={BAR_X + BAR_W}
          y={BAR_Y + 84}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#8F829A"
          opacity={smooth((frame - 68) / 24)}
        >
          same task, same room, someone else in it
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 94,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Someone working alongside you. Even on a call. Even in silence.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#D4BCFF",
          opacity: IN(frame, 120, 26),
        }}
      >
        They are not helping. That is the point.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. Heading off the obvious objection. */
const NotACrutch: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not a crutch"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 38,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 0.97,
          letterSpacing: -5,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.91, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Not a crutch.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.16,
          color: "#4F3076",
          opacity: IN(frame, 30, 24),
          translate: interpolate(frame, [30, 62], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        A condition your brain will start in.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const N04BodyDoubling: React.FC = () => (
  <AbsoluteFill name="N04 Body doubling" style={{ backgroundColor: "#FFF0B5" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={146} name="Alone">
        <Alone />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={182} name="Someone else">
        <SomeoneElse />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={112} name="Not a crutch">
        <NotACrutch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="N04"
          line="One of the most reported strategies that actually works."
          signature="Text someone. Sit on a call. Do not explain it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
