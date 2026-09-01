import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { hand } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y02 — if-then beats try-harder.
 *
 * A kettle and a sticky note. The note writes itself line by line, settles onto
 * the kettle, and then — after a long pause with nothing happening at all — the
 * switch clicks. Cause and effect in one click, which is the whole reel.
 *
 * NO HEADLINE FOR THE FIRST FOUR SECONDS, per the brief. The Beat is held to
 * reel frame 175, which is 4.1 seconds at playback speed. The upper frame is
 * deliberately empty until then: the set is a kettle and a note, and putting a
 * hook over the top of it immediately would make the note an illustration of
 * the hook instead of the thing you are looking at.
 *
 * THERE IS NO HAND. The brief has one writing the note. Nothing else in this
 * build draws hands, and inventing the geometry for one reel would read as a
 * different film. The line-by-line reveal at writing pace carries it, and
 * dropping the hand also drops the note's journey to the kettle — which was
 * competing with the switch for the turn.
 *
 * THE STEAM IS THE ONLY AMBIENT MOTION, and it does not exist until the switch
 * flips. Before that the frame is completely still, so the click lands.
 *
 * DO NOT SAY, from the slate: that it replaces treatment. Gawrilow found it
 * stacks *with* medication, and the end card says so.
 *
 * FOR THE CAPTION: the effect is per-plan, so writing six of them dilutes all
 * six; and it does nothing for tasks being avoided for emotional rather than
 * initiation reasons — the plan will fire and you will still walk away.
 */

/**
 * The kettle, in world coordinates. Authored around x=570 and then shifted:
 * note-plus-kettle-plus-handle spans 430–946 as drawn, whose centre is 688, and
 * the first render sat the whole set in the bottom-right corner with a dead
 * band across the rest of the frame. DX brings that centre back under 540. The
 * bench is not shifted — it runs the width of the frame either way.
 */
const DX = -115;
const BODY = { x: 570, y: 1350, w: 290, h: 364 };
const SPOUT = { x: 508, y: 1352 };
const NOTE = { x: 430, y: 1400, w: 290, h: 290 };

const WRITE_AT = 60;
const WRITE_STEP = 46;
const WRITE_OVER = 42;
const LINES = ["If I flick the", "kettle on,", "I open the", "tax form"];
const SETTLE = WRITE_AT + (LINES.length - 1) * WRITE_STEP + WRITE_OVER;

const CLICK = 340;
/** Two frames. A switch does not ease. */
const SNAP = 2;

const TheKettle: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const settled = smooth((frame - SETTLE) / 14);
  const on = frame >= CLICK ? Math.min(1, (frame - CLICK) / SNAP) : 0;

  // Pressed flat as it settles, then breathing very slightly in the steam.
  const tilt = -6 + settled * 2.5 + (frame > CLICK ? Math.sin(frame * 0.08) * 0.6 : 0);

  return (
    <AbsoluteFill name="The kettle" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          {LINES.map((ln, i) => {
            const p = Math.min(1, Math.max(0, (frame - WRITE_AT - i * WRITE_STEP) / WRITE_OVER));
            return (
              <clipPath key={ln} id={`y02-l${i}`}>
                <rect x={NOTE.x} y={NOTE.y} width={NOTE.w * p} height={NOTE.h} />
              </clipPath>
            );
          })}
        </defs>

        <rect x={110} y={1746} width={860} height={6} rx={3} fill={T.line} opacity={up} />

        <g opacity={up} transform={`translate(${DX} 0)`}>
          <rect x={545} y={1714} width={330} height={32} rx={10} fill={T.slate} />

          {/* Spout first, so the body's corner radius cuts across it cleanly. */}
          <path
            d={`M 578 1420 L ${SPOUT.x} ${SPOUT.y}`}
            stroke={T.ink}
            strokeWidth={30}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 860 1400 Q 946 1436 946 1532 Q 946 1628 860 1664"
            stroke={T.ink}
            strokeWidth={24}
            fill="none"
          />
          <rect x={BODY.x} y={BODY.y} width={BODY.w} height={BODY.h} rx={22} fill={T.ink} />
          <rect x={606} y={1322} width={218} height={34} rx={14} fill={T.ink} />
          <circle cx={715} cy={1308} r={17} fill={T.ink} />

          {/* The switch. Down and lit, or up and not. */}
          <rect x={790} y={1560} width={56} height={110} rx={14} fill={T.stone} />
          <rect
            x={798}
            y={1570 + on * 52}
            width={40}
            height={44}
            rx={9}
            fill={on > 0.5 ? T.ember : T.grey}
          />
        </g>

        <g
          opacity={up}
          transform={`translate(${DX} 0) rotate(${tilt} ${NOTE.x + NOTE.w / 2} ${NOTE.y + NOTE.h})`}
        >
          <rect x={NOTE.x} y={NOTE.y} width={NOTE.w} height={NOTE.h} rx={3} fill={T.glow} />
          {/* The corner it was pressed down by. */}
          <path
            d={`M ${NOTE.x + NOTE.w} ${NOTE.y + NOTE.h - 34} L ${NOTE.x + NOTE.w} ${NOTE.y + NOTE.h} L ${NOTE.x + NOTE.w - 34} ${NOTE.y + NOTE.h} Z`}
            fill={T.mid}
            opacity={settled}
          />
          {LINES.map((ln, i) => (
            <text
              key={ln}
              x={NOTE.x + 28}
              y={NOTE.y + 74 + i * 52}
              clipPath={`url(#y02-l${i})`}
              fontFamily={hand}
              fontWeight={700}
              fontSize={48}
              fill={T.deep}
            >
              {ln}
            </text>
          ))}
        </g>

        {/* Nothing moves in this reel until the switch does. */}
        {frame > CLICK &&
          Array.from({ length: 7 }, (_, i) => {
            const ph = ((frame - CLICK) * 0.9 + i * 40) % 280;
            return (
              <circle
                key={i}
                cx={SPOUT.x + DX + Math.sin(ph * 0.03 + i) * 26}
                cy={SPOUT.y - 20 - ph}
                r={12 + ph * 0.05}
                fill={T.axis}
                opacity={Math.min(1, ph / 40) * (1 - ph / 280) * 0.55}
              />
            );
          })}
      </svg>

      <Copy>
        <Beat at={175} color={T.ink} size={84}>
          &ldquo;I&rsquo;ll do it later&rdquo; has a zero per cent success rate.
        </Beat>
        <Sub at={300} color={T.bronze}>
          Pre-deciding a cue and an action: d = 0.65 across 94 tests.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const StrongerNotWeaker: React.FC = () => (
  <AbsoluteFill name="Stronger, not weaker" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        In children with ADHD the effect was stronger, not weaker.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        42 studies, 12,957 children &mdash; &ldquo;particularly effective when
        self-regulation abilities are limited&rdquo;.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y02IfThen: React.FC = () => (
  <AbsoluteFill name="Y02 If-then beats try-harder" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={290} name="The kettle">
        <TheKettle />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={130} name="Stronger, not weaker">
        <StrongerNotWeaker />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y02"
          line="The cue has to be something that already reliably happens."
          signature="And the action has to be too small to argue with. This stacks with treatment. It does not replace it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
