import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

export const Cost: React.FC = () => {
  const frame = useCurrentFrame();
  const gap = smooth((frame - 30) / 54);

  return (
    <AbsoluteFill name="The cost" style={{ backgroundColor: "#B0632C" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={92} y={1394} width={896} height={8} fill="#191A17" />
        {[0, 1, 2, 3, 4, 5, 6].map((y) => (
          <g key={y}>
            <rect
              x={92 + y * 149}
              y={1370}
              width={8}
              height={56}
              fill="#191A17"
              opacity={smooth((frame - (12 + y * 5)) / 16)}
            />
          </g>
        ))}
        <rect
          x={92}
          y={1330}
          width={745 * gap}
          height={28}
          rx={14}
          fill="#191A17"
        />
        <text
          x={100}
          y={1300}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={44}
          fill="#191A17"
          opacity={smooth((frame - 74) / 20)}
        >
          the years nobody asked
        </text>
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 470,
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
          translate: interpolate(frame, [0, 32], ["0px 32px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        A judgy first appointment costs years.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 820,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#F7EFE3",
          opacity: interpolate(frame, [84, 108], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [84, 116], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Not a wasted afternoon. Years of treating a disability as a character
        flaw.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
