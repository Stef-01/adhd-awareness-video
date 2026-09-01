import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate, interpolateColors } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y11 — manage it, don't harvest it.
 *
 * A desk from above, over one night. The work in the middle is going
 * brilliantly and never stops. Everything around it quietly deteriorates: the
 * glass empties and is never refilled, the phone lights and nobody answers, the
 * plate never arrives. The person does not move once. Nothing dramatic happens.
 * The reel simply does not stop when it should, and then it is dawn.
 *
 * THE LIGHT IS THE CLOCK. Warm lamp, then black, then a cold grey — three stops
 * interpolated across the whole shot, so there is no cut to tell you time has
 * passed and no number on screen. You work it out from the colour, the way you
 * work it out at the time.
 *
 * DO NOT SAY, from the slate: that hyperfocus can be induced or scheduled. No
 * study has ever done it — there is no laboratory paradigm that produces it —
 * and the hook says "you can prepare for it", not "you can trigger it".
 *
 * FOR THE CAPTION, the asymmetry nobody films: it locks onto what it wants, not
 * what you need, and the cost is paid by whatever you were supposed to be doing
 * — including eating, and the people waiting for you.
 */

const DESK = { x: 110, y: 1040, w: 860, h: 740 };

/** Evening lamp, then night, then a grey that is not a colour anyone wanted. */
const LIGHT = [T.deep, T.scrim, T.slate];
const DAWN_AT = 540;

/**
 * One object every forty-five frames, at positions chosen so the field grows
 * outward from the work rather than piling in one corner.
 */
const DEBRIS: { x: number; y: number; r: number; ring?: boolean }[] = [
  { x: 250, y: 1180, r: 40, ring: true },
  { x: 830, y: 1200, r: 34 },
  { x: 210, y: 1420, r: 30 },
  { x: 880, y: 1420, r: 44, ring: true },
  { x: 300, y: 1650, r: 26 },
  { x: 790, y: 1640, r: 36 },
  { x: 180, y: 1290, r: 22 },
  { x: 900, y: 1300, r: 24 },
  { x: 250, y: 1540, r: 32, ring: true },
];
const DROP_AT = 80;
const DROP_STEP = 45;

const TheDesk: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);
  const t = interpolate(frame, [40, DAWN_AT], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const room = interpolateColors(t, [0, 0.45, 1], LIGHT);
  // The phone lights, nobody answers, it goes dark. Repeatedly.
  const ring = frame > 200 && Math.floor(frame / 90) % 2 === 0 ? 1 : 0;

  return (
    <AbsoluteFill name="The desk" style={{ backgroundColor: room }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={DESK.x}
            y={DESK.y}
            width={DESK.w}
            height={DESK.h}
            rx={18}
            fill={T.panel}
          />

          {/* The work. The only thing in the frame that is going well. */}
          <rect x={430} y={1250} width={220} height={300} rx={8} fill={T.paper} />
          <rect x={452} y={1284} width={176} height={7} rx={3.5} fill={T.axis} />
          <rect x={452} y={1312} width={176} height={7} rx={3.5} fill={T.axis} />
          <rect x={452} y={1340} width={140} height={7} rx={3.5} fill={T.axis} />
          <rect x={452} y={1368} width={176} height={7} rx={3.5} fill={T.axis} />
          <rect x={452} y={1396} width={158} height={7} rx={3.5} fill={T.axis} />

          {/* The person, from above, and they do not move. */}
          <rect x={430} y={1720} width={220} height={90} rx={44} fill={T.ink} />
          <circle cx={540} cy={1706} r={62} fill={T.ink} />

          {/* The phone, lighting for nobody. */}
          <rect x={686} y={1560} width={64} height={116} rx={10} fill={T.ink} />
          <rect
            x={694}
            y={1570}
            width={48}
            height={96}
            rx={6}
            fill={T.band}
            opacity={ring * 0.9}
          />

          {DEBRIS.map((d, i) => {
            const on = smooth((frame - DROP_AT - i * DROP_STEP) / 14);
            return d.ring ? (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={d.r}
                fill="none"
                stroke={T.slate}
                strokeWidth={7}
                opacity={on}
              />
            ) : (
              // Dark body, lit rim. Flat sInk on the panel was invisible, and
              // debris you cannot see is not debris.
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={d.r}
                fill={T.sInk}
                stroke={T.slate}
                strokeWidth={4}
                opacity={on}
              />
            );
          })}
        </g>
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          You cannot schedule hyperfocus. You can prepare for it.
        </Beat>
        <Sub at={340} color={T.band}>
          The field&rsquo;s own review calls it poorly defined, with no consensus
          definition and no way to induce it.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const TreatItAsWeather: React.FC = () => (
  <AbsoluteFill name="Treat it as weather" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Flow predicts self-efficacy. Hyperfocus predicts burnout.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Two alarms in another room. Water and food within reach. And a two-week
        log, because there is no general map — only yours.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y11ManageIt: React.FC = () => (
  <AbsoluteFill name="Y11 Manage it, don't harvest it" style={{ backgroundColor: T.scrim }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={400} name="The desk">
        <TheDesk />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Treat it as weather">
        <TreatItAsWeather />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y11"
          line="Treat it as weather."
          signature="No study has ever induced it. What it locks onto is what it wants, not what you need."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
