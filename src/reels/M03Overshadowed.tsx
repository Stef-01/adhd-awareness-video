import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * M03 — assessed for one, never the other.
 *
 * Device: swap. One box gets filled in and twenty questions close in the same
 * frame. Then one of them reopens on its own.
 *
 * The dimming is a hard step, not a fade — the brief is specific that the
 * whole list goes at once, "as though the form has closed itself". A gentle
 * transition would read as the form settling. A single frame reads as a door.
 *
 * ⚕ Clinician sign-off before publishing. Nothing here tells anyone they have
 * both; the reel's ask is to raise it by name at an appointment.
 */

const CARD = { x: 110, y: 1030, w: 860, h: 790 };
const LIST_TOP = 1372;
const ROW_H = 48;

/** The line that comes back. */
const REOPENS = 0;
const FILLED = 90;
const CLOSED = 96;
const REOPEN_AT = 196;

const CONSIDERED = [
  "Autism spectrum",
  "Anxiety",
  "Depression",
  "Sleep disorder",
  "Trauma history",
  "Specific learning disorder",
  "Thyroid function",
  "Iron studies",
  "Substance use",
];

const TheForm: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 20) / 28);

  // One frame, everything at once. This is deliberately not interpolated.
  const listLit = frame < CLOSED ? 1 : 0.2;

  return (
    <AbsoluteFill name="The form" style={{ backgroundColor: T.paper }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up} transform={`translate(0 ${(1 - up) * 22})`}>
          <rect
            x={CARD.x}
            y={CARD.y}
            width={CARD.w}
            height={CARD.h}
            rx={20}
            fill={T.stone}
            stroke={T.line}
            strokeWidth={3}
          />
          <text
            x={152}
            y={1094}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={26}
            letterSpacing={5}
            fill={T.muted}
          >
            ASSESSMENT OUTCOME
          </text>

          <text x={152} y={1152} fontFamily={grotesk} fontWeight={600} fontSize={28} fill={T.muted}>
            Diagnosis
          </text>
          <rect
            x={152}
            y={1172}
            width={776}
            height={84}
            rx={10}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />
          <text
            x={178}
            y={1228}
            fontFamily={slab}
            fontWeight={700}
            fontSize={42}
            fill={T.ink}
            opacity={smooth((frame - FILLED) / 12)}
          >
            ADHD, combined presentation
          </text>

          <text x={152} y={1330} fontFamily={grotesk} fontWeight={600} fontSize={28} fill={T.muted}>
            Also considered
          </text>
        </g>

        {CONSIDERED.map((line, i) => {
          const y = LIST_TOP + i * ROW_H;
          const back = i === REOPENS ? smooth((frame - REOPEN_AT) / 44) : 0;
          const lit = Math.min(1, listLit + back * (1 - listLit));
          return (
            <g key={line} opacity={up * lit}>
              <rect
                x={152}
                y={y - 21}
                width={26}
                height={26}
                rx={5}
                fill="none"
                stroke={i === REOPENS && back > 0.4 ? T.ember : T.slate}
                strokeWidth={3}
              />
              <text
                x={198}
                y={y}
                fontFamily={grotesk}
                fontWeight={i === REOPENS && back > 0.4 ? 700 : 500}
                fontSize={30}
                fill={T.ink}
              >
                {line}
              </text>
            </g>
          );
        })}

        <Mug x={914} y={1780} color={T.axis} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          You were assessed for one and nobody looked for the other.
        </Beat>
        <Sub at={236} color={T.bronze}>
          One explanation was enough to stop the questions.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const OftenIsNot: React.FC = () => (
  <AbsoluteFill name="Often is not" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        The traits overlap enough that one explanation feels sufficient.
      </Beat>
      <Sub at={48} color={T.band} size={58}>
        It often is not.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const M03Overshadowed: React.FC = () => (
  <AbsoluteFill name="M03 Assessed for one" style={{ backgroundColor: T.paper }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={270} name="The form">
        <TheForm />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Often is not">
        <OftenIsNot />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="M03"
          line="If the picture still does not fit, name the other one out loud."
          signature="One filled box should not close twenty questions."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
