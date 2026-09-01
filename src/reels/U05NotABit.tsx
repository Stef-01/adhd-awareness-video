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

const DROP_AT = 82;
const CLOSE_AT = 96;
const EXTEND_AT = 148;

/**
 * U05 — sentence surgery.
 *
 * The brief's animation: "a bit" is physically pulled out of the sentence and
 * dropped out of frame, the remaining words close the gap — and then the
 * sentence keeps building rather than stopping. It ends longer than it started,
 * which is the bit nobody expects.
 */
const TheSentence: React.FC = () => {
  const frame = useReelFrame();

  // "a bit" falls away, then everything to its right slides left to close up.
  const drop = smooth((frame - DROP_AT) / 18);
  const close = smooth((frame - CLOSE_AT) / 22);
  const GAP = 250; // width of "a bit " plus its trailing space at this size
  const AFTER = 190; // where "a bit" starts — clear of "I'm" at 104px/800
  const extend = smooth((frame - EXTEND_AT) / 30);

  const wordStyle: React.CSSProperties = {
    fontFamily: grotesk,
    fontWeight: 800,
    fontSize: 104,
    lineHeight: 1.06,
    letterSpacing: -4,
    color: T.ink,
    whiteSpace: "nowrap",
  };

  return (
    <AbsoluteFill name="The sentence" style={{ backgroundColor: T.stone }}>
      <div style={{ position: "absolute", left: 90, top: 780, height: 400 }}>
        <div style={{ position: "relative", height: 130 }}>
          <div style={{ ...wordStyle, position: "absolute", left: 0, opacity: IN(frame, 0, 18) }}>
            I&rsquo;m
          </div>
          {/* The two words that leave. */}
          <div
            style={{
              ...wordStyle,
              position: "absolute",
              left: AFTER,
              color: T.ember,
              opacity: IN(frame, 0, 18) * (1 - drop),
              translate: `0px ${drop * 190}px`,
            }}
          >
            a bit
          </div>
          {/* Everything after them slides left into the gap. */}
          <div
            style={{
              ...wordStyle,
              position: "absolute",
              left: AFTER + GAP,
              opacity: IN(frame, 0, 18),
              translate: `${-close * GAP}px 0px`,
            }}
          >
            ADHD.
          </div>
        </div>

        {/* Then it does not stop. It keeps going. */}
        <div
          style={{
            ...wordStyle,
            fontSize: 62,
            fontWeight: 700,
            letterSpacing: -2,
            color: T.ember,
            whiteSpace: "normal",
            maxWidth: 830,
            marginTop: 26,
            opacity: extend,
            translate: `0px ${(1 - extend) * 22}px`,
          }}
        >
          It has a name, and there is a pathway.
        </div>
      </div>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 94,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You are not &ldquo;a bit&rdquo; anything.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 560,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 48,
          lineHeight: 1.26,
          color: T.muted,
          opacity: IN(frame, 118, 24),
        }}
      >
        Diminutives are how this stayed invisible for thirty years.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The instruction. */
const SayIt: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Say it"
      style={{
        backgroundColor: T.blueDeep,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 34,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 118,
          lineHeight: 0.96,
          letterSpacing: -5,
          color: T.paper,
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.91, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Say the whole sentence.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.18,
          color: T.tint,
          opacity: IN(frame, 32, 22),
        }}
      >
        It gets cheaper every time it is used for a preference.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const U05NotABit: React.FC = () => (
  <AbsoluteFill name="U05 Not a bit anything" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={196} name="The sentence">
        <TheSentence />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="Say it">
        <SayIt />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="U05"
          line="A whole person, with a condition that has a name."
          signature="Not a personality quirk with a hashtag."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
