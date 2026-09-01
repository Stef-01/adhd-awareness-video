import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * TR12 — six-fold, weaponised twice. Series TR, the feed.
 *
 * One number in the middle of the frame and two arrows pulling at it from
 * opposite directions. The same statistic — adult ADHD prescriptions up more
 * than six-fold since 2017 — is quoted as proof of over-diagnosis and as proof
 * of unmet need, by people who have both read the same sentence.
 *
 * The reel does not adjudicate. It asks what evidence would tell the two
 * readings apart, which is a question with an actual answer: whether the people
 * newly treated were impaired before they were treated. RS03 does the
 * arithmetic on this number; this one does the rhetoric.
 *
 * SOURCE: ABC News, 19 April 2026 — the share of adults aged 20–64 filling
 * ADHD prescriptions has risen more than six-fold since 2017.
 *
 * THE TWO PANELS ARE IDENTICAL IN WEIGHT. Same size, same treatment, one warm
 * and one cool, and neither is given the last word. Making one of them look
 * shabbier would be the easiest thing in the world and would forfeit the only
 * thing this reel is for.
 *
 * DO NOT SAY that either reading is stupid or dishonest. Both are what the
 * number permits, which is precisely the problem with the number.
 *
 * REVIEW BY: when the next AIHW or PBS release moves the multiple.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const PULL_AT = 120;
const PULL_OVER = 44;
const ASK_AT = 300;

const Claim: React.FC<{ y: number; text: string; ground: string; ink: string; slide: number }> = ({
  y,
  text,
  ground,
  ink,
  slide,
}) => (
  <g transform={`translate(0 ${slide})`}>
    <rect x={130} y={y} width={820} height={120} rx={14} fill={ground} />
    <text
      x={540}
      y={y + 74}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={700}
      fontSize={40}
      fill={ink}
    >
      {text}
    </text>
  </g>
);

const OneNumber: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const pull = interpolate(frame, [PULL_AT, PULL_AT + PULL_OVER], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const ask = smooth((frame - ASK_AT) / 30);

  return (
    <AbsoluteFill name="One number" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Equal weight, opposite directions. Neither gets the last word. */}
        <Claim y={1050} text="proof of over-diagnosis" ground={T.ink} ink={T.band} slide={-pull * 90} />

        <g opacity={up}>
          <text
            x={540}
            y={1400}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={190}
            fill={T.ember}
          >
            6×
          </text>
          <text
            x={540}
            y={1456}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={26}
            letterSpacing={3}
            fill={T.muted}
          >
            ADULT PRESCRIPTIONS SINCE 2017
          </text>
        </g>

        <Claim y={1530} text="proof of unmet need" ground={T.blue} ink={T.scrim} slide={pull * 90} />

        <text
          x={540}
          y={1740}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={44}
          fill={T.ink}
          opacity={ask}
        >
          What would tell them apart?
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          The same number proves both things, depending who is holding it.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const TheAnswerable: React.FC = () => (
  <AbsoluteFill name="The answerable bit" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={78}>
        Whether the people newly treated were impaired before they were treated.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        That is a measurable question. It is also the one almost nobody asks
        before quoting the multiple.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR12SixFold: React.FC = () => (
  <AbsoluteFill name="TR12 Six-fold, weaponised twice" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="One number">
        <OneNumber />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The answerable bit">
        <TheAnswerable />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR12"
          line="One number. Two arguments. Neither is lying."
          signature="ABC News, 19 April 2026. The arithmetic behind the number is in RS03."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
