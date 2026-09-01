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

export const Qualifier: React.FC = () => {
  const frame = useCurrentFrame();
  const push = Math.abs(Math.sin(frame * 0.12)) * smooth(frame / 24);

  return (
    <AbsoluteFill name="Qualifier scene" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Gate 1 — six months */}
        {[0, 1, 2, 3, 4, 5].map((m) => (
          <rect
            key={m}
            x={92 + m * 150}
            y={846}
            width={126}
            height={92}
            rx={14}
            fill="#B0632C"
            fillOpacity={smooth((frame - (40 + m * 9)) / 16)}
            stroke="#191A17"
            strokeWidth={6}
          />
        ))}

        {/* Gate 2 — home and school */}
        <g transform="translate(92 1214)">
          <path d="M 0 84 L 92 14 L 184 84 Z" fill="#191A17" />
          <rect x={26} y={84} width={132} height={102} fill="#191A17" />
          <rect x={72} y={128} width={40} height={58} fill="#E9D6B4" />
          <rect
            x={72}
            y={128}
            width={40}
            height={58}
            fill="#B0632C"
            fillOpacity={smooth((frame - 100) / 18)}
          />
        </g>
        <text
          x={330}
          y={1336}
          fontFamily={grotesk}
          fontWeight={800}
          fontSize={64}
          fill="#191A17"
        >
          +
        </text>
        <g transform="translate(430 1214)">
          <rect x={0} y={40} width={230} height={146} fill="#191A17" />
          <rect x={104} y={0} width={14} height={44} fill="#191A17" />
          <path d="M 118 4 L 186 20 L 118 36 Z" fill="#B0632C" />
          <rect x={40} y={96} width={54} height={90} fill="#E9D6B4" />
          <rect
            x={40}
            y={96}
            width={54}
            height={90}
            fill="#B0632C"
            fillOpacity={smooth((frame - 100) / 18)}
          />
          <rect x={140} y={96} width={54} height={54} fill="#E9D6B4" />
          <rect
            x={140}
            y={96}
            width={54}
            height={54}
            fill="#B0632C"
            fillOpacity={smooth((frame - 106) / 18)}
          />
        </g>

        {/* Gate 3 — getting in the way */}
        <g transform="translate(0 1660)">
          <rect x={92} y={112} width={896} height={10} fill="#191A17" />
          <g transform={`translate(${288 + push * 24} 15) scale(1.8)`}>
            <Kid color="#191A17" armL={64} armR={70} legL={22} legR={-14} lean={18} />
          </g>
          <rect x={470} y={-96} width={30} height={212} fill="#B0632C" />
          <rect x={470} y={-96} width={300} height={30} fill="#B0632C" />
        </g>
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 32], ["0px 34px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Every kid does this sometimes.
      </Interactive.Div>

      <Interactive.Div
        name="Lead"
        style={{
          position: "absolute",
          left: 90,
          top: 574,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 40,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: "#B0632C",
          opacity: interpolate(frame, [22, 40], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Worth asking about when it is
      </Interactive.Div>

      <Interactive.Div
        name="Gate one label"
        style={{
          position: "absolute",
          left: 92,
          top: 662,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          color: "#191A17",
          opacity: interpolate(frame, [34, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Six months or longer
      </Interactive.Div>

      <Interactive.Div
        name="Gate two label"
        style={{
          position: "absolute",
          left: 92,
          top: 1030,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          color: "#191A17",
          opacity: interpolate(frame, [86, 104], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        At home <em style={{ color: "#B0632C" }}>and</em> at school
      </Interactive.Div>

      <Interactive.Div
        name="Gate three label"
        style={{
          position: "absolute",
          left: 92,
          top: 1452,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          color: "#191A17",
          opacity: interpolate(frame, [124, 142], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Getting in their way
      </Interactive.Div>
    </AbsoluteFill>
  );
};
