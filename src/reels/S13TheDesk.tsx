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
 * S13 — a desk, not a warehouse. Evidence grade T1.
 *
 * Device: artefact. Things are placed on a desk. Then one slides off the edge
 * with no cue and no fuss, and the desk is never cleared and nothing "fails" —
 * items just quietly stop being there. The first departure should be almost
 * unnoticeable, which is why it is the object already nearest the edge.
 *
 * Then the desk narrows along one axis only. That asymmetry is the useful part
 * of the finding: spatial d = 1.06 against verbal d = 0.43, so directions and
 * layouts are about twice the problem of a sentence.
 *
 * DO NOT SAY: "everyone with ADHD has poor working memory." Across 83 studies
 * executive deficits are neither necessary nor sufficient, and the end card
 * carries that rather than letting the desk imply otherwise.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const DESK = { x: 150, y: 1100, w: 780, h: 600 };
const NARROW_AT = 268;
/** 55% off one axis. The other does not move. */
const NARROW_TO = 351;

type Thing = { x: number; y: number; w: number; h: number; at: number; label: string };

const THINGS: Thing[] = [
  { x: 210, y: 1180, w: 110, h: 64, at: 40, label: "keys" },
  { x: 560, y: 1230, w: 150, h: 78, at: 74, label: "the note" },
  { x: 740, y: 1170, w: 130, h: 70, at: 108, label: "the date" },
  { x: 300, y: 1420, w: 160, h: 82, at: 142, label: "a name" },
  { x: 620, y: 1520, w: 120, h: 96, at: 176, label: "receipt" },
];

/** When each thing leaves, and which way. Nothing announces it. */
const EXITS: Record<number, { at: number; dx: number; dy: number }> = {
  2: { at: 206, dx: 320, dy: 0 },
  4: { at: 240, dx: 0, dy: 320 },
};

const Item: React.FC<{ i: number }> = ({ i }) => {
  const frame = useReelFrame();
  const thing = THINGS[i];
  const exit = EXITS[i];

  // Settle bounce on arrival.
  const arrive = smooth((frame - thing.at) / 18);
  const settle = interpolate(frame, [thing.at, thing.at + 14, thing.at + 26], [-26, 6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  // Forty frames, no cue, no acceleration. It is just not there afterwards.
  const gone = exit ? smooth((frame - exit.at) / 40) : 0;
  // The narrowing edge takes anything it passes with it.
  const swept =
    !exit && thing.x + thing.w > NARROW_TO + DESK.x - 40
      ? smooth((frame - NARROW_AT - 10) / 34)
      : 0;
  const off = Math.max(gone, swept);

  return (
    <g
      opacity={arrive * (1 - off)}
      transform={`translate(${(exit?.dx ?? 400) * off} ${(exit?.dy ?? 0) * off + settle})`}
    >
      <rect x={thing.x} y={thing.y} width={thing.w} height={thing.h} rx={10} fill={T.paper} />
      <text
        x={thing.x + 14}
        y={thing.y + thing.h / 2 + 10}
        fontFamily={grotesk}
        fontWeight={600}
        fontSize={26}
        fill={T.deep}
      >
        {thing.label}
      </text>
    </g>
  );
};

const TheDesk: React.FC = () => {
  const frame = useReelFrame();
  const w = interpolate(frame, [NARROW_AT, NARROW_AT + 50], [DESK.w, NARROW_TO], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const measured = smooth((frame - NARROW_AT - 40) / 28);

  return (
    <AbsoluteFill name="The desk" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect
          x={DESK.x}
          y={DESK.y}
          width={w}
          height={DESK.h}
          rx={16}
          fill={T.soft}
          stroke={T.deep}
          strokeWidth={4}
          opacity={smooth((frame - 12) / 26)}
        />

        {THINGS.map((thing, i) => (
          <Item key={thing.label} i={i} />
        ))}

        {/* The two axes, named, once the narrowing has happened. */}
        <g opacity={measured}>
          <text
            x={DESK.x}
            y={DESK.y - 26}
            fontFamily={slab}
            fontWeight={700}
            fontSize={32}
            fill={T.ember}
          >
            spatial · d = 1.06
          </text>
          <text
            x={DESK.x + NARROW_TO + 40}
            y={DESK.y + DESK.h / 2}
            fontFamily={slab}
            fontWeight={700}
            fontSize={32}
            fill={T.deep}
          >
            verbal · d = 0.43
          </text>
        </g>

        <Mug x={100} y={1866} color={T.deep} scale={0.58} />
      </svg>

      <Copy>
        <Beat color={T.ink}>You didn&rsquo;t forget it. It never got stored.</Beat>
        <Sub at={330} color={T.deep}>
          Working memory is the desk you hold things on, not the filing cabinet
          behind you.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const TwiceTheProblem: React.FC = () => (
  <AbsoluteFill name="Twice the problem" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Directions, layouts, where you put things.
      </Beat>
      <Sub at={48} color={T.band} size={56}>
        About twice the problem of remembering a sentence.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const S13TheDesk: React.FC = () => (
  <AbsoluteFill name="S13 A desk, not a warehouse" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={272} name="The desk">
        <TheDesk />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="Twice the problem">
        <TwiceTheProblem />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="S13"
          line="A normal score does not rule ADHD out."
          signature="Across 83 studies, executive deficits are neither necessary nor sufficient."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
