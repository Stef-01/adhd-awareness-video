import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Logo } from "../adhd/graphics/Logo";
import { smooth } from "../adhd/graphics/motion";

export const WhyExists: React.FC = () => {
  const frame = useCurrentFrame();
  const jitter = Math.sin(frame * 0.24) * smooth(frame / 30);

  return (
    <AbsoluteFill
      name="Why ADHDme exists"
      style={{
        backgroundColor: "#E9D6B4",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 52,
      }}
    >
      <Interactive.Div
        name="Headline"
        style={{
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 124,
          lineHeight: 0.96,
          letterSpacing: -5,
          color: "#191A17",
          maxWidth: 900,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 34], ["0px 36px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        That&rsquo;s why we exist.
      </Interactive.Div>

      <Interactive.Div
        name="Logo lockup"
        style={{
          display: "flex",
          opacity: interpolate(frame, [26, 46], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [26, 56], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <Logo size={330} inkColor="#191A17" squareColor="#B0632C" jitter={jitter} />
      </Interactive.Div>

      <Interactive.Div
        name="Description"
        style={{
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 56,
          lineHeight: 1.28,
          color: "#191A17",
          opacity: interpolate(frame, [64, 88], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [64, 96], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        A public social good organisation. Not a clinic. Not a product.
      </Interactive.Div>

      <Interactive.Div
        name="Mission"
        style={{
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.24,
          color: "#7A4520",
          opacity: interpolate(frame, [100, 124], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [100, 132], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Built so that first conversation stops being a lottery.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
