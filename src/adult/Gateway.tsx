import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";

export const Gateway: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 30);
  const shift = Math.sin(frame * 0.12) * settle;

  return (
    <AbsoluteFill name="The GP gateway" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={1782} width={1080} height={12} fill="#FFF0B5" />
        <g opacity={smooth((frame - 8) / 26)}>
          <rect x={588} y={1150} width={330} height={632} fill="#FFF0B5" />
          <rect x={616} y={1182} width={274} height={600} fill="#2B193D" />
          <rect x={640} y={1206} width={226} height={552} fill="#FFF0B5" />
          <circle cx={676} cy={1490} r={16} fill="#2B193D" />
        </g>
        <g transform={`translate(${330 + shift * 8} 1710) scale(2.3)`}>
          <Adult
            color="#FFF0B5"
            armL={12 + shift * 5}
            armR={-12 - shift * 5}
            legL={5}
            legR={-5}
            headTilt={12 + shift * 3}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Eyebrow"
        style={{
          position: "absolute",
          left: 90,
          top: 258,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 5,
          textTransform: "uppercase",
          color: "#D4BCFF",
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        One door, one conversation
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 330,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 106,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#FFFDF8",
          opacity: interpolate(frame, [6, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [6, 38], ["0px 32px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        In Australia it starts with your GP.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 880,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#FFF0B5",
          opacity: interpolate(frame, [40, 64], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [40, 72], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        They are the gate to assessment. Which way that appointment goes decides
        the next several years of your life.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
