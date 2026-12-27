import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

const OUTCOMES = [
  { label: "A referral, not a brush-off.", y: 780, start: 26 },
  { label: "A plan for the months of waiting.", y: 1010, start: 60 },
  { label: "Someone who took you seriously.", y: 1240, start: 94 },
];

export const WalkOut: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="What you walk out with" style={{ backgroundColor: "#D4BCFF" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {OUTCOMES.map((o, i) => {
          const inn = smooth((frame - o.start) / 24);
          return (
            <g key={o.label} opacity={inn}>
              <rect
                x={96}
                y={o.y - 46}
                width={12 + 60 * inn}
                height={110}
                rx={6}
                fill="#2B193D"
              />
              <text
                x={112}
                y={o.y + 26}
                fontFamily={slab}
                fontWeight={700}
                fontSize={54}
                fill="#D4BCFF"
                opacity={inn}
              >
                {`0${i + 1}`}
              </text>
            </g>
          );
        })}
      </svg>

      {OUTCOMES.map((o, i) => (
        <Interactive.Div
          key={o.label}
          name={`Outcome ${i + 1}`}
          style={{
            position: "absolute",
            left: 220,
            top: o.y - 48,
            width: 780,
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 72,
            lineHeight: 1.06,
            letterSpacing: -2,
            color: "#2B193D",
            opacity: interpolate(frame, [o.start + 10, o.start + 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(
              frame,
              [o.start + 10, o.start + 40],
              ["-24px 0px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
          }}
        >
          {o.label}
        </Interactive.Div>
      ))}

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 300,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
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
        What you should walk out with.
      </Interactive.Div>

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute",
          left: 90,
          top: 1500,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#4F3076",
          opacity: interpolate(frame, [140, 164], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [140, 172], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Anything less and you are allowed to go elsewhere.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
