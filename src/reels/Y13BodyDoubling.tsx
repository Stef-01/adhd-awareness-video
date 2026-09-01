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
 * Y13 — what we don't know about body doubling. The humility reel.
 *
 * A shelf. Two studies are placed on it. Then four seconds of absolutely
 * nothing, which for a reel is an eternity and is exactly the message. Then a
 * third object arrives, is looked at, and is dropped out of frame: it is a
 * survey by the company that sells the thing.
 *
 * THE FOUR SECONDS ARE LOAD-BEARING AND MUST NOT BE FILLED. Nothing moves
 * between frame 130 and frame 262 — no drift, no breathing, no copy arriving.
 * The Sub lands at 120, just before the pause opens, so the silence is silent.
 * Every instinct in a reel edit says put something there. That instinct is the
 * thing this reel is arguing against.
 *
 * DO NOT SAY, from the slate: the 152% figure. Ever, even to debunk it in
 * passing — repeating a number is how it spreads. The third object is labelled
 * by what it is, not by what it claims.
 *
 * FOR THE CAPTION, the version worth trying: text one person, "7pm tomorrow,
 * fifty minutes, video on, mics off, we each say our one task at the start and
 * whether we did it at the end." The stated task and the report-back are the
 * load-bearing parts, not the face on the screen. For a meaningful minority the
 * social presence *is* the distraction — the qualitative work found that. And
 * it helps you start, not decide.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const SHELF_Y = 1560;
const BOOK = { w: 96, h: 210 };

const PLACED = [
  { x: 226, at: 40, label: "one qualitative study", color: T.ink },
  { x: 340, at: 90, label: "a VR experiment, twelve people", color: T.deep },
];
/** Flush left with the other two, so the empty two-thirds of shelf is the point
 *  rather than looking like the books drifted. */
const THIRD_X = 454;
const THIRD_AT = 262;
const BIN_AT = 320;

const Spine: React.FC<{ x: number; y: number; color: string; opacity: number }> = ({
  x,
  y,
  color,
  opacity,
}) => (
  <g opacity={opacity}>
    <rect x={x} y={y - BOOK.h} width={BOOK.w} height={BOOK.h} rx={5} fill={color} />
    <rect x={x + 18} y={y - BOOK.h + 34} width={60} height={6} rx={3} fill={T.tint} opacity={0.55} />
    <rect x={x + 18} y={y - 46} width={60} height={6} rx={3} fill={T.tint} opacity={0.55} />
  </g>
);

const TheShelf: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);

  const thirdIn = interpolate(frame, [THIRD_AT, THIRD_AT + 22], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const binned = interpolate(frame, [BIN_AT, BIN_AT + 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const thirdY = SHELF_Y - thirdIn * 420 + binned * binned * 620;

  return (
    <AbsoluteFill name="The shelf" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          {PLACED.map((b) => {
            const drop = interpolate(frame, [b.at, b.at + 22], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE,
            });
            return (
              <Spine
                key={b.x}
                x={b.x}
                y={SHELF_Y - drop * 420}
                color={b.color}
                opacity={smooth((frame - b.at) / 8)}
              />
            );
          })}

          <Spine
            x={THIRD_X}
            y={thirdY}
            color={T.grey}
            opacity={smooth((frame - THIRD_AT) / 8) * (1 - binned)}
          />

          <rect x={200} y={SHELF_Y} width={680} height={18} rx={9} fill={T.slate} />

          {PLACED.map((b, i) => (
            <text
              key={b.label}
              x={214}
              y={1650 + i * 46}
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={30}
              fill={T.slate}
              opacity={smooth((frame - b.at - 20) / 18)}
            >
              {b.label}
            </text>
          ))}
          <text
            x={214}
            y={1742}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={30}
            fill={T.ember}
            opacity={smooth((frame - THIRD_AT - 16) / 16) * (1 - binned)}
          >
            a survey by the company that sells it
          </text>
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          Everyone recommends this. Almost nobody has tested it.
        </Beat>
        <Sub at={120} color={T.bronze}>
          One qualitative study. One VR experiment with twelve people. That is
          the literature.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NotEvidence: React.FC = () => (
  <AbsoluteFill name="Not evidence" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        It is cheap, safe, and widely loved.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        We are not going to pretend that is the same as evidence.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y13BodyDoubling: React.FC = () => (
  <AbsoluteFill name="Y13 What we don't know about body doubling" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="The shelf">
        <TheShelf />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={130} name="Not evidence">
        <NotEvidence />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y13"
          line="Try it anyway. Just know what you are trying."
          signature="Text one person: 7pm tomorrow, fifty minutes. Each of you says your one task at the start, and whether you did it at the end."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
