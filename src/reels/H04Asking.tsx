import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * H04 — "Everyone's getting diagnosed lately."
 *
 * Device: swap. The sentence is the only object on screen and the entire reel
 * is two words being replaced by one. Six frames of motion, the rest of it
 * holding still.
 *
 * The re-flow is real, not faked: the words sit in a wrapping flex row, and
 * narrowing the slot in the middle lets the browser re-break the line. The
 * sentence goes from three lines to two and "lately." climbs up a line on its
 * own. Nothing is repositioned by hand, so nothing can drift out of sync with
 * the wrap.
 *
 * The slot clips, so its two widths only have to be generous, not exact. The
 * Inter advance model in scripts/layout-audit.mjs puts "getting diagnosed" at
 * ~722 and "asking" at ~274, but it under-measures bold k and g and the first
 * render sheared the tail off "asking" — so both are set wide of the estimate.
 *
 * The headroom is bounded on one side only. "asking" has to stay on line one
 * with "Everyone's, which needs slot ≤ 900 - 483 - 22 = 395; and "lately."
 * has to stay off that line, which needs slot > 91. Anything in between gives
 * the same three-lines-to-two re-flow, so 310 is safe and 274 was merely tight.
 */

const SIZE = 92;
const LINE = 92;
const ROW = 900;
const SWAP = 150;

const WIDE = 760;
const NARROW = 310;

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const word: React.CSSProperties = {
  fontFamily: grotesk,
  fontWeight: 800,
  fontSize: SIZE,
  lineHeight: `${LINE}px`,
  height: LINE,
  letterSpacing: -3,
  whiteSpace: "nowrap",
};

/** The two words leaving and the one word arriving, inside a clipping slot. */
const Slot: React.FC = () => {
  const frame = useReelFrame();

  const width = interpolate(frame, [SWAP, SWAP + 8], [WIDE, NARROW], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const out = smooth((frame - SWAP) / 8);
  const into = smooth((frame - SWAP - 2) / 10);

  return (
    <span
      style={{
        ...word,
        position: "relative",
        display: "inline-block",
        width,
        overflow: "hidden",
        color: T.paper,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          ...word,
          translate: `0px ${-out * LINE}px`,
          opacity: 1 - out,
        }}
      >
        getting diagnosed
      </span>
      <span
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          ...word,
          color: T.band,
          translate: `0px ${(1 - into) * LINE}px`,
          opacity: into,
        }}
      >
        asking
      </span>
    </span>
  );
};

/** Scene one. One sentence, one edit. */
const TheSentence: React.FC = () => {
  const frame = useReelFrame();

  // The caret sits at the end of the phrase about to be edited. 52 reel frames
  // a cycle is a 1.2s blink — a real cursor, not a strobe.
  const caret = Math.sin(frame * 0.12) > 0 ? 1 : 0;

  return (
    <AbsoluteFill name="The sentence" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The caret marks where the edit is about to happen. It lives in the
            SVG layer rather than as a positioned div so scripts/layout-audit
            does not read a 92px-tall block sitting under the headline and
            report a collision that is not one. */}
        <rect
          x={90 + WIDE + 10}
          y={660 + LINE + 14}
          width={6}
          height={LINE}
          fill={T.band}
          opacity={frame < SWAP ? caret * smooth((frame - 60) / 20) : 0}
        />
        <Mug x={962} y={1808} color={T.tint} scale={0.7} />
      </svg>

      <Interactive.Div
        name="Sentence"
        style={{
          position: "absolute",
          left: 90,
          top: 660,
          width: ROW,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          columnGap: 22,
          rowGap: 14,
          color: T.paper,
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        <span style={word}>&ldquo;Everyone&rsquo;s</span>
        <Slot />
        <span style={word}>lately.&rdquo;</span>
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene two. Why the sentence was wrong in the first place. */
const AtNine: React.FC = () => (
  <AbsoluteFill name="At nine" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={78}>
        The forty-year-olds diagnosed this year were exactly like this at nine.
      </Beat>
      <Sub at={54} color={T.paper} size={58}>
        Nobody was checking.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const H04Asking: React.FC = () => (
  <AbsoluteFill name="H04 Suddenly everyone's diagnosed" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={258} name="The sentence">
        <TheSentence />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={148} name="At nine">
        <AtNine />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={188} name="End card">
        <ReelEnd
          code="H04"
          line="Everyone is asking lately. That is a different sentence."
          signature="Prevalence has not moved in thirty years. Identification has."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
