import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

/**
 * Scene one. The date arrives, sits there, and greys out. Nothing dramatic
 * happens — that is exactly the point, and why it hurts.
 */
const TheDate: React.FC = () => {
  const frame = useReelFrame();
  const past = smooth((frame - 96) / 40);
  const sway = Math.sin(frame * 0.1);

  return (
    <AbsoluteFill name="The date" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect
          x={196}
          y={1146}
          width={456}
          height={480}
          rx={26}
          fill="#FFFDF8"
          opacity={smooth((frame - 8) / 24)}
        />
        <rect
          x={196}
          y={1146}
          width={456}
          height={92}
          rx={26}
          fill={past ? "#8F829A" : "#9660D8"}
          opacity={smooth((frame - 8) / 24)}
        />
        <text
          x={424}
          y={1210}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={44}
          fill="#FFFDF8"
          opacity={smooth((frame - 16) / 24)}
        >
          MARCH
        </text>
        <text
          x={424}
          y={1440}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={190}
          fill="#2B193D"
          opacity={(1 - past * 0.62) * smooth((frame - 26) / 24)}
        >
          14
        </text>
        <text
          x={424}
          y={1552}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={40}
          fill="#7137B4"
          opacity={(1 - past * 0.62) * smooth((frame - 40) / 24)}
        >
          her birthday
        </text>

        {/* Ruled through, quietly, once the day has gone */}
        <rect
          x={230}
          y={1392}
          width={388 * past}
          height={11}
          rx={6}
          fill="#8F829A"
        />

        <g
          transform={`translate(846 ${1580 + sway * 5}) scale(2.5)`}
          opacity={smooth((frame - 58) / 28)}
        >
          <Adult
            color="#2B193D"
            armL={-6 + sway * 3}
            armR={6 - sway * 3}
            legL={5}
            legR={-5}
            headTilt={-8 + sway * 3}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 240,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You missed their birthday.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 66,
          lineHeight: 1.12,
          color: "#9660D8",
          opacity: IN(frame, 100, 26),
          translate: interpolate(frame, [100, 132], ["0px 22px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        And you love them enormously.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. Two panels, lit at the same time and held at the same weight,
 * because the reel's whole job is to refuse to pick between them.
 */
const BothTrue: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 26) / 34);

  return (
    <AbsoluteFill name="Both true" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[
          { x: 96, label: "you forgot", tone: "#D4BCFF" },
          { x: 580, label: "you care", tone: "#FFF0B5" },
        ].map((p, i) => (
          <g key={p.label} opacity={smooth((frame - 26 - i * 18) / 30)}>
            <rect
              x={p.x}
              y={1180}
              width={404}
              height={340}
              rx={22}
              fill="#3C2854"
              stroke={p.tone}
              strokeWidth={5}
            />
            <text
              x={p.x + 202}
              y={1372}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={56}
              fill={p.tone}
            >
              {p.label}
            </text>
          </g>
        ))}

        <text
          x={540}
          y={1370}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={800}
          fontSize={62}
          fill="#FFFDF8"
          opacity={up}
        >
          &amp;
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Both are true.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 600,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#FFF0B5",
          opacity: IN(frame, 96, 26),
        }}
      >
        Out of sight applies to people too. It is the most painful version of
        it.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The line to send to the person who thinks it was a message. */
const NotAMeasure: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not a measure"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 40,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        It is not a measure of how much you care.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#4F3076",
          opacity: IN(frame, 34, 24),
          translate: interpolate(frame, [34, 66], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        It never was. Send this to the person who thinks it was.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const K03NotBecauseYouDontCare: React.FC = () => (
  <AbsoluteFill
    name="K03 You didn't forget because you don't care"
    style={{ backgroundColor: "#FFF0B5" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={166} name="The date">
        <TheDate />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={158} name="Both true">
        <BothTrue />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={120} name="Not a measure">
        <NotAMeasure />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="K03"
          line="Forgetting is a mechanism. Loving them is not in question."
          signature="Both of you deserve to know which is which."
          send="Send this to the person who thinks you do not care."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
