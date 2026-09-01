import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing } from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y01 — the superpower argument, settled. The opener of Series Y, and the
 * position the other thirteen inherit.
 *
 * One figure. Six rooms and then a seventh. The figure is byte-for-byte
 * identical in every one and never moves a pixel; only the room is rebuilt
 * around it. In most of them it does not fit — the ceiling comes down through
 * the head, or the walls close on the arms — and in the last one it fits, and
 * the rebuilding stops.
 *
 * THE CLIPPING IS THE POINT, so the walls are painted *after* the figure rather
 * than before it. A room the figure merely overlaps reads as a drawing error. A
 * room that cuts the head off reads as a room that does not fit a person.
 *
 * WHY THE FIGURE IS EMBER AND THE WALLS ARE INK. Drawn in the same colour, a
 * low ceiling landing on the head just merges into it and nothing appears to
 * happen. Warm figure, dark room: the moment the head goes, you see it go.
 *
 * DO NOT SAY, from the slate: that the traits are advantages full stop. The
 * finding is conditional and the conditions are the point — hyperactivity and
 * impulsivity are associated with *starting* a business and not with running
 * one, and inattention predicts worse outcomes after launch.
 *
 * FOR THE CAPTION, NOT THE REEL, and both are mandatory: the entrepreneurial
 * advantage holds mainly for higher-intelligence men; and on creativity, the
 * most-claimed ADHD strength, a meta-analysis of 89 studies and 35,271 people
 * lands at r = -0.06. Self-reported creativity is near-universal, measured
 * creativity is not, and that gap is more interesting than the claim.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** The stage. Everything outside the room, inside this box, is solid. */
const STAGE = { x: 90, y: 980, r: 990, b: 1800 };
const AT = 540;
const S = 2.8;
/**
 * `Adult` draws from the hips, and the boots reach 72 units past its origin, so
 * standing it on the stage floor means translating to floor - 72·S. Translating
 * to the floor itself puts the legs below the stage, where no wall covers them.
 */
const HIPS = 1800 - 72 * S;

/**
 * Seven rooms, in order. `t` is the ceiling. The figure's head is at 1360 and
 * its arms reach 475–605, so a ceiling below 1360 takes the head and a wall
 * inside those x's takes an arm. Only the last one clears both.
 */
const ROOMS = [
  { l: 110, r: 970, t: 1600, name: "open plan" },
  { l: 425, r: 570, t: 1300, name: "a kitchen at 11pm" },
  { l: 120, r: 960, t: 1520, name: "the trading floor" },
  { l: 330, r: 750, t: 1660, name: "a classroom" },
  { l: 495, r: 585, t: 1330, name: "a call centre" },
  { l: 130, r: 950, t: 1560, name: "a lecture theatre" },
  { l: 270, r: 810, t: 1230, name: "the fit." },
];

const START = 40;
/** 30 reel frames a room: about fourteen of movement, then sixteen to read it. */
const STEP = 30;
const MOVE = 14;

const SixRooms: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);

  const raw = (frame - START) / STEP;
  const last = ROOMS.length - 1;
  const i = Math.max(0, Math.min(last, Math.floor(raw)));
  const p =
    Math.floor(raw) >= last
      ? 1
      : Math.min(1, Math.max(0, ((raw - Math.floor(raw)) * STEP) / MOVE));
  const e = EASE(p);
  const from = ROOMS[Math.max(0, i - 1)];
  const to = ROOMS[i];
  const mix = (a: number, b: number) => a + (b - a) * e;

  const l = mix(from.l, to.l);
  const r = mix(from.r, to.r);
  const t = mix(from.t, to.t);

  return (
    <AbsoluteFill name="Six rooms" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          {/* The room, then the person, then the walls on top of the person. */}
          <rect x={l} y={t} width={r - l} height={STAGE.b - t} fill={T.tint} />

          <g transform={`translate(${AT} ${HIPS}) scale(${S})`}>
            <Adult color={T.ember} legL={4} legR={-4} />
          </g>

          <rect x={STAGE.x} y={STAGE.y} width={STAGE.r - STAGE.x} height={t - STAGE.y} fill={T.ink} />
          <rect x={STAGE.x} y={t} width={l - STAGE.x} height={STAGE.b - t} fill={T.ink} />
          <rect x={r} y={t} width={STAGE.r - r} height={STAGE.b - t} fill={T.ink} />
        </g>

        <text
          x={STAGE.x}
          y={1874}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill={T.muted}
          opacity={up}
        >
          {to.name}
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          ADHD is not a superpower. Here is the version that is actually true.
        </Beat>
        <Sub at={300} color={T.bronze}>
          Hyperactivity and impulsivity are associated with starting a business.
          Not with running one.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const TheFit: React.FC = () => (
  <AbsoluteFill name="The fit" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        The trait is not the advantage. The fit is.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        298 effect sizes, 47 studies. And the fit is the part you can build.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y01SuperpowerSettled: React.FC = () => (
  <AbsoluteFill name="Y01 The superpower argument, settled" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="Six rooms">
        <SixRooms />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The fit">
        <TheFit />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y01"
          line="You cannot switch hyperfocus on for the tax return."
          signature="If you could, it would be a superpower. The conditions are the part you can actually build."
          send="Send this to whoever called it a superpower."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
