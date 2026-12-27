import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";

export const NotAFlaw: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Not a character flaw"
      style={{
        backgroundColor: "#D4BCFF",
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
        name="Eyebrow"
        style={{
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: 5,
          textTransform: "uppercase",
          color: "#4F3076",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        One pattern, one name
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 126,
          lineHeight: 0.95,
          letterSpacing: -5,
          color: "#2B193D",
          maxWidth: 900,
          opacity: interpolate(frame, [6, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [6, 40], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        This is not a character flaw.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 58,
          lineHeight: 1.26,
          color: "#4F3076",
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
        It is what undiagnosed adult ADHD actually looks like from the inside.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
