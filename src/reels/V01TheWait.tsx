import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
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
 * Scene one. Bars of wildly different lengths, unlabelled by state on purpose —
 * the reel's claim is that it varies, so putting numbers on it would be the
 * exact thing the reel says nobody can honestly do.
 */
const ItVaries: React.FC = () => {
  const frame = useReelFrame();
  const bars = [0.28, 0.94, 0.52, 1.0, 0.16, 0.71, 0.4];
  const X0 = 140;
  const W = 720;

  return (
    <AbsoluteFill name="It varies" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {bars.map((b, i) => {
          const g = smooth((frame - 24 - i * 12) / 34);
          const y = 1148 + i * 78;
          return (
            <g key={i}>
              <rect x={X0} y={y} width={W} height={44} rx={10} fill="#3C2854" />
              <rect
                x={X0}
                y={y}
                width={W * b * g}
                height={44}
                rx={10}
                fill={b > 0.85 ? "#D4BCFF" : "#FFF0B5"}
              />
              <text
                x={X0 - 24}
                y={y + 33}
                textAnchor="end"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={28}
                fill="#8F829A"
                opacity={g}
              >
                {`clinic ${i + 1}`}
              </text>
            </g>
          );
        })}
        <text
          x={X0 + W}
          y={1730}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={34}
          fill="#D4BCFF"
          opacity={smooth((frame - 124) / 26)}
        >
          same condition, same country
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
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Here is the honest version of the wait.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 596,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.14,
          color: "#D4BCFF",
          opacity: IN(frame, 96, 26),
        }}
      >
        It varies enormously.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene two. Anyone quoting you a date has not looked at your area. */
const AnyoneWhoPromises: React.FC = () => {
  const frame = useReelFrame();
  const strike = smooth((frame - 52) / 30);

  return (
    <AbsoluteFill name="Anyone who promises" style={{ backgroundColor: "#FFF0B5" }}>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: 640,
        }}
      >
        <Interactive.Div
          name="The promise"
          style={{
            position: "relative",
            display: "inline-block",
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 1.02,
            letterSpacing: -3,
            color: "#2B193D",
            opacity: IN(frame, 0, 18),
          }}
        >
          &ldquo;Seen within four weeks.&rdquo;
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              height: 11,
              borderRadius: 6,
              width: `${strike * 100}%`,
              backgroundColor: "#9660D8",
            }}
          />
        </Interactive.Div>

        <Interactive.Div
          name="Sub"
          style={{
            marginTop: 40,
            maxWidth: 820,
            fontFamily: grotesk,
            fontWeight: 500,
            fontSize: 54,
            lineHeight: 1.26,
            color: "#4F3076",
            opacity: IN(frame, 84, 26),
            translate: interpolate(frame, [84, 116], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE,
            }),
          }}
        >
          Anyone promising you a date without knowing your area is guessing.
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

/** Scene three. What a vetted list is actually for. */
const WhatTheListDoes: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="What the list does"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 38,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        A vetted list cannot shorten the wait.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.16,
          color: "#4F3076",
          opacity: IN(frame, 34, 24),
          translate: interpolate(frame, [34, 66], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        It stops you burning six months on the wrong door.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const V01TheWait: React.FC = () => (
  <AbsoluteFill name="V01 The wait, honestly" style={{ backgroundColor: "#2B193D" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="It varies">
        <ItVaries />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={144} name="Anyone who promises">
        <AnyoneWhoPromises />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="What the list does">
        <WhatTheListDoes />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="V01"
          line="Nobody can promise you a date. We can tell you who is worth the wait."
          signature="Start with a door that opens."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
