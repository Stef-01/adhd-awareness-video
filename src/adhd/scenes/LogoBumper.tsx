import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Kid } from "../graphics/Kid";
import { smooth } from "../graphics/motion";
import { Logo } from "../graphics/Logo";

export const LogoBumper: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 26);
  const jitter = Math.sin(frame * 0.26);
  const bobA = Math.sin(frame * 0.2) * settle;
  const bobB = Math.sin(frame * 0.2 + 1.7) * settle;

  return (
    <AbsoluteFill
      name="Logo bumper"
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
        <g transform={`translate(250 ${1566 + bobA * 13}) scale(2.6)`}>
          <Kid
            color="#191A17"
            armL={24 + bobA * 20}
            armR={-24 - bobA * 20}
            legL={9 - bobA * 8}
            legR={-9 + bobA * 8}
            headTilt={jitter * 5}
          />
        </g>
        <g transform={`translate(840 ${1586 + bobB * 13}) scale(2.6)`}>
          <Kid
            color="#B0632C"
            armL={-20 - bobB * 19}
            armR={20 + bobB * 19}
            legL={-8 + bobB * 8}
            legR={8 - bobB * 8}
            headTilt={-jitter * 6}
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
          scale: interpolate(frame, [0, 26], [0.72, 1], {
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
          letterReveal={interpolate(frame, [8, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
