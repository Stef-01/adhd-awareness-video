import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * E03 — in person or online, you pick.
 *
 * Device: split. The one rule the brief is emphatic about: **neither panel
 * ever dims.** Every other service's version of this image lights the option
 * it wants you to take and greys the other one, and the greyed one is always
 * the kitchen table. Both panels here sit at full opacity for the whole reel,
 * the tick visits both, and the reel ends with two ticks and no winner.
 *
 * If you are ever tempted to add a highlight to one side, that is the reel
 * being quietly turned into an ad. Don't.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const PANEL = { y: 1080, w: 386, h: 470 };
const LEFT = 110;
const RIGHT = 584;

const midOf = (x: number) => x + PANEL.w / 2;

const ROOMS: { x: number; label: string }[] = [
  { x: LEFT, label: "in the room" },
  { x: RIGHT, label: "at your table" },
];

/** The consulting room. Two chairs, a table, and someone else in it with you. */
const ConsultingRoom: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x + 44} y={PANEL.y + 372} width={298} height={6} rx={3} fill={T.line} />

    {/* Facing chairs — the whole reason people want this option. */}
    <g fill={T.ink}>
      <rect x={x + 74} y={PANEL.y + 214} width={18} height={112} rx={9} />
      <rect x={x + 74} y={PANEL.y + 316} width={92} height={16} rx={8} />
      <rect x={x + 80} y={PANEL.y + 330} width={10} height={44} rx={5} />
      <rect x={x + 152} y={PANEL.y + 330} width={10} height={44} rx={5} />

      <rect x={x + 294} y={PANEL.y + 214} width={18} height={112} rx={9} />
      <rect x={x + 220} y={PANEL.y + 316} width={92} height={16} rx={8} />
      <rect x={x + 226} y={PANEL.y + 330} width={10} height={44} rx={5} />
      <rect x={x + 298} y={PANEL.y + 330} width={10} height={44} rx={5} />
    </g>

    {/* A lamp, because a consulting room is a room and not a diagram. */}
    <g fill={T.bronze}>
      <rect x={x + 188} y={PANEL.y + 292} width={6} height={82} rx={3} />
      <path d={`M ${x + 168} ${PANEL.y + 292} L ${x + 214} ${PANEL.y + 292} L ${x + 205} ${PANEL.y + 262} L ${x + 177} ${PANEL.y + 262} Z`} />
    </g>
  </g>
);

/** The kitchen table. Same weight, same light, same size of drawing. */
const KitchenTable: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x + 44} y={PANEL.y + 372} width={298} height={6} rx={3} fill={T.line} />

    <g fill={T.ink}>
      <rect x={x + 52} y={PANEL.y + 306} width={282} height={14} rx={7} />
      <rect x={x + 70} y={PANEL.y + 320} width={12} height={54} rx={6} />
      <rect x={x + 304} y={PANEL.y + 320} width={12} height={54} rx={6} />

      {/* Chair, pushed in. */}
      <rect x={x + 238} y={PANEL.y + 236} width={14} height={70} rx={7} />
    </g>

    {/* Laptop, lit. The screen is the only warm thing in either panel. */}
    <g>
      <rect x={x + 108} y={PANEL.y + 220} width={116} height={86} rx={6} fill={T.ink} />
      <rect x={x + 116} y={PANEL.y + 228} width={100} height={70} rx={3} fill={T.band} />
      <rect x={x + 96} y={PANEL.y + 296} width={140} height={12} rx={6} fill={T.ink} />
    </g>

    <g fill={T.ember}>
      <rect x={x + 262} y={PANEL.y + 276} width={30} height={30} rx={5} />
      <path
        d={`M ${x + 292} ${PANEL.y + 284} a 9 9 0 0 1 0 16`}
        stroke={T.ember}
        strokeWidth={5}
        fill="none"
      />
    </g>
  </g>
);

/** A tick in a disc, dropped onto a panel corner. */
const Tick: React.FC<{ x: number; at: number; until?: number }> = ({ x, at, until }) => {
  const frame = useReelFrame();
  const on = smooth((frame - at) / 16);
  const off = until === undefined ? 0 : smooth((frame - until) / 12);
  const live = on * (1 - off);
  const cx = x + PANEL.w - 46;
  const cy = PANEL.y + 46;

  return (
    <g opacity={live} transform={`translate(${cx} ${cy - off * 60}) scale(${0.72 + live * 0.28})`}>
      <circle cx={0} cy={0} r={38} fill={T.bronze} />
      <path
        d="M -17 1 L -5 14 L 18 -12"
        stroke={T.paper}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
};

/** Scene one. Two rooms, one cursor, no loser. */
const TwoRooms: React.FC = () => {
  const frame = useReelFrame();

  // The cursor's whole journey. It hovers, commits, changes its mind, and
  // commits again — and nothing it leaves behind gets darker.
  const cx = interpolate(
    frame,
    [40, 96, 152, 196, 320],
    [1160, midOf(LEFT) - 10, midOf(LEFT) - 10, midOf(RIGHT) - 10, midOf(RIGHT) - 10],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE },
  );
  const cy =
    interpolate(frame, [40, 96], [1840, PANEL.y + 250], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE,
    }) + Math.sin(frame * 0.11) * 7 * smooth((frame - 96) / 30);

  return (
    <AbsoluteFill name="Two rooms" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[LEFT, RIGHT].map((x) => (
          <rect
            key={x}
            x={x}
            y={PANEL.y}
            width={PANEL.w}
            height={PANEL.h}
            rx={22}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
            opacity={smooth((frame - 10) / 26)}
          />
        ))}

        <g opacity={smooth((frame - 24) / 30)}>
          <ConsultingRoom x={LEFT} />
          <KitchenTable x={RIGHT} />
        </g>

        {ROOMS.map(({ x, label }) => (
          <text
            key={label}
            x={midOf(x)}
            y={PANEL.y + PANEL.h + 62}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={40}
            fill={T.ink}
            opacity={smooth((frame - 40) / 26)}
          >
            {label}
          </text>
        ))}

        {/* First it picks the room. Then it picks the table. Then both stay. */}
        <Tick x={LEFT} at={116} until={168} />
        <Tick x={RIGHT} at={210} />
        <Tick x={LEFT} at={262} />

        <g transform={`translate(${cx} ${cy})`} opacity={smooth((frame - 40) / 14)}>
          <path
            d="M 0 0 L 0 42 L 12 32 L 20 50 L 30 46 L 21 28 L 34 27 Z"
            fill={T.ink}
            stroke={T.paper}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>

        <Mug x={62} y={1858} color={T.slate} scale={0.62} />
      </svg>

      <Copy>
        <Beat color={T.ink}>In person or online. You pick.</Beat>
        <Sub at={236} color={T.bronze}>
          Neither one is the compromise.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

/** Scene two. Why the choice is clinical and not a preference. */
const WaitingRoom: React.FC = () => (
  <AbsoluteFill name="Waiting room" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Some people will never make it to a waiting room.
      </Beat>
      <Sub at={48} color={T.band} size={56}>
        That is part of the condition, not a failure of will.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const E03TheRoom: React.FC = () => (
  <AbsoluteFill name="E03 You choose the room" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={246} name="Two rooms">
        <TwoRooms />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={148} name="Waiting room">
        <WaitingRoom />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={188} name="End card">
        <ReelEnd
          code="E03"
          line="Every clinician on the list says which they offer before you book."
          signature="Pick the one you will actually turn up to."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
