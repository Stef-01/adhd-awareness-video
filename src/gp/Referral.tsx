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

export const Referral: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 26);
  const draw = smooth((frame - 60) / 56);
  const gait = Math.sin(frame * 0.34) * settle;

  return (
    <AbsoluteFill name="Knows where to send you" style={{ backgroundColor: "#B0632C" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The dead end */}
        <g opacity={smooth((frame - 20) / 24)}>
          <path
            d="M 200 1700 L 200 1440 L 470 1440"
            stroke="#191A17"
            strokeWidth={14}
            strokeDasharray="22 20"
            fill="none"
            strokeLinecap="round"
            opacity={0.42}
          />
          <rect x={470} y={1362} width={26} height={156} rx={10} fill="#191A17" opacity={0.42} />
          <text
            x={214}
            y={1372}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={36}
            fill="#191A17"
            opacity={0.5}
          >
            &ldquo;try mindfulness&rdquo;
          </text>
        </g>

        {/* The route someone actually knows */}
        <path
          d="M 200 1700 L 640 1700 L 640 1590 L 900 1590"
          stroke="#191A17"
          strokeWidth={16}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={820}
          strokeDashoffset={820 * (1 - draw)}
        />
        <g opacity={smooth((frame - 108) / 22)}>
          <circle cx={912} cy={1590} r={44} fill="#191A17" />
          <circle cx={912} cy={1590} r={17} fill="#B0632C" />
          <text
            x={912}
            y={1508}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={34}
            fill="#191A17"
          >
            assessment
          </text>
        </g>

        <g transform={`translate(${180 + draw * 30} 1630) scale(1.7)`}>
          <Adult
            color="#191A17"
            armL={34 + gait * 22}
            armR={-34 - gait * 22}
            legL={-18 * gait}
            legR={18 * gait}
            lean={5}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 288,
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
          translate: interpolate(frame, [0, 32], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        They know where to send you.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 580,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#F7EFE3",
          opacity: interpolate(frame, [26, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [26, 58], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Which clinicians assess adults. What the referral has to say. What the
        wait and the cost will actually be.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
