import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

export const TwoBars: React.FC = () => {
  const frame = useCurrentFrame();
  const growA = smooth((frame - 26) / 40);
  const growB = smooth((frame - 62) / 40);

  return (
    <AbsoluteFill name="Two bars" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={92} y={1706} width={896} height={10} fill="#191A17" />

        <rect
          x={150}
          y={1706 - 690 * growA}
          width={296}
          height={690 * growA}
          fill="#B0632C"
        />
        <rect
          x={634}
          y={1706 - 132 * growB}
          width={296}
          height={132 * growB}
          fill="#191A17"
        />

        <g opacity={smooth((frame - 108) / 22)}>
          <line
            x1={92}
            y1={1372}
            x2={988}
            y2={1372}
            stroke="#191A17"
            strokeWidth={6}
            strokeDasharray="18 16"
          />
          <text
            x={988}
            y={1346}
            textAnchor="end"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={36}
            fill="#6D3F1F"
          >
            everyone else
          </text>
        </g>

        <text
          x={298}
          y={1782}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={46}
          fill="#191A17"
          opacity={smooth((frame - 40) / 20)}
        >
          What you can do
        </text>
        <text
          x={782}
          y={1782}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={46}
          fill="#191A17"
          opacity={smooth((frame - 76) / 20)}
        >
          Getting it done
        </text>
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 258,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 108,
          lineHeight: 0.99,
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
        Two things are true at once.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 520,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.3,
          color: "#6D3F1F",
          opacity: interpolate(frame, [124, 148], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [124, 156], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        You can solve what nobody else in the room can &mdash; and still not
        manage to send the email.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
