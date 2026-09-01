import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

const BRING = [
  { label: "Old school reports", start: 30 },
  { label: "What a parent remembers", start: 56 },
  { label: "How you actually sleep", start: 82 },
  { label: "Screening questionnaire", start: 108 },
  { label: "What a bad week costs you", start: 134 },
];

export const Prepared: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Tells you what to bring" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {BRING.map((b, i) => {
          const inn = smooth((frame - b.start) / 22);
          return (
            <g
              key={b.label}
              transform={`translate(0 ${(1 - inn) * -44})`}
              opacity={inn}
            >
              <rect
                x={110}
                y={806 + i * 158}
                width={860}
                height={124}
                rx={20}
                fill="#191A17"
              />
              <g transform={`translate(190 ${868 + i * 158})`}>
                <circle cx={0} cy={0} r={32} fill="#B0632C" />
                <path
                  d="M -14 1 L -4 13 L 15 -11"
                  stroke="#191A17"
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </g>
          );
        })}
      </svg>

      {BRING.map((b, i) => (
        <Interactive.Div
          key={b.label}
          name={`Bring ${i + 1}`}
          style={{
            position: "absolute",
            left: 258,
            top: 838 + i * 158,
            width: 660,
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: 46,
            lineHeight: 1.2,
            color: "#E9D6B4",
            opacity: interpolate(frame, [b.start + 8, b.start + 28], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {b.label}
        </Interactive.Div>
      ))}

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
        They tell you what to bring.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 590,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.28,
          color: "#6D3F1F",
          opacity: interpolate(frame, [22, 46], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Assessment moves faster when the history is already in the room.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
