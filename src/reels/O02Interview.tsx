import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "O02";
const CONDITIONS = ["brand new", "high stakes", "one hour long", "someone watching"];

const Checklist: React.FC<{ shown: number; yes: boolean; title: string; scene: number }> = ({
  shown,
  yes,
  title,
  scene,
}) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <text x={130} y={1030} fontFamily={grotesk} fontWeight={800} fontSize={52} fill={w.ink}>
        {title}
      </text>
      {CONDITIONS.map((t, i) => {
        const on = smooth((shown * 200 - i * 32) / 30);
        return (
          <g key={t} opacity={on}>
            <rect x={130} y={1080 + i * 130} width={820} height={104} rx={16} fill={w.panel} />
            <g transform={`translate(196 ${1132 + i * 130})`}>
              <circle cx={0} cy={0} r={32} fill={yes ? w.accent : "#52514E"} />
              {yes ? (
                <path d="M -14 1 L -4 12 L 14 -10" stroke={w.base} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              ) : (
                <g stroke={w.base} strokeWidth={8} strokeLinecap="round">
                  <line x1={-11} y1={-11} x2={11} y2={11} />
                  <line x1={11} y1={-11} x2={-11} y2={11} />
                </g>
              )}
            </g>
            <text x={258} y={1148 + i * 130} fontFamily={grotesk} fontWeight={700} fontSize={42} fill="#FBFAF7">
              {t}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const TheInterview: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="The interview" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Checklist shown={smooth((frame - 26) / 110)} yes title="the interview" scene={0} />
      </svg>
      <Headline color={w.ink} size={98}>You are extraordinary in an interview.</Headline>
    </AbsoluteFill>
  );
};

const TheJob: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="The job" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Checklist shown={smooth((frame - 20) / 110)} yes={false} title="the actual job" scene={1} />
      </svg>
      <Headline color={w.ink} size={98}>And drowning by month four.</Headline>
    </AbsoluteFill>
  );
};

const SameBrain: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Same brain" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={420}>Same brain. Opposite conditions.</Headline>
      <Sub color={w.soft} at={34} top={720} size={58}>
        You are not a fraud. You are built for the hour and asked to do the
        decade.
      </Sub>
    </AbsoluteFill>
  );
};

export const O02Interview: React.FC = () => (
  <AbsoluteFill name="O02 Brilliant in the interview" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="The interview"><TheInterview /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={161} name="The job"><TheJob /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Same brain"><SameBrain /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Impostor syndrome, or an undiagnosed condition?" />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
