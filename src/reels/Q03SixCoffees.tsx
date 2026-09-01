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

/** One empty cup, from the side. Six of these and nothing else. */
const Cup: React.FC<{ x: number; y: number; ink: string }> = ({ x, y, ink }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M -54 -60 L -44 44 Q -42 62 -24 62 L 24 62 Q 42 62 44 44 L 54 -60 Z`}
      fill="none"
      stroke={ink}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <ellipse cx={0} cy={-60} rx={54} ry={13} fill="none" stroke={ink} strokeWidth={7} />
    <path
      d="M 50 -34 Q 84 -30 80 4 Q 76 32 46 30"
      fill="none"
      stroke={ink}
      strokeWidth={7}
      strokeLinecap="round"
    />
    {/* The ring left in the bottom. These have all been drunk. */}
    <ellipse cx={0} cy={44} rx={30} ry={7} fill={ink} opacity={0.28} />
  </g>
);

/**
 * Q03 — six coffees.
 *
 * The brief's animation is deliberately the smallest on the slate: the image
 * does not move at all. One word underneath it changes, once, and the joke
 * stops being a joke.
 */
const SixCups: React.FC = () => {
  const frame = useReelFrame();
  const swap = frame >= 128;
  // The label cross-fades rather than cutting, so the change is felt as a
  // reframing of the same picture rather than as a new card.
  const outgoing = 1 - smooth((frame - 128) / 9);
  const incoming = smooth((frame - 128) / 9);

  return (
    <AbsoluteFill name="Six cups" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} opacity={smooth((frame - 10 - i * 9) / 20)}>
            <Cup
              x={186 + (i % 3) * 354}
              y={1240 + Math.floor(i / 3) * 300}
              ink={swap ? T.deep : T.ink}
            />
          </g>
        ))}
      </svg>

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
          color: T.ink,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Six coffees.
      </Interactive.Div>

      {/* The one thing that changes in the entire reel. */}
      <div style={{ position: "absolute", left: 90, top: 500, height: 120 }}>
        <Interactive.Div
          name="The joke"
          style={{
            position: "absolute",
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: 76,
            lineHeight: 1.1,
            letterSpacing: -2,
            whiteSpace: "nowrap",
            color: T.bronze,
            opacity: IN(frame, 40, 22) * outgoing,
          }}
        >
          A personality.
        </Interactive.Div>

        <Interactive.Div
          name="The dose"
          style={{
            position: "absolute",
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 76,
            lineHeight: 1.1,
            letterSpacing: -2,
            whiteSpace: "nowrap",
            color: T.ember,
            opacity: incoming,
          }}
        >
          A dose.
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

/** What to do with it, which is the only actionable thing here. */
const SayTheNumber: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Say the number"
      style={{
        backgroundColor: T.ink,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 36,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
        }}
      >
        Caffeine is the most available stimulant in the country.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.16,
          color: T.band,
          opacity: IN(frame, 34, 24),
        }}
      >
        Say the real number at your assessment. It is information, not a
        confession.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const Q03SixCoffees: React.FC = () => (
  <AbsoluteFill name="Q03 Six coffees is a strategy" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={186} name="Six cups">
        <SixCups />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={124} name="Say the number">
        <SayTheNumber />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="Q03"
          line="A lot of undiagnosed adults find their own version of it."
          signature="Nobody is going to tell you off. They are going to write it down."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
