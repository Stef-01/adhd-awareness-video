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
 * Z10 — the audience we're not allowed to talk to.
 *
 * An age gate. A date is entered that makes the user fourteen, the Continue
 * button greys out, and a block message appears. And then the reel **holds on
 * the block screen** for the rest of the shot.
 *
 * WHY THE DIGIT EDIT IS NOT IN THIS REEL. The brief's turn was a single digit
 * being changed to make the user eighteen — two seconds, one keystroke, past
 * the whole regulatory apparatus. The slate itself flags that line as close
 * and authorises this fallback: "if that line feels close, cut the digit-edit
 * and hold on the block screen instead."
 *
 * It is close. An ADHD service publishing a clean demonstration of how to
 * defeat an age gate, on the very platforms the gate covers, is instructional
 * however it is framed — and the fact being reported does not need the method
 * to land. Eight in ten under-16s are still on these platforms and about half
 * of those who kept accounts say their age was never checked. Those numbers
 * are the turn here instead, and they say the same thing without teaching
 * anybody anything.
 *
 * DO NOT SAY anything that reads as instruction on evading the gate.
 */

const CARD = { x: 130, y: 1080, w: 820, h: 620 };
const BLOCKED_AT = 150;

const Field: React.FC<{ x: number; w: number; value: string; on: number }> = ({
  x,
  w,
  value,
  on,
}) => (
  <g>
    <rect x={x} y={1266} width={w} height={92} rx={12} fill={T.paper} stroke={T.line} strokeWidth={3} />
    <text
      x={x + w / 2}
      y={1328}
      textAnchor="middle"
      fontFamily={slab}
      fontWeight={700}
      fontSize={44}
      fill={T.ink}
      opacity={on}
    >
      {value}
    </text>
  </g>
);

const AgeGate: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 26);
  const blocked = smooth((frame - BLOCKED_AT) / 20);

  return (
    <AbsoluteFill name="The age gate" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={CARD.x}
            y={CARD.y}
            width={CARD.w}
            height={CARD.h}
            rx={26}
            fill={T.sPaper}
            stroke={T.line}
            strokeWidth={3}
          />
          <text x={172} y={1174} fontFamily={grotesk} fontWeight={700} fontSize={44} fill={T.ink}>
            Confirm your age
          </text>
          <text x={172} y={1226} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.muted}>
            Date of birth
          </text>
        </g>

        <Field x={172} w={150} value="14" on={smooth((frame - 46) / 16)} />
        <Field x={342} w={230} value="March" on={smooth((frame - 66) / 16)} />
        <Field x={592} w={200} value="2012" on={smooth((frame - 86) / 16)} />

        {/* Greys out and stays that way. */}
        <rect
          x={172}
          y={1420}
          width={300}
          height={84}
          rx={42}
          fill={blocked > 0.4 ? T.line : T.ink}
          opacity={up}
        />
        <text
          x={322}
          y={1472}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={32}
          fill={blocked > 0.4 ? T.muted : T.paper}
          opacity={up}
        >
          Continue
        </text>

        <text
          x={172}
          y={1596}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={32}
          fill={T.ember}
          opacity={blocked}
        >
          You must be 16 or over to hold an account.
        </text>
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          Since December, under-16s cannot legally hold a social media account
          here.
        </Beat>
        <Sub at={280} color={T.bronze}>
          Three months in, more than eight in ten of them were still using it.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NeverChecked: React.FC = () => (
  <AbsoluteFill name="Never checked" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        About half of those who kept their accounts said their age was never
        checked.
      </Beat>
      <Sub at={54} color={T.band} size={54}>
        Five platforms are under investigation. Penalties are being doubled.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z10TheAgeGate: React.FC = () => (
  <AbsoluteFill name="Z10 The age gate" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={290} name="The age gate">
        <AgeGate />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Never checked">
        <NeverChecked />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z10"
          line="If you are under sixteen, we are not supposed to be talking to you."
          signature="So this one is for the parents — and for everyone waiting to turn sixteen."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
