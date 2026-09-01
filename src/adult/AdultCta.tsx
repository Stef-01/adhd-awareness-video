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

export const AdultCta: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 30);
  const jitter = Math.sin(frame * 0.24) * settle;

  return (
    <AbsoluteFill name="Adult call to action" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[770, 930].map((x, i) => (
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
          top: 290,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 130,
          lineHeight: 0.94,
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
        Find one of the good ones.
      </Interactive.Div>

      <Interactive.Div
        name="Body copy"
        style={{
          position: "absolute",
          left: 90,
          top: 680,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#191A17",
          opacity: interpolate(frame, [20, 42], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [20, 52], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        A vetted list of doctors who will actually assess you. You book with
        them directly.
      </Interactive.Div>

      <Interactive.Div
        name="Resource pill"
        style={{
          position: "absolute",
          left: 90,
          top: 900,
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          paddingTop: 30,
          paddingBottom: 30,
          paddingLeft: 52,
          paddingRight: 52,
          borderRadius: 70,
          opacity: interpolate(frame, [44, 64], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [44, 72], [0.86, 1], {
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
          top: 1080,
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
          top: 1310,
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
