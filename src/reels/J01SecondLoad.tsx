import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const Box: React.FC<{ y: number; label: string; fill: string; text: string }> = ({
  y,
  label,
  fill,
  text,
}) => (
  <g>
    <rect x={306} y={y} width={468} height={76} rx={10} fill={fill} />
    <text
      x={540}
      y={y + 50}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={700}
      fontSize={31}
      fill={text}
    >
      {label}
    </text>
  </g>
);

const Explainer: React.FC = () => {
  const frame = useReelFrame();
  // The floor drops away to show what was underneath the whole time.
  const drop = smooth((frame - 190) / 70);
  const ground = 1561 + drop * 262;

  return (
    <AbsoluteFill name="The second load" style={{ backgroundColor: "#E9D6B4" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* What everyone agrees is the load */}
        <g opacity={smooth((frame - 20) / 30)}>
          <Box y={1118} label="dinner, bins, forms" fill="#191A17" text="#E9D6B4" />
          <Box y={1032} label="who needs what, when" fill="#191A17" text="#E9D6B4" />
          <Box y={946} label="everyone else&rsquo;s calendar" fill="#191A17" text="#E9D6B4" />
        </g>

        <g transform="translate(540 1400) scale(2.3)">
          <Adult color="#191A17" armL={164} armR={-164} legL={5} legR={-5} />
        </g>

        {/* What was under the floor */}
        <g opacity={drop}>
          <Box y={1568} label="remembering to remember" fill="#B0632C" text="#191A17" />
          <Box y={1654} label="starting anything at all" fill="#B0632C" text="#191A17" />
          <Box y={1740} label="hiding how hard it is" fill="#B0632C" text="#191A17" />
        </g>

        <rect x={0} y={ground} width={1080} height={10} fill="#191A17" opacity={1 - drop * 0.7} />
      </svg>

      <Interactive.Div
        name="Beat one"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#191A17",
          opacity: interpolate(frame, [0, 16, 166, 186], [0, 1, 1, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1)],
          }),
        }}
      >
        Everyone talks about the mental load.
      </Interactive.Div>

      <Interactive.Div
        name="Beat two"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#191A17",
          opacity: interpolate(frame, [190, 212, 356, 376], [0, 1, 1, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1)],
          }),
        }}
      >
        You are carrying a second one underneath it.
      </Interactive.Div>

      <Interactive.Div
        name="Beat three"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#191A17",
          opacity: interpolate(frame, [380, 402], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Running the house, and running yourself.
      </Interactive.Div>

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute", left: 90, top: 596, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 54, lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: interpolate(frame, [428, 452], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [428, 460], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Only one of those two loads ever gets talked about.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const J01SecondLoad: React.FC = () => (
  <AbsoluteFill name="J01 The second mental load" style={{ backgroundColor: "#E9D6B4" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={378} name="Explainer">
        <Explainer />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={193} name="End card">
        <ReelEnd code="J01" line="The second load has a name too." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
