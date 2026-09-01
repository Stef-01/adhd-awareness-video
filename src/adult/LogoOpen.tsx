import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { Logo } from "../adhd/graphics/Logo";
import { smooth } from "../adhd/graphics/motion";

export const LogoOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 26);
  const jitter = Math.sin(frame * 0.26);
  const shift = Math.sin(frame * 0.17) * settle;

  return (
    <AbsoluteFill
      name="Logo open"
      style={{
        backgroundColor: "#E9D6B4",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(300 ${1520 + shift * 6}) scale(2.3)`}>
          <Adult
            color="#191A17"
            armL={12 + shift * 8}
            armR={-12 - shift * 8}
            legL={5}
            legR={-5}
            headTilt={jitter * 3}
          />
        </g>
        <g transform={`translate(790 ${1524 - shift * 6}) scale(2.3)`}>
          <Adult
            color="#B0632C"
            armL={-10 - shift * 8}
            armR={10 + shift * 8}
            legL={-4}
            legR={4}
            headTilt={-jitter * 3}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Logo lockup"
        style={{
          display: "flex",
          marginBottom: 420,
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 28], [0.76, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <Logo
          size={430}
          inkColor="#191A17"
          squareColor="#B0632C"
          jitter={jitter}
          letterReveal={interpolate(frame, [8, 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
