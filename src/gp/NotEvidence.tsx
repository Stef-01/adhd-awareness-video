import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";

const REASONS = [
  { text: "You went to uni.", y: 700, start: 26 },
  { text: "You hold down a job.", y: 850, start: 54 },
  { text: "You are not hyperactive.", y: 1000, start: 82 },
  { text: "You are a woman.", y: 1150, start: 110 },
];

export const NotEvidence: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Not evidence against you" style={{ backgroundColor: "#191A17" }}>
      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 280,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 106,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#FBFAF7",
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
        And they know what does not rule it out.
      </Interactive.Div>

      {REASONS.map((r, i) => (
        <Interactive.Div
          key={r.text}
          name={`Reason ${i + 1}`}
          style={{
            position: "absolute",
            left: 90,
            top: r.y,
            display: "inline-block",
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.1,
            color: "#898781",
            opacity: interpolate(frame, [r.start, r.start + 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {r.text}
          <Interactive.Div
            name={`Strike ${i + 1}`}
            style={{
              position: "absolute",
              left: 0,
              top: 34,
              height: 9,
              backgroundColor: "#B0632C",
              borderRadius: 5,
              width: interpolate(
                frame,
                [r.start + 14, r.start + 34],
                ["0%", "100%"],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                },
              ),
            }}
          />
        </Interactive.Div>
      ))}

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute",
          left: 90,
          top: 1400,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 82,
          lineHeight: 1.06,
          letterSpacing: -2,
          color: "#E9D6B4",
          opacity: interpolate(frame, [150, 174], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [150, 182], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Not one of these rules out ADHD.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
