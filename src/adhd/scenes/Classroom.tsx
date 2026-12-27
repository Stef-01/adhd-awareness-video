import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { Kid } from "../graphics/Kid";
import { smooth } from "../graphics/motion";

const SEATS = Array.from({ length: 24 }, (_, i) => ({
  i,
  x: 150 + (i % 6) * 156,
  y: 1130 + Math.floor(i / 6) * 180,
  flagged: i === 9 || i === 16,
}));

export const Classroom: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Classroom scene" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {SEATS.map((seat) => {
          const pop = smooth((frame - (26 + seat.i * 1.6)) / 14);
          const halo = seat.flagged ? smooth((frame - 92) / 18) : 0;
          const wig = seat.flagged
            ? Math.sin(frame * 0.3 + seat.i) * smooth((frame - 92) / 26)
            : 0;
          return (
            <g
              key={seat.i}
              transform={`translate(${seat.x} ${seat.y}) scale(${0.62 * pop})`}
              opacity={pop}
            >
              {seat.flagged ? (
                <circle cx={0} cy={-6} r={112 * halo} fill="#9660D8" />
              ) : null}
              <g transform={`translate(${wig * 5} ${-Math.abs(wig) * 9})`}>
                <Kid
                  color="#2B193D"
                  armL={20 + wig * 36}
                  armR={-20 - wig * 36}
                  legL={7 - wig * 16}
                  legR={-7 + wig * 16}
                  headTilt={wig * 8}
                  lean={wig * 4}
                />
              </g>
            </g>
          );
        })}
      </svg>

      <Interactive.Div
        name="Eyebrow"
        style={{
          position: "absolute",
          left: 90,
          top: 300,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 5,
          textTransform: "uppercase",
          color: "#2B193D",
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        An average Aussie classroom
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 380,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 116,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: interpolate(frame, [8, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [8, 38], ["0px 34px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        24 kids. One or two have ADHD.
      </Interactive.Div>

      <Interactive.Div
        name="Source"
        style={{
          position: "absolute",
          left: 90,
          top: 776,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 34,
          lineHeight: 1.35,
          color: "#2B193D",
          opacity: interpolate(frame, [96, 116], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        7.4% of Australians aged 4&ndash;17 &mdash; Young Minds Matter, the
        Australian Child &amp; Adolescent Survey of Mental Health
      </Interactive.Div>
    </AbsoluteFill>
  );
};
