import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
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

/**
 * S04 — the theta/beta ratio, dying in public.
 *
 * The brief's animation: one number, and its point size scales with its own
 * value, so the effect size shrinks physically as well as numerically. It is
 * the whole reel — no chart, no brain, no second idea.
 */
// Times are in reel frames (authored frames x SPEED), spread across the scene so
// the number is still dying at the end of it rather than four seconds early.
const STEPS = [
  { year: "2006", v: 3.08, at: 30 },
  { year: "2013", v: 0.75, at: 140 },
  { year: "2025", v: 0.2, at: 250 },
  { year: "2026", v: 0.0, at: 340 },
];
const ROLL = 30;

// Point size is proportional to the value, floored so 0.2 is still legible and
// capped so 3.08 fits the frame. The last step runs it to nothing.
const sizeFor = (v: number) => 46 + Math.min(v, 3.2) * 118;

const TheNumber: React.FC = () => {
  const frame = useReelFrame();

  // The year label switches on its step; the digits roll into the new value over
  // ROLL frames starting at that step, not before it.
  let i = 0;
  for (let k = 0; k < STEPS.length; k++) if (frame >= STEPS[k].at) i = k;
  const cur = STEPS[i];
  const prev = STEPS[Math.max(i - 1, 0)];
  const t = i === 0 ? 1 : smooth((frame - cur.at) / ROLL);
  const value = prev.v + (cur.v - prev.v) * t;

  // The last step scales the glyph away entirely while the year keeps ticking.
  const dying = smooth((frame - STEPS[3].at) / 24);
  const size = sizeFor(value) * (1 - dying);
  const shown = value < 0.05 ? "" : value.toFixed(2);

  return (
    <AbsoluteFill name="The number" style={{ backgroundColor: T.ink }}>
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Interactive.Div
          name="Effect size"
          style={{
            fontFamily: slab,
            fontWeight: 700,
            fontSize: Math.max(1, size),
            lineHeight: 1,
            color: T.tint,
            opacity: IN(frame, 20, 16),
          }}
        >
          {shown}
        </Interactive.Div>
      </AbsoluteFill>

      {/* The year keeps counting after the number has gone. */}
      <Interactive.Div
        name="Year"
        style={{
          position: "absolute",
          right: 90,
          bottom: 300,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          letterSpacing: 2,
          color: T.band,
          opacity: IN(frame, 24, 16),
        }}
      >
        {cur.year}
      </Interactive.Div>

      <Interactive.Div
        name="Label"
        style={{
          position: "absolute",
          left: 90,
          bottom: 300,
          maxWidth: 560,
          fontFamily: grotesk,
          fontWeight: 600,
          fontSize: 34,
          lineHeight: 1.24,
          color: T.grey,
          opacity: IN(frame, 34, 22),
        }}
      >
        theta/beta ratio — the test that was going to diagnose ADHD
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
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
        There is no brain scan for ADHD. Watch one die.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The empty screen the brief asks for, then the line. */
const Nothing: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Nothing"
      style={{
        backgroundColor: T.ink,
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
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: T.paper,
          // 45 frames of genuinely empty screen before anything arrives.
          opacity: IN(frame, 45, 22),
        }}
      >
        576 ways of analysing it. No effect at all.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.16,
          color: T.band,
          opacity: IN(frame, 76, 22),
        }}
      >
        Anyone selling you a brain map is selling you a picture.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const S04Evaporated: React.FC = () => (
  <AbsoluteFill name="S04 The biomarker that evaporated" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={268} name="The number">
        <TheNumber />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Nothing">
        <Nothing />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="S04"
          line="Diagnosis is a clinical assessment. It always was."
          signature="Ask what the device is cleared for. The answer is usually not what you think."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
