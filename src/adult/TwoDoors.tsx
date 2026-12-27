import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

export const TwoDoors: React.FC = () => {
  const frame = useCurrentFrame();
  const shut = smooth((frame - 28) / 26);
  const open = smooth((frame - 96) / 34);

  return (
    <AbsoluteFill name="Two outcomes" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Left: the door that closes */}
        <g opacity={shut}>
          <rect x={92} y={620} width={396} height={470} fill="#2B193D" />
          <rect x={120} y={648} width={340} height={442} fill="#FFF0B5" />
          <rect
            x={120}
            y={648}
            width={340 * (0.15 + 0.85 * shut)}
            height={442}
            fill="#2B193D"
          />
          <circle cx={430} cy={874} r={15} fill="#FFF0B5" opacity={shut} />
        </g>

        {/* Right: the door that opens onto something */}
        <g opacity={smooth((frame - 88) / 26)}>
          <rect x={592} y={620} width={396} height={470} fill="#2B193D" />
          <rect x={620} y={648} width={340} height={442} fill="#9660D8" />
          <rect
            x={620}
            y={648}
            width={340 * (1 - 0.82 * open)}
            height={442}
            fill="#2B193D"
          />
          <circle cx={652} cy={874} r={15} fill="#9660D8" opacity={1 - open} />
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
          fontSize: 106,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#2B193D",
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
        Same person. Two outcomes.
      </Interactive.Div>

      <Interactive.Div
        name="Left label"
        style={{
          position: "absolute",
          left: 92,
          top: 1140,
          width: 396,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 60,
          lineHeight: 1.05,
          letterSpacing: -1,
          color: "#2B193D",
          opacity: interpolate(frame, [34, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Dismissed
      </Interactive.Div>

      <Interactive.Div
        name="Left quote"
        style={{
          position: "absolute",
          left: 92,
          top: 1226,
          width: 400,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 42,
          lineHeight: 1.26,
          color: "#4F3076",
          opacity: interpolate(frame, [44, 64], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;You seem fine to me.&rdquo;
        <br />
        <br />
        You never raise it again. Four more years of blaming yourself.
      </Interactive.Div>

      <Interactive.Div
        name="Right label"
        style={{
          position: "absolute",
          left: 592,
          top: 1140,
          width: 396,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 60,
          lineHeight: 1.05,
          letterSpacing: -1,
          color: "#9660D8",
          opacity: interpolate(frame, [102, 120], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Understood
      </Interactive.Div>

      <Interactive.Div
        name="Right quote"
        style={{
          position: "absolute",
          left: 592,
          top: 1226,
          width: 400,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 42,
          lineHeight: 1.26,
          color: "#2B193D",
          opacity: interpolate(frame, [112, 132], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;Let&rsquo;s get you properly assessed.&rdquo;
        <br />
        <br />
        A referral. A plan. And finally, an explanation.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
