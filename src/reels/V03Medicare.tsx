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

// The slate marks V03 as the highest-maintenance reel in the deck and requires a
// visible review date on the face of it. Bump this string and re-render whenever
// the schedule moves; nothing else in the reel states a dollar figure, which is
// deliberate — figures date faster than the structure does.
const REVIEWED = "Reviewed August 2026";

const INSIDE = ["a GP consult", "a mental health treatment plan"];
const OUTSIDE = ["the specialist assessment"];

/** Scene one. Two columns. What sits in the system, and what mostly does not. */
const TwoColumns: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Two columns" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text
          x={140}
          y={1156}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill="#8A5A16"
          opacity={smooth((frame - 10) / 24)}
        >
          inside the system
        </text>
        {INSIDE.map((t, i) => (
          <g key={t} opacity={smooth((frame - 24 - i * 20) / 26)}>
            <rect
              x={140}
              y={1190 + i * 108}
              width={800}
              height={88}
              rx={16}
              fill="#FBFAF7"
              stroke="#8A5A16"
              strokeWidth={4}
            />
            <text
              x={176}
              y={1246 + i * 108}
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={42}
              fill="#191A17"
            >
              {t}
            </text>
          </g>
        ))}

        <text
          x={140}
          y={1470}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill="#B0632C"
          opacity={smooth((frame - 66) / 24)}
        >
          usually largely out of pocket
        </text>
        {OUTSIDE.map((t, i) => (
          <g key={t} opacity={smooth((frame - 80 - i * 20) / 26)}>
            <rect
              x={140}
              y={1504 + i * 108}
              width={800}
              height={88}
              rx={16}
              fill="none"
              stroke="#B0632C"
              strokeWidth={4}
              strokeDasharray="16 12"
            />
            <text
              x={176}
              y={1560 + i * 108}
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={42}
              fill="#6D3F1F"
            >
              {t}
            </text>
          </g>
        ))}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 240,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 90,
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
        Medicare will not cover all of it.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.14,
          color: "#B0632C",
          opacity: IN(frame, 90, 26),
        }}
      >
        Here is roughly what it does.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. The gap, drawn as a gap rather than a number — the shape of the
 * bill is stable, the figures are not.
 */
const TheGap: React.FC = () => {
  const frame = useReelFrame();
  const open = smooth((frame - 34) / 54);
  const LEFT = 150;
  const FULL = 780;
  const covered = FULL * 0.22;

  return (
    <AbsoluteFill name="The gap" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={LEFT} y={1240} width={FULL} height={104} rx={18} fill="#24251F" />
        <rect
          x={LEFT}
          y={1240}
          width={covered * open}
          height={104}
          rx={18}
          fill="#E0A458"
        />
        <text
          x={LEFT}
          y={1210}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={34}
          fill="#E0A458"
          opacity={open}
        >
          rebate
        </text>
        <text
          x={LEFT + FULL}
          y={1210}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={34}
          fill="#898781"
          opacity={smooth((frame - 68) / 26)}
        >
          the gap
        </text>
        <text
          x={LEFT + FULL}
          y={1424}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#898781"
          opacity={smooth((frame - 88) / 26)}
        >
          varies by clinician, by state, and by year
        </text>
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
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        The rebate is real. So is the gap.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: IN(frame, 104, 26),
        }}
      >
        Nobody can quote you a figure that stays true.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The one instruction that never goes out of date. */
const AskForTheNumber: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Ask for the number"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 36,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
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
        Ask for the number before you book.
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
        Every time. It is a fair question and they expect it.
      </Interactive.Div>

      {/* Required by the slate: this reel states its own shelf life. */}
      <Interactive.Div
        name="Reviewed"
        style={{
          marginTop: 12,
          fontFamily: grotesk,
          fontWeight: 600,
          fontSize: 32,
          letterSpacing: 1,
          color: "#191A17",
          opacity: IN(frame, 62, 24),
        }}
      >
        {REVIEWED.toUpperCase()}
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const V03Medicare: React.FC = () => (
  <AbsoluteFill
    name="V03 What Medicare actually does"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={166} name="Two columns">
        <TwoColumns />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={162} name="The gap">
        <TheGap />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={130} name="Ask for the number">
        <AskForTheNumber />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="V03"
          line="Know the number before you are in the room."
          signature="Every clinic on the list will tell you theirs."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
