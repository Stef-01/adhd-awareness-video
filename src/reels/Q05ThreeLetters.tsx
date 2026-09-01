import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * Q05 — the bendy connection.
 *
 * Device: diptych. Three referral letters, each addressed to a different
 * specialist, each describing one symptom in isolation. They slide together
 * and overlap, and where they overlap the same patient name lands on itself
 * three times.
 *
 * No new information is added at any point — the letters simply stop being
 * separate. That restraint is what keeps the reel inside Tier 2: it is a claim
 * about how the appointments are organised, not about cause.
 *
 * ⚕ No causal claim anywhere. The mechanism is genuinely unsettled and the
 * caption says so.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const LETTER = { w: 300, h: 420, y: 1160 };
const MERGE = 130;

const LETTERS = [
  { to: "Rheumatology", note: "hypermobile joints", from: 70, tilt: -5 },
  { to: "Gastroenterology", note: "recurrent gut symptoms", from: 380, tilt: 3 },
  { to: "Psychiatry", note: "?attention difficulties", from: 690, tilt: -2 },
];

/**
 * Where they end up: overlapping by 90px, edge over edge, on one baseline.
 *
 * Two earlier attempts failed. A perfect stack put three different addressee
 * lines on top of each other as unreadable mush and showed one name where the
 * point is three. A tight fan with translucent sheets fixed the mush but the
 * top sheet then hid the two names behind it, so the shot read as a single
 * letter. Overlapping them sideways is the only arrangement where the sheets
 * are visibly three *and* all three names are legible on the same line —
 * which is exactly what "the names aligning" has to look like.
 */
const HOME = [170, 380, 590];

const Letter: React.FC<{ i: number }> = ({ i }) => {
  const frame = useReelFrame();
  const letter = LETTERS[i];
  const at = MERGE + i * 16;

  const x = interpolate(frame, [at, at + 60], [letter.from, HOME[i]], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const tilt = interpolate(frame, [at, at + 60], [letter.tilt, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const on = smooth((frame - 20 - i * 14) / 24);
  // The sheets stay solid. What fades is everything that differs between
  // them — the addressee, the single symptom, the body — leaving the one
  // field they always had in common.
  const differs = 1 - smooth((frame - at - 40) / 28);

  return (
    <g
      opacity={on}
      transform={`rotate(${tilt} ${x + LETTER.w / 2} ${LETTER.y + LETTER.h / 2})`}
    >
      <rect
        x={x}
        y={LETTER.y}
        width={LETTER.w}
        height={LETTER.h}
        rx={8}
        fill={T.paper}
        stroke={T.line}
        strokeWidth={3}
      />
      <text
        x={x + 24}
        y={LETTER.y + 56}
        fontFamily={grotesk}
        fontWeight={700}
        fontSize={24}
        fill={T.muted}
        opacity={differs}
      >
        To: {letter.to}
      </text>
      <text
        x={x + 24}
        y={LETTER.y + 100}
        fontFamily={grotesk}
        fontWeight={500}
        fontSize={22}
        fill={T.slate}
        opacity={differs}
      >
        {letter.note}
      </text>
      {[0, 1, 2, 3].map((r) => (
        <rect
          key={r}
          x={x + 24}
          y={LETTER.y + 132 + r * 22}
          width={r === 3 ? 150 : 250}
          height={5}
          rx={2.5}
          fill={T.line}
          opacity={differs}
        />
      ))}

      {/* The one field that is identical on all three sheets. 28px keeps it
          inside the 90px of each sheet that the next one does not cover. */}
      <text
        x={x + 24}
        y={LETTER.y + 350}
        fontFamily={slab}
        fontWeight={700}
        fontSize={28}
        fill={T.ink}
      >
        J. Hartley
      </text>
    </g>
  );
};

const ThreeLetters: React.FC = () => (
  <AbsoluteFill name="Three letters" style={{ backgroundColor: T.stone }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {[0, 1, 2].map((i) => (
        <Letter key={i} i={i} />
      ))}
      <Mug x={992} y={1856} color={T.axis} scale={0.6} />
    </svg>

    <Copy>
      <Beat color={T.ink} size={84}>
        Bendy joints, a dodgy stomach, and ADHD keep turning up together.
      </Beat>
      <Sub at={286} color={T.bronze}>
        The research is early and the mechanism is not settled.
      </Sub>
    </Copy>
  </AbsoluteFill>
);

const OneAppointment: React.FC = () => (
  <AbsoluteFill name="One appointment" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper}>Say all of it in one appointment.</Beat>
      <Sub at={44} color={T.band} size={56}>
        Rather than across three specialists who never talk to each other.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Q05ThreeLetters: React.FC = () => (
  <AbsoluteFill name="Q05 The bendy connection" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={262} name="Three letters">
        <ThreeLetters />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="One appointment">
        <OneAppointment />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Q05"
          line="Three letters. One person."
          signature="Presenting them together is practical advice, not a claim about cause."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
