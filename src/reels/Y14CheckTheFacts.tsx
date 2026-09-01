import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate } from "remotion";
import { grotesk, hand } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y14 — check the facts, in writing.
 *
 * One sheet, three prompts. Line one fills with something small and factual.
 * Line two fills in the same hand at the same speed and then keeps going — it
 * overruns its rule, wraps, and sits on top of line three's prompt, physically
 * crowding it out. Then it recedes, letter by letter, back inside its own line.
 * Only then does line three begin.
 *
 * THE VERDICT DOES NOT DISAPPEAR. The recede stops at "I ruin everything," —
 * still on the page, still in the same hand, just no longer occupying the whole
 * sheet. Un-writing it to nothing would make this positive thinking, which the
 * brief explicitly says it is not: the move is separating the event from the
 * verdict, and you cannot separate two things by deleting one of them.
 *
 * THE WRAP IS RECOMPUTED EVERY FRAME from the visible substring, which is why
 * the recede collapses three lines to one on its own rather than needing a
 * second animation. The character-width model is tuned for Caveat, which is far
 * narrower than the grotesk — about 0.37em against 0.62em.
 *
 * DO NOT SAY, from the slate: that this is an in-the-moment technique. It is
 * the written, after-the-fact version deliberately. "Regulate your emotions"
 * said to someone in the middle of rejection-sensitive distress is worse than
 * useless, and the end card says exactly that.
 *
 * FOR THE CAPTION: small, mostly waitlist-controlled trials, and DBT did not
 * beat CBT head-to-head. If this is where most of the difficulty sits, that is
 * worth raising with a clinician.
 */

const PAPER = { x: 120, y: 1040, w: 840, h: 760 };
const IN = 180;
const COL = 560;
const CH = 23;
const SP = 12;
const LEAD = 74;

const wOf = (s: string) => s.length * CH;

const wrap = (text: string) => {
  const out: string[] = [];
  let cur = "";
  for (const w of text.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cur && wOf(cand) + SP > COL) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

const L1 = "missed the 3pm call";
const L2 = "I ruin everything, everyone can see it, I always have";
/** Where the recede stops. Long enough to still be the verdict, short enough to fit. */
const L2_KEEP = 18;
const L3 = "I can call them back.";

const ROWS = [
  { label: "WHAT HAPPENED. FACTS ONLY.", ly: 1120, by: 1196, ry: 1218 },
  { label: "WHAT I TOLD MYSELF IT MEANS", ly: 1300, by: 1370, ry: 1392 },
  { label: "WHAT A REASONABLE PERSON WOULD CONCLUDE", ly: 1478, by: 1580, ry: 1602 },
];

const W1_AT = 40;
const W1_OVER = 60;
const W2_AT = 130;
const W2_OVER = 160;
const HOLD_TO = 330;
const BACK_OVER = 80;
const W3_AT = 430;
const W3_OVER = 60;

const TheSheet: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);

  const n1 = Math.floor(
    interpolate(frame, [W1_AT, W1_AT + W1_OVER], [0, L1.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const grow = interpolate(frame, [W2_AT, W2_AT + W2_OVER], [0, L2.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const back = interpolate(frame, [HOLD_TO, HOLD_TO + BACK_OVER], [0, L2.length - L2_KEEP], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const n2 = Math.max(L2_KEEP, Math.floor(grow - back));
  const n3 = Math.floor(
    interpolate(frame, [W3_AT, W3_AT + W3_OVER], [0, L3.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const two = wrap(L2.slice(0, n2));

  return (
    <AbsoluteFill name="The sheet" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={PAPER.x}
            y={PAPER.y}
            width={PAPER.w}
            height={PAPER.h}
            rx={8}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />
          {ROWS.map((r) => (
            <g key={r.label}>
              <text
                x={IN}
                y={r.ly}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={19}
                letterSpacing={3}
                fill={T.muted}
              >
                {r.label}
              </text>
              <rect x={IN} y={r.ry} width={COL} height={3} fill={T.line} />
            </g>
          ))}

          <text x={IN} y={ROWS[0].by} fontFamily={hand} fontWeight={700} fontSize={62} fill={T.deep}>
            {L1.slice(0, n1)}
          </text>

          {/* Overruns, wraps, sits on the next prompt. Then comes back. */}
          {two.map((ln, i) => (
            <text
              key={`${i}-${ln}`}
              x={IN}
              y={ROWS[1].by + i * LEAD}
              fontFamily={hand}
              fontWeight={700}
              fontSize={62}
              fill={T.ember}
            >
              {ln}
            </text>
          ))}

          <text x={IN} y={ROWS[2].by} fontFamily={hand} fontWeight={700} fontSize={62} fill={T.deep}>
            {L3.slice(0, n3)}
          </text>
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          The task did not get harder. The verdict did.
        </Beat>
        <Sub at={440} color={T.bronze}>
          Three lines on paper. Ninety seconds.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NotPositiveThinking: React.FC = () => (
  <AbsoluteFill name="Not positive thinking" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Not positive thinking. Separating the event from the verdict.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Online DBT skills training reduced ADHD symptoms and improved emotion
        regulation against waitlist.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y14CheckTheFacts: React.FC = () => (
  <AbsoluteFill name="Y14 Check the facts, in writing" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={380} name="The sheet">
        <TheSheet />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={120} name="Not positive thinking">
        <NotPositiveThinking />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y14"
          line="Do it after, not during."
          signature="“Regulate your emotions”, said to someone in the middle of rejection-sensitive distress, is worse than useless."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
