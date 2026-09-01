import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * F02 — under 18, and the things we do not do.
 *
 * Device: counter. It opens as the service list every health website has —
 * four ticks, all reassuring — and then adds three lines with crosses and lets
 * those three be the ones still lit at the end. A health service animating its
 * own limitations is unusual enough to stop a scroll, and it is also the only
 * honest version of this graphic: ADHDme is a vetted list, so "we do not assess
 * anyone" is not modesty, it is the actual scope.
 */

const ROW_Y = 1030;
const ROW_H = 88;
const ICON_X = 152;
const TEXT_X = 206;

type Line = { text: string; cross?: boolean; at: number };

const LINES: Line[] = [
  { text: "Finds the clinicians who assess adults", at: 40 },
  { text: "Checks they have done the training", at: 62 },
  { text: "Interviews how they actually practise", at: 84 },
  { text: "Shows the price before you book", at: 106 },
  { text: "We do not assess anyone", cross: true, at: 176 },
  { text: "We do not diagnose anyone", cross: true, at: 198 },
  { text: "We do not see under-18s", cross: true, at: 220 },
];

/** When the ticks step back and let the crosses carry the frame. */
const DIM_AT = 258;

const Row: React.FC<{ line: Line; i: number }> = ({ line, i }) => {
  const frame = useReelFrame();
  const y = ROW_Y + i * ROW_H;
  const on = smooth((frame - line.at) / 22);

  // The ticks do not disappear — they recede to 0.22, which leaves the shape of
  // a normal service list visible underneath the three lines that matter.
  const faded = line.cross ? 1 : 1 - smooth((frame - DIM_AT) / 26) * 0.78;

  return (
    <g opacity={on * faded} transform={`translate(${(1 - on) * (line.cross ? 0 : -40)} ${(1 - on) * (line.cross ? 34 : 0)})`}>
      <circle cx={ICON_X} cy={y} r={26} fill={line.cross ? T.ember : T.bronze} />
      {line.cross ? (
        <g stroke={T.paper} strokeWidth={6} strokeLinecap="round">
          <line x1={ICON_X - 10} y1={y - 10} x2={ICON_X + 10} y2={y + 10} />
          <line x1={ICON_X + 10} y1={y - 10} x2={ICON_X - 10} y2={y + 10} />
        </g>
      ) : (
        <path
          d={`M ${ICON_X - 12} ${y + 1} L ${ICON_X - 3} ${y + 10} L ${ICON_X + 13} ${y - 9}`}
          stroke={T.paper}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}
      <text
        x={TEXT_X}
        y={y + 13}
        fontFamily={grotesk}
        fontWeight={line.cross ? 700 : 500}
        fontSize={34}
        fill={T.ink}
      >
        {line.text}
      </text>
    </g>
  );
};

/** Scene one. The list, and then the rest of the list. */
const TheList: React.FC = () => (
  <AbsoluteFill name="The list" style={{ backgroundColor: T.paper }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {LINES.map((line, i) => (
        <Row key={line.text} line={line} i={i} />
      ))}
      <Mug x={984} y={1856} color={T.slate} scale={0.62} />
    </svg>

    <Copy>
      <Beat color={T.ink}>Children aren&rsquo;t assessed online. And not by us.</Beat>
      <Sub at={230} color={T.bronze}>
        Here is the rest of the list.
      </Sub>
    </Copy>
  </AbsoluteFill>
);

/** Scene two. Never a dead end — the rule the whole parent funnel runs on. */
const WhereInstead: React.FC = () => (
  <AbsoluteFill name="Where instead" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={86}>
        Under 18 goes to a paediatric specialist.
      </Beat>
      <Sub at={48} color={T.band} size={56}>
        We will point you at the right one rather than pretend otherwise.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const F02UnderEighteen: React.FC = () => (
  <AbsoluteFill name="F02 Under 18" style={{ backgroundColor: T.paper }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={262} name="The list">
        <TheList />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Where instead">
        <WhereInstead />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={188} name="End card">
        <ReelEnd
          code="F02"
          line="Naming what we do not do is how you know what we do."
          signature="If you have hit three dead ends already, this one ends somewhere."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
