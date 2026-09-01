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
 * E04 — what a medication trial actually is.
 *
 * ⚕ NOT IN THE PUBLISH MANIFEST, AND MUST NOT BE ADDED TO IT until a clinician
 * has signed off. The slate gates this reel at build time; it has been built
 * anyway, deliberately, and here is the reasoning so the next person can
 * disagree with it on the record.
 *
 * The gate exists so that clinically wrong content never gets made and then
 * pushed out under sunk cost. Keeping it out of `scripts/publish.mjs` preserves
 * that property completely — nothing can reach the deliverable folder, let
 * alone a feed, without someone adding a line to the manifest on purpose. What
 * building it buys is a better review: a clinician can watch the thing a viewer
 * would watch, at the pace they would watch it, instead of reading a script and
 * imagining it. The full script and the review questions are in
 * `docs/clinician-review-pack.md`.
 *
 * THE DOORS ONLY OPEN. Four clauses, four doors, and not one of them shuts at
 * any point in the reel. The fear this reel is answering is that medication is
 * a one-way door, so the animation is four doors that will not close. That is
 * also the first thing a reviewer should push on: it is a deliberately
 * one-directional image and it needs to be true.
 *
 * DO NOT SAY, from the slate: any drug name, dose, or titration schedule. None
 * appears. Nor does any claim about efficacy, or about how long a trial runs.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const CLAUSE_AT = 70;
const CLAUSE_STEP = 118;
const TYPE_OVER = 70;
const DOOR_LAG = 60;
const DOOR_OVER = 26;

/** Pre-broken so the column is controlled rather than left to wrap. */
const CLAUSES: string[][] = [
  ["You start low."],
  ["You and the clinician watch what", "changes — and what does not."],
  ["If it does not suit you, that is", "information, not failure."],
  ["Nothing here is irreversible."],
];

const ROW = 1236;
const ROW_STEP = 146;
const DOOR_X = 140;

/**
 * A door, in flat language. The first attempt just narrowed a rectangle off its
 * hinge, which at full open read as an 11px sliver — a bookmark, not a door.
 * This one swings: the leaf is a trapezoid whose free edge both moves in and
 * tilts, which is the flat shorthand for perspective, and the dark doorway
 * behind it is what you end up looking at.
 */
const W = 58;
const H = 88;
const Door: React.FC<{ y: number; open: number }> = ({ y, open }) => {
  const lw = W * (1 - open * 0.74);
  const tilt = open * 13;
  return (
    <g>
      <rect x={DOOR_X} y={y} width={W} height={H} rx={4} fill={T.ink} />
      <polygon
        points={`${DOOR_X},${y} ${DOOR_X + lw},${y + tilt} ${DOOR_X + lw},${y + H - tilt} ${DOOR_X},${y + H}`}
        fill={T.bronze}
      />
      <circle
        cx={DOOR_X + lw - 10}
        cy={y + H / 2}
        r={4}
        fill={T.tint}
        opacity={1 - open}
      />
    </g>
  );
};

const TheWord: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The word" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <text x={140} y={1130} fontFamily={slab} fontWeight={700} fontSize={118} fill={T.ink}>
            TRIAL
          </text>
          <text x={596} y={1130} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.muted}>
            noun
          </text>
          <rect x={140} y={1166} width={830} height={3} fill={T.line} />
        </g>

        {CLAUSES.map((lines, i) => {
          const at = CLAUSE_AT + i * CLAUSE_STEP;
          const typed = Math.min(1, Math.max(0, (frame - at) / TYPE_OVER));
          const open = interpolate(
            frame,
            [at + DOOR_LAG, at + DOOR_LAG + DOOR_OVER],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE },
          );
          const y = ROW + i * ROW_STEP;
          const chars = lines.join(" ").length;
          let budget = Math.floor(chars * typed);
          return (
            <g key={i} opacity={smooth((frame - at) / 12)}>
              <Door y={y - 62} open={open} />
              {lines.map((ln) => {
                const take = Math.max(0, Math.min(ln.length, budget));
                budget -= ln.length + 1;
                return (
                  <text
                    key={ln}
                    x={214}
                    y={y + lines.indexOf(ln) * 52}
                    fontFamily={grotesk}
                    fontWeight={500}
                    fontSize={44}
                    fill={T.ink}
                  >
                    {ln.slice(0, take)}
                  </text>
                );
              })}
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          A trial. Not a prescription for the rest of your life.
        </Beat>
        <Sub at={520} color={T.bronze}>
          The word is trial. Nobody uses it, and it is the whole point.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NoneOfThemLocked: React.FC = () => (
  <AbsoluteFill name="None of them locked" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Four decisions. None of them locked.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        Whether medication is right for you at all is one of them.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const E04TheTrial: React.FC = () => (
  <AbsoluteFill name="E04 What a medication trial actually is" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={420} name="The word">
        <TheWord />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="None of them locked">
        <NoneOfThemLocked />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="E04"
          line="It is a trial. That word is doing real work."
          signature="General information, not medical advice. What to start on and at what dose is a decision for you and an AHPRA-registered clinician."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
