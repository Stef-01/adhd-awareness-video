import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

/**
 * Scene one. Not a map — a distribution. Clinics pile up at one end of the
 * country and thin out to nothing across the rest of it. Drawing an actual
 * coastline invited a shape nobody recognised; the histogram makes the same
 * claim and cannot be misread.
 */
const TheMap: React.FC = () => {
  const frame = useReelFrame();
  const BASE = 1520;
  const X0 = 120;
  const X1 = 960;
  // Twelve bands, west to east. The tail on the right is the capital cities.
  const density = [0, 0, 1, 0, 2, 1, 0, 3, 6, 14, 22, 17];
  const bw = (X1 - X0) / density.length;

  return (
    <AbsoluteFill name="The map" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={X0} y1={BASE} x2={X1} y2={BASE} stroke="#2B193D" strokeWidth={7} />

        {density.map((n, i) => {
          const on = smooth((frame - 22 - i * 9) / 26);
          const x = X0 + i * bw;
          return (
            <g key={i}>
              {Array.from({ length: n }, (_, k) => (
                <circle
                  key={k}
                  cx={x + bw / 2}
                  cy={BASE - 22 - k * 26}
                  r={10}
                  fill="#9660D8"
                  opacity={smooth((frame - 22 - i * 9 - k * 2) / 22)}
                />
              ))}
              {n === 0 ? (
                <line
                  x1={x + 10}
                  y1={BASE - 22}
                  x2={x + bw - 10}
                  y2={BASE - 22}
                  stroke="#7137B4"
                  strokeWidth={5}
                  strokeDasharray="10 10"
                  opacity={on * 0.7}
                />
              ) : null}
            </g>
          );
        })}

        {/* The empty stretch, called what it is */}
        <text
          x={X0 + bw * 1.5}
          y={BASE - 96}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={36}
          fill="#7137B4"
          opacity={smooth((frame - 108) / 28)}
        >
          nobody
        </text>

        <text
          x={X0}
          y={BASE + 62}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#4F3076"
          opacity={smooth((frame - 40) / 24)}
        >
          regional and remote
        </text>
        <text
          x={X1}
          y={BASE + 62}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#4F3076"
          opacity={smooth((frame - 56) / 24)}
        >
          the capitals
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 244,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        In some towns there is nobody at all.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 596,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#4F3076",
          opacity: IN(frame, 96, 26),
        }}
      >
        Fragmentation is not evenly distributed. Regional and remote wear it
        hardest.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const OPTIONS = [
  { label: "telehealth clinic", ok: true },
  { label: "telehealth clinic", ok: false },
  { label: "telehealth clinic", ok: true },
  { label: "telehealth clinic", ok: false },
  { label: "telehealth clinic", ok: false },
];

/**
 * Scene two. Five identical-looking options. The tick and cross only arrive
 * late, because from the outside you genuinely cannot tell them apart.
 */
const CannotTell: React.FC = () => {
  const frame = useReelFrame();
  const reveal = smooth((frame - 92) / 34);

  return (
    <AbsoluteFill name="Cannot tell" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {OPTIONS.map((o, i) => {
          const y = 1150 + i * 116;
          return (
            <g key={i} opacity={smooth((frame - 18 - i * 12) / 24)}>
              <rect
                x={150}
                y={y}
                width={780}
                height={92}
                rx={16}
                fill="#3C2854"
                stroke={reveal > 0.4 && o.ok ? "#D4BCFF" : "#47325C"}
                strokeWidth={4}
              />
              <rect x={186} y={y + 26} width={40} height={40} rx={20} fill="#47325C" />
              <text
                x={252}
                y={y + 60}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={38}
                fill="#8F829A"
              >
                {o.label}
              </text>
              <text
                x={882}
                y={y + 62}
                textAnchor="end"
                fontFamily={grotesk}
                fontWeight={800}
                fontSize={46}
                fill={o.ok ? "#D4BCFF" : "#7137B4"}
                opacity={reveal}
              >
                {o.ok ? "✓" : "?"}
              </text>
            </g>
          );
        })}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 94,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Telehealth exists. Telling them apart does not.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#FFF0B5",
          opacity: IN(frame, 116, 26),
        }}
      >
        From a search page they all look identical.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. Why the list exists. */
const ThatIsWhat: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="That is what it is for"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 38,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 102,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Your postcode should not decide this.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.16,
          color: "#4F3076",
          opacity: IN(frame, 34, 24),
          translate: interpolate(frame, [34, 66], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        It is exactly what the list is for.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const V02Postcode: React.FC = () => (
  <AbsoluteFill
    name="V02 Postcode should not decide"
    style={{ backgroundColor: "#FFF0B5" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={162} name="The map">
        <TheMap />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={166} name="Cannot tell">
        <CannotTell />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="That is what it is for">
        <ThatIsWhat />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="V02"
          line="Distance should not be a diagnosis barrier."
          signature="Check the list before you check the map."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
