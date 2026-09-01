import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, hand, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y04 — two appointments about sleep.
 *
 * An appointment card, alone and small. Then the outcomes land around it, one
 * at a time, each one physically bigger than the card that caused it. By the
 * last one the card is the smallest object on screen. The size disparity is the
 * argument and there is nothing else in the reel.
 *
 * THE OUTCOMES ARE FULL-WIDTH BARS, NOT BLOCKS AROUND THE CARD. Four blocks
 * arranged around a central card fit the artefact zone only at type sizes
 * nobody can read on a phone, and the card has to stay small or the whole
 * device collapses. Stacking the outcomes as bars underneath keeps the card
 * small *and* gives the numbers room, and it reads as a bill of results rather
 * than a diagram.
 *
 * DO NOT SAY, from the slate: that it works for children whose sleep is already
 * fine. The trial recruited children who had both ADHD and a sleep problem, and
 * the end card says exactly that.
 *
 * FOR THE CAPTION: the primary outcome was parent-reported, though the teacher
 * and working-memory findings partly answer that; the number needed to treat
 * drifts from about 4 at three months to 8 at six, so it needs maintaining; and
 * generic sleep hygiene advice alone was not the active ingredient.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const CARD = { x: 390, y: 1040, w: 300, h: 190 };

/**
 * Each is wider than the card, and the last one is taller too. The labels are
 * pre-broken rather than one long string: a bar is 860 wide and the number eats
 * the first 360 of it, so a single line of 45 characters ran off the frame.
 */
const BARS = [
  {
    y: 1272,
    h: 130,
    at: 100,
    big: "3 and 6",
    small: ["months: ADHD symptoms fell", "more than controls"],
  },
  {
    y: 1424,
    h: 150,
    at: 175,
    big: "56 → 30",
    small: ["per cent with moderate-to-", "severe sleep problems"],
  },
  { y: 1596, h: 192, at: 250, big: "4", small: ["number needed to treat"] },
];

const TheCard: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 16) / 24);

  return (
    <AbsoluteFill name="The card" style={{ backgroundColor: T.stone }}>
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
            rx={10}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />
          <text
            x={CARD.x + 26}
            y={CARD.y + 44}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={18}
            letterSpacing={4}
            fill={T.muted}
          >
            APPOINTMENTS
          </text>
          {["Tue 14 — 9:40", "Tue 28 — 9:40", "then one phone call"].map((ln, i) => (
            <text
              key={ln}
              x={CARD.x + 26}
              y={CARD.y + 92 + i * 42}
              fontFamily={hand}
              fontWeight={700}
              fontSize={38}
              fill={T.ink}
            >
              {ln}
            </text>
          ))}
        </g>

        {BARS.map((b) => {
          const land = interpolate(frame, [b.at, b.at + 20], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          });
          const on = smooth((frame - b.at) / 10);
          return (
            <g key={b.y} opacity={on} transform={`translate(0 ${-land * 90})`}>
              <rect x={110} y={b.y} width={860} height={b.h} rx={12} fill={T.ink} />
              <text
                x={152}
                y={b.y + b.h / 2 + 22}
                fontFamily={slab}
                fontWeight={700}
                fontSize={b.h > 180 ? 116 : 66}
                fill={T.band}
              >
                {b.big}
              </text>
              {b.small.map((ln, j) => (
                <text
                  key={ln}
                  x={b.h > 180 ? 300 : 470}
                  y={b.y + b.h / 2 + 12 - (b.small.length - 1) * 20 + j * 40}
                  fontFamily={grotesk}
                  fontWeight={500}
                  fontSize={31}
                  fill={T.paper}
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          Two sessions about sleep. Not one word about ADHD.
        </Beat>
        <Sub at={300} color={T.bronze}>
          244 Australian children with ADHD, recruited through Victorian
          paediatric practices.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const WhatWasInIt: React.FC = () => (
  <AbsoluteFill name="What was in it" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Two fortnightly consultations and one phone call.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Partially blinded teachers reported better behaviour. Working memory was
        measurably higher at six months.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y04TwoAppointments: React.FC = () => (
  <AbsoluteFill name="Y04 Two appointments about sleep" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={320} name="The card">
        <TheCard />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="What was in it">
        <WhatWasInIt />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y04"
          line="The whole intervention fits on a card."
          signature="It was tested in children who had both ADHD and a sleep problem. It does not tell you what happens if sleep is already fine."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
