import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

export const Underneath: React.FC = () => {
  const frame = useCurrentFrame();
  // The surface diagnosis lifts away to show what has been sitting under it.
  const lift = smooth((frame - 74) / 46);

  return (
    <AbsoluteFill name="Look underneath" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* What was there all along */}
        <g opacity={smooth((frame - 84) / 34)}>
          <rect x={130} y={1330} width={820} height={230} rx={26} fill="#B0632C" />
          <text
            x={540}
            y={1420}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={82}
            fill="#191A17"
          >
            ADHD
          </text>
          <text
            x={540}
            y={1490}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={38}
            fill="#4A2A10"
          >
            untreated since roughly forever
          </text>
        </g>

        {/* The label that gets handed out first */}
        <g transform={`translate(0 ${-lift * 300})`} opacity={1 - lift * 0.86}>
          <rect x={130} y={1330} width={820} height={230} rx={26} fill="#191A17" />
          <text
            x={540}
            y={1440}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={70}
            fill="#E9D6B4"
          >
            Anxiety. Depression.
          </text>
          <text
            x={540}
            y={1502}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={38}
            fill="#8F8D86"
          >
            treated on its own for years
          </text>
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
        An ADHD-literate GP looks underneath.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 660,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#6D3F1F",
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
        The anxiety is real. So is the flat mood. But sometimes they are what
        twenty undiagnosed years leave behind.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
