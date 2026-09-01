import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";

export const Booked: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 30);
  const fidget = Math.sin(frame * 0.13) * settle;

  return (
    <AbsoluteFill name="Booked the appointment" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={1798} width={1080} height={12} fill="#191A17" />

        {/* Waiting room chairs */}
        {[150, 330, 510].map((x) => (
          <g key={x}>
            <rect x={x} y={1620} width={150} height={26} rx={10} fill="#191A17" />
            <rect x={x + 4} y={1450} width={26} height={172} rx={10} fill="#191A17" />
            <rect x={x + 16} y={1646} width={22} height={152} rx={9} fill="#191A17" />
            <rect x={x + 112} y={1646} width={22} height={152} rx={9} fill="#191A17" />
          </g>
        ))}

        {/* The one who finally made the call */}
        <g transform={`translate(${404 + fidget * 5} 1574) scale(2.1)`}>
          <Adult
            color="#B0632C"
            armL={-64 + fidget * 6}
            armR={62 - fidget * 6}
            legL={-72}
            legR={-62}
            headTilt={fidget * 4}
          />
        </g>

        {/* Consulting room door */}
        <rect x={790} y={1226} width={230} height={572} fill="#191A17" />
        <rect x={812} y={1250} width={186} height={548} fill="#E9D6B4" />
        <circle cx={840} cy={1520} r={13} fill="#191A17" />
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 300,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 106,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 32], ["0px 32px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        So you booked the appointment.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 56,
          lineHeight: 1.28,
          color: "#6D3F1F",
          opacity: interpolate(frame, [28, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [28, 60], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Now everything depends on who is behind that door.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
