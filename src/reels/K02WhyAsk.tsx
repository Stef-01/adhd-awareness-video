import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const Panels: React.FC<{ hidden: number; ink: string; paper: string; label: string }> = ({
  hidden,
  ink,
  paper,
  label,
}) => (
  <g>
    {/* In the room: the thing gets put away */}
    <rect x={100} y={940} width={430} height={430} rx={22} fill={ink} />
    <text x={315} y={1010} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={paper}>
      in the room
    </text>
    <rect x={150} y={1050} width={330} height={266} rx={14} fill={paper} opacity={0.16} />
    <g transform="translate(315 1183)">
      <rect x={-86} y={-62} width={172} height={124} rx={14} fill="#9660D8" />
      <rect x={-50} y={-92} width={100} height={34} rx={12} fill="#9660D8" />
    </g>
    <g>
      <rect x={150} y={1050} width={330 * hidden} height={266} rx={14} fill={paper} />
      <circle cx={150 + 330 * hidden - 28} cy={1183} r={13} fill={ink} opacity={hidden} />
    </g>

    {/* In your head: it stops existing a beat later */}
    <rect x={550} y={940} width={430} height={430} rx={22} fill={ink} />
    <text x={765} y={1010} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={paper}>
      {label}
    </text>
    <rect x={600} y={1050} width={330} height={266} rx={14} fill={paper} opacity={0.16} />
    <g transform="translate(765 1183)" opacity={Math.max(0, 1 - (hidden - 0.45) / 0.5)}>
      <rect x={-86} y={-62} width={172} height={124} rx={14} fill="#9660D8" />
      <rect x={-50} y={-92} width={100} height={34} rx={12} fill="#9660D8" />
    </g>
  </g>
);

const TheFight: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="The fight"
      style={{
        backgroundColor: "#2B193D", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 84, paddingRight: 84,
      }}
    >
      <Interactive.Div
        name="Quote"
        style={{
          maxWidth: 800, backgroundColor: "#FFF0B5", color: "#2B193D",
          fontFamily: grotesk, fontWeight: 700, fontSize: 76, lineHeight: 1.14,
          paddingTop: 40, paddingBottom: 40, paddingLeft: 44, paddingRight: 44,
          borderRadius: 52, borderBottomLeftRadius: 6,
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 30], [0.76, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.44, 0.64, 1), output: "perceptual-scale" }),
          rotate: interpolate(frame, [0, 30], ["-5deg", "-2deg"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        &ldquo;Why do I always have to ask you?&rdquo;
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const OutOfSight: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Out of sight" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Panels hidden={smooth((frame - 40) / 76)} ink="#2B193D" paper="#FFF0B5" label="in your head" />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 96, lineHeight: 1.0,
          letterSpacing: -3, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Because when it leaves the room it leaves my head.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute", left: 90, top: 1330, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 52, lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [110, 134], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        That is not an excuse. It is the thing that needs a system.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NotTheDishes: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not the dishes"
      style={{
        backgroundColor: "#D4BCFF", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 44,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 108,
          lineHeight: 0.97, letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        The fight was never about the dishes.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 54,
          lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [30, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Naming the reason does not end the argument. It changes what the
        argument is about.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const K02WhyAsk: React.FC = () => (
  <AbsoluteFill name="K02 Why do I have to ask" style={{ backgroundColor: "#2B193D" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="The fight"><TheFight /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={177} name="Out of sight"><OutOfSight /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Not the dishes"><NotTheDishes /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code="K02" line="Send this to whoever keeps asking." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
