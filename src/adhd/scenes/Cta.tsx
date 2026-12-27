import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../fonts";
import { Kid } from "../graphics/Kid";
import { Logo } from "../graphics/Logo";

export const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const jitter = Math.sin(frame * 0.24);

  return (
    <AbsoluteFill name="Call to action" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[120, 300, 780, 960].map((x, i) => (
          <g
            key={x}
            transform={`translate(${x} ${1786 + Math.sin(frame * 0.2 + i * 1.7) * 12}) scale(1.7)`}
          >
            <Kid
              color="#2B193D"
              armL={32 + Math.sin(frame * 0.2 + i * 1.7) * 24}
              armR={-32 - Math.sin(frame * 0.2 + i * 1.7) * 24}
              legL={-11 * Math.sin(frame * 0.2 + i * 1.7)}
              legR={11 * Math.sin(frame * 0.2 + i * 1.7)}
              headTilt={Math.sin(frame * 0.26 + i) * 5}
            />
          </g>
        ))}
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 300,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 138,
          lineHeight: 0.94,
          letterSpacing: -5,
          color: "#2B193D",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 30], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        Get it looked at properly.
      </Interactive.Div>

      <Interactive.Div
        name="Body copy"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.3,
          color: "#2B193D",
          opacity: interpolate(frame, [18, 38], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [18, 48], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Under 18, ADHDme connects you with the right specialist for a proper
        assessment.
      </Interactive.Div>

      <Interactive.Div
        name="Resource pill"
        style={{
          position: "absolute",
          left: 90,
          top: 850,
          backgroundColor: "#2B193D",
          color: "#FFF0B5",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 50,
          paddingTop: 26,
          paddingBottom: 26,
          paddingLeft: 44,
          paddingRight: 44,
          borderRadius: 60,
          opacity: interpolate(frame, [40, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [40, 66], [0.86, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        adhdme.au
      </Interactive.Div>

      <Interactive.Div
        name="Disclaimer"
        style={{
          position: "absolute",
          left: 90,
          top: 1010,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 34,
          lineHeight: 1.38,
          color: "#2B193D",
          opacity: interpolate(frame, [56, 76], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        These signs are not a diagnosis. Children are assessed by a paediatric
        specialist, not online.
      </Interactive.Div>

      <Interactive.Div
        name="Logo lockup"
        style={{
          position: "absolute",
          left: 90,
          top: 1290,
          display: "flex",
          opacity: interpolate(frame, [70, 90], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [70, 98], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <Logo
          size={300}
          inkColor="#2B193D"
          squareColor="#9660D8"
          jitter={jitter}
          letterReveal={1}
        />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
