import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";

export const Blame: React.FC = () => {
  const frame = useCurrentFrame();
  // Each line lands and the figure shrinks a little further under it.
  const weight =
    smooth((frame - 10) / 30) +
    smooth((frame - 56) / 30) +
    smooth((frame - 102) / 30);
  const breath = Math.sin(frame * 0.11) * smooth(frame / 30);

  return (
    <AbsoluteFill name="The blame" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={1806} width={1080} height={12} fill="#191A17" />
        <g
          transform={`translate(540 ${1636 + weight * 20}) scale(${
            2.6 - weight * 0.14
          })`}
        >
          <Adult
            color="#191A17"
            armL={9}
            armR={-9}
            legL={4}
            legR={-4}
            headTilt={-weight * 5 + breath * 2}
            lean={breath}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Line one"
        style={{
          position: "absolute",
          left: 84,
          top: 236,
          maxWidth: 800,
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          paddingTop: 30,
          paddingBottom: 30,
          paddingLeft: 38,
          paddingRight: 38,
          borderRadius: 42,
          borderBottomLeftRadius: 4,
          opacity: interpolate(frame, [8, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [8, 32], ["0px -26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          rotate: "-2deg",
        }}
      >
        &ldquo;You got the degree, so you can&rsquo;t have it.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Line two"
        style={{
          position: "absolute",
          right: 84,
          top: 500,
          maxWidth: 800,
          backgroundColor: "#B0632C",
          color: "#FBFAF7",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          paddingTop: 30,
          paddingBottom: 30,
          paddingLeft: 38,
          paddingRight: 38,
          borderRadius: 42,
          borderBottomRightRadius: 4,
          opacity: interpolate(frame, [54, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [54, 78], ["0px -26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          rotate: "2.5deg",
        }}
      >
        &ldquo;Everyone&rsquo;s a bit ADHD these days.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Line three"
        style={{
          position: "absolute",
          left: 84,
          top: 764,
          maxWidth: 760,
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          paddingTop: 30,
          paddingBottom: 30,
          paddingLeft: 38,
          paddingRight: 38,
          borderRadius: 42,
          borderBottomLeftRadius: 4,
          opacity: interpolate(frame, [100, 116], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [100, 124], ["0px -26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          rotate: "-3deg",
        }}
      >
        &ldquo;Have you tried a diary?&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute",
          left: 90,
          top: 1084,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 76,
          lineHeight: 1.06,
          letterSpacing: -2,
          color: "#191A17",
          opacity: interpolate(frame, [148, 172], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [148, 180], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Coping isn&rsquo;t proof you&rsquo;re fine. It&rsquo;s the cost of not
        being helped.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
