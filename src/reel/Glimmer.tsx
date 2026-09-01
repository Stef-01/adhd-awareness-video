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

const SPARKS = [24, 84, 144];

export const Glimmer: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 26);
  const breath = Math.sin(frame * 0.1) * settle;

  // Each flare catches fast, holds for a moment, then goes out for good.
  const flare = (t0: number) =>
    Math.max(
      0,
      smooth((frame - t0) / 7) * (1 - smooth((frame - t0 - 18) / 32)),
    );
  const lit = Math.max(...SPARKS.map(flare));

  return (
    <AbsoluteFill name="The glimmer" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {SPARKS.map((t0) => {
          const f = flare(t0);
          if (f <= 0.001) return null;
          return (
            <g key={t0}>
              <circle cx={540} cy={1170} r={130 + f * 190} fill="#E9D6B4" opacity={f * 0.1} />
              {Array.from({ length: 12 }, (_, k) => {
                const a = (k / 12) * Math.PI * 2;
                const r1 = 74 + f * 52;
                const r2 = 104 + f * 132;
                return (
                  <line
                    key={k}
                    x1={540 + Math.cos(a) * r1}
                    y1={1170 + Math.sin(a) * r1}
                    x2={540 + Math.cos(a) * r2}
                    y2={1170 + Math.sin(a) * r2}
                    stroke="#E9D6B4"
                    strokeWidth={11}
                    strokeLinecap="round"
                    opacity={f * 0.85}
                  />
                );
              })}
              <circle cx={540} cy={1170} r={26 + f * 40} fill="#E9D6B4" opacity={f} />
            </g>
          );
        })}

        <g transform={`translate(540 ${1700 + breath * 4}) scale(2.3)`}>
          <Adult
            color="#2F2E29"
            armL={11}
            armR={-11}
            legL={5}
            legR={-5}
            headTilt={-9 + breath * 2}
          />
        </g>
        <g transform={`translate(540 ${1700 + breath * 4}) scale(2.3)`} opacity={lit}>
          <Adult
            color="#E9D6B4"
            armL={11}
            armR={-11}
            legL={5}
            legR={-5}
            headTilt={-9 + breath * 2}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 268,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 108,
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
        Then the good week arrives.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 520,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#E9D6B4",
          opacity: interpolate(frame, [28, 50, 158, 176], [0, 1, 1, 0], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
            easing: [
              Easing.bezier(0.16, 1, 0.3, 1),
              Easing.linear,
              Easing.bezier(0.16, 1, 0.3, 1),
            ],
          }),
        }}
      >
        Everything clicks. You&rsquo;re sharp, funny, on top of it. You think
        it&rsquo;s finally fixed.
      </Interactive.Div>

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute",
          left: 90,
          top: 520,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 76,
          lineHeight: 1.08,
          letterSpacing: -2,
          color: "#E0A458",
          opacity: interpolate(frame, [180, 200], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [180, 206], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        By Thursday it&rsquo;s gone, and you cannot work out what you did
        differently.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
