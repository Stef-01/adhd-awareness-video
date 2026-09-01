import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "C04";

const TheObjection: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill
      name="The objection"
      style={{ backgroundColor: w.base, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", paddingLeft: 84, paddingRight: 84 }}
    >
      <div
        style={{
          maxWidth: 800, backgroundColor: w.ink, color: w.base,
          fontFamily: grotesk, fontWeight: 700, fontSize: 74, lineHeight: 1.14,
          paddingTop: 40, paddingBottom: 40, paddingLeft: 46, paddingRight: 46,
          borderRadius: 52, borderBottomLeftRadius: 6,
          opacity: smooth(frame / 18),
          rotate: "-2deg",
          scale: `${0.8 + 0.2 * smooth(frame / 30)}`,
        }}
      >
        &ldquo;A real diagnosis cannot happen over a screen.&rdquo;
      </div>
    </AbsoluteFill>
  );
};

const Correct: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  const steps = ["two or three consults", "a full developmental history", "collateral from someone who knew you", "review over weeks, not minutes"];
  return (
    <AbsoluteFill name="Correct" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {steps.map((t, i) => {
          const on = smooth((frame - (18 + i * 26)) / 24);
          return (
            <g key={t} opacity={on} transform={`translate(${(1 - on) * -40} 0)`}>
              <circle cx={162} cy={1052 + i * 152} r={34} fill={w.accent} />
              <path
                d={`M 148 ${1054 + i * 152} L 158 ${1066 + i * 152} L 178 ${1040 + i * 152}`}
                stroke={w.base}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <text x={224} y={1068 + i * 152} fontFamily={grotesk} fontWeight={700} fontSize={42} fill={w.ink}>
                {t}
              </text>
            </g>
          );
        })}
      </svg>
      <Headline color={w.ink} size={98}>Correct. Which is why it is not one appointment.</Headline>
    </AbsoluteFill>
  );
};

const YourChoice: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 2);
  const on = smooth((frame - 24) / 40);
  return (
    <AbsoluteFill name="Your choice" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g opacity={on}>
          <rect x={110} y={1080} width={400} height={420} rx={22} fill={w.panel} />
          <rect x={176} y={1160} width={268} height={190} rx={14} fill={w.accent} />
          <rect x={266} y={1350} width={88} height={22} rx={8} fill={w.accent} />
          <text x={310} y={1444} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={44} fill="#FBFAF7">
            on a screen
          </text>
        </g>
        <g opacity={smooth((frame - 56) / 40)}>
          <rect x={570} y={1080} width={400} height={420} rx={22} fill={w.panel} />
          <g transform="translate(722 1296) scale(1.4)">
            <Adult color={w.accent} armL={12} armR={-12} legL={5} legR={-5} />
          </g>
          <g transform="translate(842 1296) scale(1.4)">
            <Adult color={w.accent} armL={12} armR={-12} legL={5} legR={-5} />
          </g>
          <text x={770} y={1444} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={44} fill="#FBFAF7">
            in the room
          </text>
        </g>
      </svg>
      <Headline color={w.ink} size={104}>And you pick which.</Headline>
      <Sub color={w.soft} at={92} top={620} size={54}>
        That choice is yours, not ours.
      </Sub>
    </AbsoluteFill>
  );
};

export const C04OnlineReal: React.FC = () => (
  <AbsoluteFill name="C04 Online assessment" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="The objection"><TheObjection /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={193} name="Correct"><Correct /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={161} name="Your choice"><YourChoice /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Same standard either way." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
