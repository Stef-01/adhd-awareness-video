import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y03 — fix the other end of the night.
 *
 * A twenty-four hour dial with three hands. Wake, ninety minutes later the same
 * person's actual body clock, and — at the bottom, greyed, never touched — the
 * bedtime everyone spends fifteen years trying to move. A pin drops onto the
 * wake hand and locks it. The body hand then creeps toward the pin and stops
 * short of it, because that is what actually happens.
 *
 * IT IS A 24-HOUR DIAL, NOT A CLOCK FACE. On a twelve-hour dial ninety minutes
 * is 45° and reads as an enormous gap, which oversells the finding; on a
 * twenty-four hour dial it is 22.5°, which is what ninety minutes out of a day
 * actually looks like. Midnight is rotated to the bottom so that bedtime sits
 * at the bottom of the dial, where the brief wants it and where it can be seen
 * not moving.
 *
 * THE BODY HAND NEVER ARRIVES. It stops about four degrees short and holds
 * there for the rest of the shot. Landing it on the pin would say the clock
 * fully resets, and the trials do not say that — in the best one the clock
 * moved and actual sleep times did not, and everything reverted within two
 * weeks of stopping.
 *
 * ⚕ Clinical sign-off before publishing.
 *
 * DO NOT SAY, from the slate: any melatonin dose or timing. Melatonin appears
 * once, as the thing the ninety minutes was *measured* by — dim-light melatonin
 * onset — and nowhere as something to take.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const C = { x: 540, y: 1400 };
const R = 360;
/**
 * Different lengths, and not for decoration. Both hands finish nine degrees
 * apart, so tags set at the same radius collide on the last third of the shot.
 * Staggering the tips staggers the tags too — and the longer hand being the
 * out-of-place one is the right way round.
 */
const WAKE_LEN = 250;
const BODY_LEN = 320;
const BED_LEN = 220;

/** Midnight at the bottom, so bedtime sits where the brief wants it. */
const ang = (h: number) => (h / 24) * 360 + 180;
const WAKE = ang(7);
const BODY_FROM = ang(8.5);
const BODY_TO = ang(7.6);
const BED = ang(23);

const PIN_AT = 120;
const PIN_OVER = 12;
const CREEP_AT = 150;
const CREEP_OVER = 60;

const rad = (a: number) => ((a - 90) * Math.PI) / 180;
const tip = (a: number, len: number) => ({
  x: C.x + Math.cos(rad(a)) * len,
  y: C.y + Math.sin(rad(a)) * len,
});

const Hand: React.FC<{ a: number; len: number; color: string; w?: number }> = ({
  a,
  len,
  color,
  w = 14,
}) => (
  <g transform={`rotate(${a} ${C.x} ${C.y})`}>
    <rect x={C.x - w / 2} y={C.y - len} width={w} height={len} rx={w / 2} fill={color} />
  </g>
);

const Tag: React.FC<{ a: number; len: number; text: string; color: string }> = ({
  a,
  len,
  text,
  color,
}) => {
  const p = tip(a, len);
  return (
    <text
      x={p.x}
      y={p.y}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={700}
      fontSize={30}
      fill={color}
    >
      {text}
    </text>
  );
};

const TheDial: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const drop = interpolate(frame, [PIN_AT, PIN_AT + PIN_OVER], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const body = interpolate(frame, [CREEP_AT, CREEP_AT + CREEP_OVER], [BODY_FROM, BODY_TO], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const pinned = tip(WAKE, WAKE_LEN);

  return (
    <AbsoluteFill name="The dial" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <circle cx={C.x} cy={C.y} r={R} fill={T.paper} stroke={T.line} strokeWidth={6} />
          {Array.from({ length: 24 }, (_, i) => {
            const major = i % 6 === 0;
            const a = ang(i);
            const o = tip(a, R - (major ? 34 : 18));
            const p = tip(a, R - 6);
            return (
              <line
                key={i}
                x1={o.x}
                y1={o.y}
                x2={p.x}
                y2={p.y}
                stroke={major ? T.slate : T.line}
                strokeWidth={major ? 6 : 3}
              />
            );
          })}

          {/* The thing everyone tries to move, not moving. */}
          <Hand a={BED} len={BED_LEN} color={T.axis} w={12} />
          <Tag a={BED} len={BED_LEN + 62} text="bedtime" color={T.grey} />

          <Hand a={WAKE} len={WAKE_LEN} color={T.ink} />
          <Hand a={body} len={BODY_LEN} color={T.ember} />
          <circle cx={C.x} cy={C.y} r={17} fill={T.ink} />

          <Tag a={WAKE} len={WAKE_LEN + 62} text="wake" color={T.ink} />
          {/* Tracks the hand, so you can see which one is moving. */}
          <Tag a={body} len={BODY_LEN + 68} text="your body" color={T.ember} />
        </g>

        {/* A hard stop. It drops, it lands, it does not give. */}
        <g opacity={up * (frame >= PIN_AT ? 1 : 0)}>
          <circle cx={pinned.x} cy={pinned.y - drop * 340} r={23} fill={T.bronze} />
          <circle cx={pinned.x} cy={pinned.y - drop * 340} r={8} fill={T.paper} />
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink}>Stop trying to fall asleep earlier.</Beat>
        <Sub at={300} color={T.bronze}>
          A large share of adults with ADHD are on a clock running about ninety
          minutes late. Measured, not self-reported.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const TheOtherEnd: React.FC = () => (
  <AbsoluteFill name="The other end" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        What moves the clock is wake time and morning light. Bedtime does not.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Same wake time seven days a week, and twenty minutes outside within half
        an hour of getting up.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y03OtherEndOfNight: React.FC = () => (
  <AbsoluteFill name="Y03 Fix the other end of the night" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="The dial">
        <TheDial />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The other end">
        <TheOtherEnd />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y03"
          line="An overcast morning is about 10,000 lux. A bright indoor room is 300."
          signature="Talk to your GP before you start anything. Light on its own is probably not enough."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
