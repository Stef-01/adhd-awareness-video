import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";

export const TwiceTitle: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Twice exceptional title"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
      }}
    >
      <Interactive.Div
        name="Shorthand"
        style={{
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 300,
          lineHeight: 0.9,
          color: "#4F3076",
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 26], ["-70px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        2e
      </Interactive.Div>

      <Interactive.Div
        name="Term"
        style={{
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: interpolate(frame, [10, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [10, 36], ["-70px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Twice exceptional
      </Interactive.Div>

      <Interactive.Div
        name="Definition"
        style={{
          marginTop: 40,
          maxWidth: 880,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#4F3076",
          opacity: interpolate(frame, [30, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [30, 60], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Gifted <em>and</em> disabled. In the same person, at the same time.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
