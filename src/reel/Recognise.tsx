import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

const ITEMS = [
  { label: "Scrolling past 1am", y: 780, start: 22 },
  { label: "Five things started, none done", y: 950, start: 42 },
  { label: "Permanently behind", y: 1120, start: 62 },
  { label: "The good week that never lasts", y: 1290, start: 82 },
];

export const Recognise: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Recognise" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {ITEMS.map((it) => {
          const tick = smooth((frame - it.start) / 18);
          return (
            <g key={it.label} transform={`translate(140 ${it.y}) scale(${tick})`}>
              <circle cx={0} cy={0} r={46} fill="#B0632C" />
              <path
                d="M -20 2 L -6 18 L 22 -16"
                stroke="#E9D6B4"
                strokeWidth={11}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          );
        })}
      </svg>

      {ITEMS.map((it, i) => (
        <Interactive.Div
          key={it.label}
          name={`Item ${i + 1}`}
          style={{
            position: "absolute",
            left: 220,
            top: it.y - 34,
            width: 800,
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: 56,
            lineHeight: 1.2,
            color: "#191A17",
            opacity: interpolate(frame, [it.start + 6, it.start + 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(
              frame,
              [it.start + 6, it.start + 32],
              ["-22px 0px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
          }}
        >
          {it.label}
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
          fontSize: 116,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Recognise three of these?
      </Interactive.Div>

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute",
          left: 90,
          top: 1480,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#6D3F1F",
          opacity: interpolate(frame, [108, 130], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [108, 138], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        They are not four separate personal failings. They are one pattern.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
