import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y06 — twenty minutes buys you thirty.
 *
 * One bar. It fills left to right across the walk, and the instant it completes
 * it inverts and drains right to left — same object, same pixels, opposite
 * direction. The two halves never run at once, so the reel can only be read as
 * a sequence: first you spend twenty minutes, then you have thirty.
 *
 * THE DRAIN IS FASTER THAN THE FILL and that is not a pacing choice, it is the
 * finding. Twenty minutes of walking buys about thirty minutes of window, and a
 * window that drains at the speed it filled would say the effect lasts as long
 * as the effort, which is not what the trials show.
 *
 * THE COLOUR FLIPS ON THE INVERSION FRAME. Without it, a bar retreating from
 * the right is visually identical to the fill running backwards, and the turn —
 * which the brief puts at exactly one frame — disappears.
 *
 * ⚕ Clinical sign-off before publishing.
 *
 * DO NOT SAY, from the slate: that exercise is an alternative to treatment. The
 * end card says the opposite, and carries the two figures that stop this being
 * a fitness reel — in children the same acute effect is 0.17, and yoga
 * specifically came out at 0.01.
 *
 * FOR THE CAPTION: nearly all outcomes here are lab tasks, not "did the tax
 * return get done". And telling someone with an initiation problem to exercise
 * before the thing they cannot initiate is a real chicken-and-egg. We know.
 */

const BAR = { x: 110, y: 1380, w: 860, h: 104 };
const FILL_AT = 60;
const FILL_OVER = 180;
const DRAIN_AT = FILL_AT + FILL_OVER;
const DRAIN_OVER = 100;

const mmss = (secs: number) => {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

const TheBar: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);
  const filling = frame < DRAIN_AT;
  const f = Math.min(1, Math.max(0, (frame - FILL_AT) / FILL_OVER));
  const d = Math.min(1, Math.max(0, (frame - DRAIN_AT) / DRAIN_OVER));
  const w = filling ? BAR.w * f : BAR.w * (1 - d);

  return (
    <AbsoluteFill name="The bar" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <text
            x={540}
            y={1230}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={24}
            letterSpacing={6}
            fill={T.muted}
          >
            {filling ? "WALKING" : "THE WINDOW IT BOUGHT"}
          </text>
          <text
            x={540}
            y={1340}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={104}
            fill={filling ? T.ember : T.ink}
          >
            {filling ? mmss(f * 20 * 60) : mmss((1 - d) * 30 * 60)}
          </text>

          <rect x={BAR.x} y={BAR.y} width={BAR.w} height={BAR.h} rx={16} fill={T.line} />
          <rect
            x={BAR.x}
            y={BAR.y}
            width={w}
            height={BAR.h}
            rx={16}
            fill={filling ? T.ember : T.ink}
          />

          <text
            x={BAR.x}
            y={BAR.y + BAR.h + 56}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={28}
            fill={T.muted}
          >
            {filling ? "twenty minutes" : "thirty minutes"}
          </text>
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={80}>
          Twenty minutes of walking buys you about half an hour of better brain.
        </Beat>
        <Sub at={300} color={T.bronze}>
          One bout of exercise. Inhibitory control g = 0.55 in adults with ADHD.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const BeforeNotInstead: React.FC = () => (
  <AbsoluteFill name="Before, not instead" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Do it before the hard thing, not instead of it.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Brisk enough to talk but not sing. Sixteen to thirty-five minutes, then
        sit down within ten.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y06TwentyMinutes: React.FC = () => (
  <AbsoluteFill name="Y06 Twenty minutes buys you thirty" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={280} name="The bar">
        <TheBar />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Before, not instead">
        <BeforeNotInstead />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y06"
          line="It is a pre-load, not a lifestyle."
          signature="In children the same acute effect is only 0.17. Yoga came out at 0.01. And none of this is an alternative to treatment."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
