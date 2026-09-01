import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { Kid } from "../graphics/Kid";
import { smooth } from "../graphics/motion";

const arc = (cx: number, cy: number, r: number) => {
  const a = (52 * Math.PI) / 180;
  return `M ${cx + r * Math.cos(-a)} ${cy + r * Math.sin(-a)} A ${r} ${r} 0 0 1 ${
    cx + r * Math.cos(a)
  } ${cy + r * Math.sin(a)}`;
};

export const SignListen: React.FC = () => {
  const frame = useCurrentFrame();
  const tap = Math.sin(frame * 0.3);

  return (
    <AbsoluteFill name="Sign: not listening" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={1704} width={1080} height={12} fill="#191A17" />

        {[0, 1, 2].map((k) => {
          const t = ((frame * 1.5 + k * 42) % 126) / 126;
          return (
            <path
              key={k}
              d={arc(268, 1400, 120 + t * 380)}
              stroke="#B0632C"
              strokeWidth={22}
              strokeLinecap="round"
              fill="none"
              opacity={smooth(t / 0.16) * (1 - smooth((t - 0.25) / 0.7))}
            />
          );
        })}

        <g transform="translate(268 1553) scale(2.8)">
          <Kid color="#191A17" armL={28} armR={-64} legL={6} legR={-6} headTilt={8} />
        </g>

        <g transform={`translate(860 1574) scale(2.4)`}>
          <Kid
            color="#191A17"
            armL={12}
            armR={-14}
            legL={4 + tap * 11}
            legR={-6 - tap * 5}
            headTilt={26 + tap * 3}
            lean={-4}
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
          color: "#8A5A16",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sign 01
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
        Looks right at you, hears none of it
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
          color: "#6D3F1F",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        You&rsquo;ve said it four times. It genuinely did not land.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
