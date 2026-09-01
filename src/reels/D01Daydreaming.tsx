import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Kid } from "../adhd/graphics/Kid";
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
 * Scene one. Three kids going off like fireworks and one who isn't, all at
 * equal weight — then everything except the still one dims, which is the whole
 * argument: she was always there, she just never pulled focus.
 */
const Somewhere: React.FC = () => {
  const frame = useReelFrame();
  const sway = Math.sin(frame * 0.11);
  // The loud ones fade back rather than cutting, so the eye is led rather than
  // yanked. Starts at frame 74, well after the headline has landed.
  const recede = 1 - smooth((frame - 74) / 46) * 0.78;

  return (
    <AbsoluteFill name="Somewhere else" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <g opacity={recede}>
          {[150, 392, 900].map((x, i) => {
            const beat = Math.sin(frame * 0.22 + i * 2.1);
            return (
              <g
                key={x}
                transform={`translate(${x} ${1470 - Math.abs(beat) * 36}) scale(2.0)`}
              >
                <Kid
                  color="#E9D6B4"
                  armL={44 + beat * 34}
                  armR={-44 - beat * 34}
                  legL={-26 * beat}
                  legR={26 * beat}
                  lean={Math.sin(frame * 0.15 + i) * 6}
                />
              </g>
            );
          })}
        </g>

        {/* Her. Barely moving, hands in lap, looking at nothing in particular. */}
        <g transform="translate(614 1500) scale(2.2)">
          <Kid
            color="#E9D6B4"
            armL={-4 + sway * 3}
            armR={4 - sway * 3}
            legL={-6}
            legR={6}
            headTilt={-9 + sway * 3}
            lean={sway * 2}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 800,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        She was not disruptive.
      </Interactive.Div>

      <Interactive.Div
        name="Turn"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 800,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#E0A458",
          opacity: IN(frame, 82, 24),
          translate: interpolate(frame, [82, 112], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        She was somewhere else.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. A referral gate. The bouncing kids walk through it; the still one
 * arrives and simply stops, because nothing about her tripped the sensor.
 */
const TheGate: React.FC = () => {
  const frame = useReelFrame();
  // Two loud kids cross the gate on a stagger; she walks up and halts short.
  const cross = (delay: number) => smooth((frame - delay) / 70);
  const herWalk = smooth((frame - 40) / 64);

  return (
    <AbsoluteFill name="The gate" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {/* The gate: a doorway marked "referred" */}
        <rect x={742} y={1160} width={22} height={430} rx={11} fill="#191A17" />
        <rect x={946} y={1160} width={22} height={430} rx={11} fill="#191A17" />
        <rect x={742} y={1160} width={226} height={22} rx={11} fill="#191A17" />
        <text
          x={855}
          y={1122}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={40}
          fill="#6D3F1F"
        >
          referred
        </text>
        <line
          x1={60}
          y1={1590}
          x2={1020}
          y2={1590}
          stroke="#191A17"
          strokeWidth={6}
        />

        {/* Two loud ones, straight through */}
        {[0, 34].map((delay, i) => {
          const t = cross(delay);
          const beat = Math.sin(frame * 0.22 + i * 2);
          return (
            <g
              key={delay}
              transform={`translate(${180 + t * 760} ${1546 - Math.abs(beat) * 26}) scale(1.9)`}
              opacity={1 - smooth((t - 0.86) / 0.14)}
            >
              <Kid
                color="#B0632C"
                armL={40 + beat * 30}
                armR={-40 - beat * 30}
                legL={-24 * beat}
                legR={24 * beat}
              />
            </g>
          );
        })}

        {/* Her, stopping short of the gate */}
        <g
          transform={`translate(${150 + herWalk * 430} 1546) scale(1.9)`}
          opacity={smooth((frame - 34) / 26)}
        >
          <Kid
            color="#191A17"
            armL={-4}
            armR={4}
            legL={-5}
            legR={5}
            headTilt={-8}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 240,
          maxWidth: 800,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Hyperactivity is easy to spot.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 690,
          maxWidth: 800,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: IN(frame, 62, 26),
          translate: interpolate(frame, [62, 96], ["0px 22px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Inattention just looks like a quiet kid.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The line the whole reel exists to land. */
const NotReferred: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not referred"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 42,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 800,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Quiet kids do not get referred.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 800,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#FBFAF7",
          opacity: IN(frame, 32, 24),
          translate: interpolate(frame, [32, 64], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        So they turn up thirty years later, wondering what took so long.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D01Daydreaming: React.FC = () => (
  <AbsoluteFill
    name="D01 It looked like daydreaming"
    style={{ backgroundColor: "#191A17" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={150} name="Somewhere else">
        <Somewhere />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={161} name="The gate">
        <TheGate />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={113} name="Not referred">
        <NotReferred />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="D01"
          line="It was never nothing."
          send="Send this to whoever called her a daydreamer."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
