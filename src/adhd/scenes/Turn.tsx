import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";

export const Turn: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Turn scene"
      style={{
        backgroundColor: "#191A17",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 44,
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g fill="#26261F" fontFamily={slab} fontWeight={700} fontSize={190}>
          <text x={70} y={330} transform={`rotate(${-14 + Math.sin(frame * 0.16) * 5} 70 330)`}>
            A
          </text>
          <text x={760} y={470} transform={`rotate(${18 + Math.cos(frame * 0.13) * 6} 760 470)`}>
            D
          </text>
          <text x={120} y={1690} transform={`rotate(${11 + Math.sin(frame * 0.18 + 2) * 5} 120 1690)`}>
            H
          </text>
          <text x={800} y={1800} transform={`rotate(${-20 + Math.cos(frame * 0.12) * 7} 800 1800)`}>
            D
          </text>
        </g>
      </svg>

      <Interactive.Div
        name="Question"
        style={{
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 76,
          lineHeight: 1.12,
          color: "#E9D6B4",
          maxWidth: 900,
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 28], ["0px 36px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        What if it isn&rsquo;t misbehaviour?
      </Interactive.Div>

      <Interactive.Div
        name="Answer"
        style={{
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 132,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: "#FBFAF7",
          maxWidth: 900,
          opacity: interpolate(frame, [34, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [34, 60], [0.86, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        It might be ADHD.
      </Interactive.Div>

      <Interactive.Div
        name="Underline"
        style={{
          height: 12,
          backgroundColor: "#B0632C",
          width: interpolate(frame, [56, 86], ["0px", "520px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
    </AbsoluteFill>
  );
};
