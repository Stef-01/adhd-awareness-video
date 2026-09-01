import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const FIRST = "I need to let you know that I have been diagnosed with ADHD and I am sorry if it has affected my work.";
const SECOND = "Two things that would help me do this job better.";

const TYPE1_AT = 30;
const SELECT_AT = 140;
const DELETE_AT = 158;
const TYPE2_AT = 176;

/**
 * O04 — the email, rewritten.
 *
 * The brief's animation: the email writes itself one way, the whole body is
 * selected and deleted in one stroke, and it rewrites the other way. Same
 * email, same recipient, one reframe. The select-all is the entire animation
 * and it is also the entire advice.
 */
const TheEmail: React.FC = () => {
  const frame = useReelFrame();

  const t1 = Math.floor(smooth((frame - TYPE1_AT) / 84) * FIRST.length);
  const selected = frame >= SELECT_AT && frame < DELETE_AT;
  const deleted = frame >= DELETE_AT;
  const t2 = deleted
    ? Math.floor(smooth((frame - TYPE2_AT) / 54) * SECOND.length)
    : 0;
  const body = deleted ? SECOND.slice(0, t2) : FIRST.slice(0, Math.max(0, t1));
  const caret = Math.floor(frame / 13) % 2 === 0;

  return (
    <AbsoluteFill name="The email" style={{ backgroundColor: T.blueDeep }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={96} y={1060} width={888} height={620} rx={20} fill={T.bluePanel} />
        <line x1={96} y1={1152} x2={984} y2={1152} stroke={T.blueInk} strokeWidth={4} />
        <text
          x={136}
          y={1120}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill={T.tint}
          opacity={0.75}
        >
          To: your manager
        </text>
      </svg>

      <div
        style={{
          position: "absolute",
          left: 136,
          top: 1190,
          width: 808,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 44,
          lineHeight: 1.34,
          color: T.paper,
        }}
      >
        {/* The select-all highlight is the moment the reel exists for. */}
        <span
          style={{
            backgroundColor: selected ? T.tint : "transparent",
            color: selected ? T.ink : T.paper,
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone",
          }}
        >
          {body}
        </span>
        <span style={{ color: T.band, opacity: caret ? 1 : 0 }}>|</span>
      </div>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: T.paper,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Do you tell your boss?
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 600,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.16,
          color: T.tint,
          opacity: IN(frame, TYPE2_AT + 40, 24),
        }}
      >
        Same email. Same person. One reframe.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The three-part rule, stated plainly. */
const TheRule: React.FC = () => {
  const frame = useReelFrame();
  const rules = ["one person", "in writing", "what helps, not what is wrong"];
  return (
    <AbsoluteFill name="The rule" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {rules.map((r, i) => (
          <g key={r} opacity={smooth((frame - 24 - i * 26) / 24)}>
            <rect x={130} y={1140 + i * 150} width={16} height={94} rx={8} fill={T.ember} />
            <text
              x={186}
              y={1206 + i * 150}
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={54}
              fill={T.ink}
            >
              {r}
            </text>
          </g>
        ))}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 252,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 90,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.ink,
          opacity: IN(frame, 0, 18),
        }}
      >
        You do not owe anyone your diagnosis.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 48,
          lineHeight: 1.26,
          color: T.muted,
          opacity: IN(frame, 106, 26),
        }}
      >
        But you cannot get an adjustment for something nobody knows about.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const O04TellingWork: React.FC = () => (
  <AbsoluteFill name="O04 Telling work" style={{ backgroundColor: T.blueDeep }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={244} name="The email">
        <TheEmail />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={152} name="The rule">
        <TheRule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="O04"
          line="Ask for the adjustment, not for understanding."
          signature="For some workplaces disclosing is the wrong call. You get to decide which."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
