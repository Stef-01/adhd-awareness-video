import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { Logo } from "../adhd/graphics/Logo";
import { smooth } from "../adhd/graphics/motion";

export const GpCta: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 30);
  const jitter = Math.sin(frame * 0.24) * settle;

  return (
    <AbsoluteFill name="GP call to action" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[792, 946].map((x, i) => (
          <g
            key={x}
            transform={`translate(${x} ${1768 + Math.sin(frame * 0.16 + i * 1.6) * 8 * settle}) scale(1.9)`}
          >
            <Adult
              color="#191A17"
              armL={12 + Math.sin(frame * 0.16 + i * 1.6) * 7 * settle}
              armR={-12 - Math.sin(frame * 0.16 + i * 1.6) * 7 * settle}
              legL={5}
              legR={-5}
              headTilt={Math.sin(frame * 0.2 + i) * 3 * settle}
            />
          </g>
        ))}
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 280,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 118,
          lineHeight: 0.96,
          letterSpacing: -5,
          color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 32], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        That is who is on the list.
      </Interactive.Div>

      <Interactive.Div
        name="Body copy"
        style={{
          position: "absolute",
          left: 90,
          top: 610,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 56,
          lineHeight: 1.28,
          color: "#191A17",
          opacity: interpolate(frame, [20, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [20, 54], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Trained in ADHD, interviewed for how they practise, and consistent on
        what an assessment involves.
      </Interactive.Div>

      <Interactive.Div
        name="Resource pill"
        style={{
          position: "absolute",
          left: 90,
          top: 892,
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 66,
          paddingTop: 32,
          paddingBottom: 32,
          paddingLeft: 54,
          paddingRight: 54,
          borderRadius: 74,
          opacity: interpolate(frame, [44, 64], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [44, 74], [0.86, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.46, 0.64, 1),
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
          top: 1088,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 34,
          lineHeight: 1.38,
          color: "#4E3210",
          opacity: interpolate(frame, [62, 84], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        ADHDme is a public good directory. Assessment and diagnosis are made by
        the listed clinicians.
      </Interactive.Div>

      <Interactive.Div
        name="Logo lockup"
        style={{
          position: "absolute",
          left: 90,
          top: 1300,
          display: "flex",
          opacity: interpolate(frame, [76, 98], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [76, 106], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <Logo size={300} inkColor="#191A17" squareColor="#B0632C" jitter={jitter} />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
