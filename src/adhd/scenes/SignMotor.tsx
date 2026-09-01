import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { Kid } from "../graphics/Kid";

const wave = (x: number) => 1420 + Math.sin((x - 60) / 74) * 205;

export const SignMotor: React.FC = () => {
  const frame = useCurrentFrame();
  const u = Math.max(0, Math.min(1, (frame - 6) / 96));
  const p = u * u * (3 - 2 * u);
  const vel = 4 * u * (1 - u);
  const tipX = 60 + p * 960;
  const pts: string[] = [];
  for (let x = 60; x <= tipX; x += 6) {
    pts.push(`${x},${wave(x)}`);
  }
  const cycle = Math.sin(frame * 0.5) * vel;

  return (
    <AbsoluteFill name="Sign: driven by a motor" style={{ backgroundColor: "#B0632C" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <polyline
          points={pts.join(" ")}
          fill="none"
          stroke="#191A17"
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform={`translate(${tipX} ${wave(tipX) - 140}) scale(2.6)`}>
          <Kid
            color="#E9D6B4"
            armL={58 + cycle * 40}
            armR={-58 - cycle * 40}
            legL={-34 * cycle}
            legR={34 * cycle}
            lean={16}
            headTilt={-8}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Eyebrow"
        style={{
          position: "absolute",
          left: 90,
          top: 268,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 5,
          textTransform: "uppercase",
          color: "#F7EFE3",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sign 06
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 340,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#191A17",
          opacity: interpolate(frame, [4, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [4, 34], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Always on the go, driven by a motor
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 780,
          maxWidth: 860,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.3,
          color: "#F7EFE3",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Not naughty. Not spoiled. Wired differently.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
