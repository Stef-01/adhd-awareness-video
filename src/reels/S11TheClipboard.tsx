import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

// Only two of these survive a blinded assessor. The order is the order they go
// out in, left to right, so the two that stay are the last to be reached.
const ROWS = [
  { label: "behavioural training", d: "0.40", survives: false },
  { label: "cognitive training", d: "0.64", survives: false },
  { label: "neurofeedback", d: "0.59", survives: false },
  { label: "restricted elimination diet", d: "0.51", survives: false },
  { label: "free fatty acids", d: "0.16", survives: true },
  { label: "food colour exclusion", d: "0.42", survives: true },
];

const TICK_AT = 96;
const OUT_START = 118;
const OUT_STEP = 12;

/**
 * S11 — the blinding gap.
 *
 * The brief's animation: a results table renders with green significance dots,
 * a checkbox at the top ticks itself, and the dots then extinguish left to
 * right at four-frame intervals. Two stay lit and the frame pushes in on them.
 */
const TheTable: React.FC = () => {
  const frame = useReelFrame();
  const ticked = frame >= TICK_AT;
  // A slow push-in on the two survivors once the rest have gone.
  const push = 1 + smooth((frame - 210) / 40) * 0.045;

  return (
    <AbsoluteFill name="The table" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(540 1400) scale(${push}) translate(-540 -1400)`}>
          {/* The blinding checkbox, at the head of the table. */}
          <g opacity={IN(frame, 20, 22)}>
            <rect
              x={132}
              y={1058}
              width={44}
              height={44}
              rx={8}
              fill="none"
              stroke={T.grey}
              strokeWidth={5}
            />
            {ticked ? (
              <path
                d="M 142 1080 L 154 1093 L 168 1066"
                stroke={T.band}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity={smooth((frame - TICK_AT) / 8)}
              />
            ) : null}
            <text
              x={200}
              y={1092}
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={38}
              fill={ticked ? T.band : T.grey}
            >
              assessor blinded
            </text>
          </g>

          {ROWS.map((r, i) => {
            const y = 1170 + i * 96;
            const on = smooth((frame - 30 - i * 10) / 22);
            // Each dot goes out in turn; the two survivors are simply skipped.
            const outAt = OUT_START + i * OUT_STEP;
            const lit = r.survives ? 1 : 1 - smooth((frame - outAt) / 10);
            return (
              <g key={r.label} opacity={on}>
                <circle
                  cx={158}
                  cy={y}
                  r={17 * Math.max(0.001, lit)}
                  fill={r.survives && ticked ? T.band : T.tint}
                />
                <text
                  x={210}
                  y={y + 14}
                  fontFamily={grotesk}
                  fontWeight={600}
                  fontSize={40}
                  fill={T.paper}
                  opacity={0.35 + lit * 0.65}
                >
                  {r.label}
                </text>
                <text
                  x={950}
                  y={y + 14}
                  textAnchor="end"
                  fontFamily={grotesk}
                  fontWeight={700}
                  fontSize={40}
                  fill={T.grey}
                  opacity={0.3 + lit * 0.7}
                >
                  {r.d}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 90,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Half of what works for ADHD stops working when the rater doesn&rsquo;t
        know.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.16,
          color: T.band,
          opacity: IN(frame, 214, 26),
        }}
      >
        Two survived. Out of fifty-four trials.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The transferable skill, which is bigger than ADHD. */
const WhoWasHolding: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Who was holding it"
      style={{
        backgroundColor: T.stone,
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
        name="Setup"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.18,
          color: T.muted,
          opacity: IN(frame, 0, 18),
        }}
      >
        The treatments did not change.
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: T.ink,
          opacity: IN(frame, 26, 20),
          scale: interpolate(frame, [26, 60], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Only who was holding the clipboard.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const S11TheClipboard: React.FC = () => (
  <AbsoluteFill name="S11 Who was holding the clipboard" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={214} name="The table">
        <TheTable />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={124} name="Who was holding it">
        <WhoWasHolding />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="S11"
          line="Ask who scored it, before you ask whether it worked."
          signature="It is the most useful question in health, and almost nobody asks it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
