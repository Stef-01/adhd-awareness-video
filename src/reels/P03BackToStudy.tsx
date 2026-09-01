import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { slab } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * P03 — going back to study.
 *
 * Device: diptych. Both panels are on screen from the first frame and stay
 * there. In 1998 a scaffold of external structure assembles around the figure,
 * piece by piece. In 2026 the same figure stands in an empty frame and nothing
 * arrives — for the whole reel.
 *
 * The turn is the right-hand panel staying empty. It only works because the
 * two are simultaneous: cutting between them would make it a comparison, and
 * holding them together makes it an absence.
 */

const PANEL = { y: 1100, w: 410, h: 560 };
const THEN = 110;
const NOW = 560;

const mid = (x: number) => x + PANEL.w / 2;

/** The scaffolding, in the order it used to arrive. */
const PIECES = [70, 104, 138, 172];

const Panel: React.FC<{ x: number; year: string }> = ({ x, year }) => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 26);

  return (
    <g opacity={up}>
      <text
        x={mid(x)}
        y={1064}
        textAnchor="middle"
        fontFamily={slab}
        fontWeight={700}
        fontSize={56}
        fill={T.ink}
      >
        {year}
      </text>
      <rect
        x={x}
        y={PANEL.y}
        width={PANEL.w}
        height={PANEL.h}
        rx={18}
        fill={T.paper}
        stroke={T.line}
        strokeWidth={3}
      />
    </g>
  );
};

const Figure: React.FC<{ x: number; uniform: number }> = ({ x, uniform }) => {
  const frame = useReelFrame();
  const sway = Math.sin(frame * 0.09) * 2;

  return (
    <g
      transform={`translate(${mid(x)} 1500) scale(1.8)`}
      opacity={smooth((frame - 30) / 28)}
    >
      <Adult color={T.ink} armL={-8 + sway} armR={8 - sway} legL={6} legR={-6} />
      {/* The uniform is scaffolding too, so it only exists on the left. */}
      <rect x={-19} y={-30} width={38} height={22} rx={4} fill={T.bronze} opacity={uniform} />
    </g>
  );
};

const TwoEnrolments: React.FC = () => {
  const frame = useReelFrame();
  const piece = (i: number) => smooth((frame - PIECES[i]) / 24);

  return (
    <AbsoluteFill name="Two enrolments" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Panel x={THEN} year="1998" />
        <Panel x={NOW} year="2026" />

        {/* 1998: the bell, the timetable, the clock, the roll. */}
        <g opacity={piece(0)}>
          <path d="M 150 1200 a 32 32 0 0 1 64 0 l 8 26 h -80 z" fill={T.deep} />
          <circle cx={182} cy={1238} r={7} fill={T.deep} />
        </g>
        <g opacity={piece(1)}>
          <rect x={370} y={1156} width={112} height={84} rx={6} fill={T.tint} />
          {[0, 1, 2].map((r) => (
            <rect key={r} x={380} y={1172 + r * 22} width={92} height={6} rx={3} fill={T.deep} />
          ))}
        </g>
        <g opacity={piece(2)}>
          <circle cx={182} cy={1580} r={30} fill="none" stroke={T.deep} strokeWidth={6} />
          <line x1={182} y1={1580} x2={182} y2={1560} stroke={T.deep} strokeWidth={5} strokeLinecap="round" />
          <line x1={182} y1={1580} x2={198} y2={1588} stroke={T.deep} strokeWidth={5} strokeLinecap="round" />
        </g>
        <g opacity={piece(3)}>
          <rect x={372} y={1524} width={108} height={112} rx={6} fill={T.tint} />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={382} y={1542 + r * 24} width={12} height={12} rx={3} fill={T.deep} />
              <rect x={402} y={1546 + r * 24} width={66} height={6} rx={3} fill={T.deep} />
            </g>
          ))}
        </g>

        <Figure x={THEN} uniform={piece(0)} />
        {/* 2026: the same person, and nothing else. Ever. */}
        <Figure x={NOW} uniform={0} />

        <Mug x={100} y={1866} color={T.axis} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink}>You went back at 34 and hit exactly the same wall.</Beat>
        <Sub at={276} color={T.bronze}>
          You had not grown out of it. You had left the structure.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const WhereItRanOut: React.FC = () => (
  <AbsoluteFill name="Where it ran out" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        It is one of the most common moments people finally seek assessment.
      </Beat>
      <Sub at={52} color={T.band} size={56}>
        Going back to study. A promotion into management. A first child.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const P03BackToStudy: React.FC = () => (
  <AbsoluteFill name="P03 Going back to study" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={262} name="Two enrolments">
        <TwoEnrolments />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="Where it ran out">
        <WhereItRanOut />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="P03"
          line="Study got harder because the structure went."
          signature="The scaffolding came down. You did not change."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
