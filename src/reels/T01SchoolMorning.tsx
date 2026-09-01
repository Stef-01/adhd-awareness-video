import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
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

const LANES = ["permission slip", "lunchboxes", "the uniform", "the appointment"];
const NECK_Y = 1520;

/** Scene one. Four lanes, all aimed at the same narrow opening. */
const FourLanes: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Four lanes" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The funnel walls */}
        <path
          d={`M 110 1180 L 476 ${NECK_Y} M 970 1180 L 604 ${NECK_Y}`}
          stroke="#35342E"
          strokeWidth={8}
          strokeLinecap="round"
          opacity={smooth((frame - 8) / 24)}
        />

        {LANES.map((label, i) => {
          const startX = 168 + i * 208;
          const t = smooth((frame - 26 - i * 16) / 66);
          // They queue at the neck rather than stacking on one point, so you
          // can still see four separate things waiting on one brain.
          const endX = 436 + (i % 2) * 220;
          const endY = NECK_Y - 46 - Math.floor(i / 2) * 70;
          const x = startX + (endX - startX) * t;
          const y = 1180 + (endY - 1180) * t;
          return (
            <g key={label} opacity={smooth((frame - 22 - i * 16) / 22)}>
              <g transform={`translate(${x} ${y})`}>
                <rect x={-105} y={-30} width={210} height={60} rx={12} fill="#E9D6B4" />
                <text
                  x={0}
                  y={9}
                  textAnchor="middle"
                  fontFamily={grotesk}
                  fontWeight={600}
                  fontSize={24}
                  fill="#191A17"
                >
                  {label}
                </text>
              </g>
            </g>
          );
        })}

        {/* The one brain everything has to pass through */}
        <g transform={`translate(540 ${NECK_Y + 150}) scale(2.2)`} opacity={smooth((frame - 40) / 26)}>
          <Adult color="#E0A458" armL={16} armR={-16} legL={6} legR={-6} />
        </g>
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
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Nothing exposes executive function like a school morning.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene two. It jams. Not dramatically — it just stops moving. */
const TheJam: React.FC = () => {
  const frame = useReelFrame();
  const pile = smooth((frame - 30) / 60);

  return (
    <AbsoluteFill name="The jam" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <path
          d={`M 110 1180 L 476 ${NECK_Y} M 970 1180 L 604 ${NECK_Y}`}
          stroke="#8A5A16"
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* Everything stacked at the neck, nudging and going nowhere */}
        {LANES.concat(LANES).map((label, i) => {
          const row = Math.floor(i / 2);
          const col = i % 2;
          const jitter = Math.sin(frame * 0.3 + i) * 3 * pile;
          return (
            <g
              key={`${label}-${i}`}
              transform={`translate(${436 + col * 220 + jitter} ${NECK_Y - 78 - row * 74})`}
              opacity={smooth((frame - 20 - i * 8) / 22)}
            >
              <rect x={-104} y={-28} width={208} height={56} rx={11} fill="#FBFAF7" stroke="#B0632C" strokeWidth={3} />
              <text
                x={0}
                y={8}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={24}
                fill="#6D3F1F"
              >
                {label}
              </text>
            </g>
          );
        })}

        <g transform={`translate(540 ${NECK_Y + 150}) scale(2.2)`}>
          <Adult
            color="#191A17"
            armL={-4}
            armR={4}
            legL={5}
            legR={-5}
            headTilt={-8}
          />
        </g>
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
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Four people&rsquo;s admin. One brain.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: IN(frame, 92, 26),
        }}
      >
        The one that cannot reliably hold its own.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The reframe, aimed squarely at the guilt. */
const HardMode: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Hard mode"
      style={{
        backgroundColor: "#B0632C",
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
          fontSize: 100,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        You are not failing at parenting.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.16,
          color: "#FBFAF7",
          opacity: IN(frame, 32, 24),
          translate: interpolate(frame, [32, 64], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You are doing it on hard mode without knowing.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const T01SchoolMorning: React.FC = () => (
  <AbsoluteFill
    name="T01 Parenting with an undiagnosed brain"
    style={{ backgroundColor: "#191A17" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={166} name="Four lanes">
        <FourLanes />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={158} name="The jam">
        <TheJam />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="Hard mode">
        <HardMode />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="T01"
          line="A lot of parents find out because the mornings stopped working."
          signature="That is a reason to ask, not a reason to try harder."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
