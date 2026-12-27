import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R20";

const Inbox: React.FC<{ n: number; split: number; scene: number }> = ({
  n,
  split,
  scene,
}) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={330} y={1040} width={420} height={290} rx={22} fill={w.ink} />
      <path
        d="M 330 1062 L 540 1216 L 750 1062"
        fill="none"
        stroke={w.base}
        strokeWidth={16}
        strokeLinejoin="round"
      />
      <circle cx={760} cy={1046} r={98} fill={w.accent} />
      <text
        x={760}
        y={1074}
        textAnchor="middle"
        fontFamily={slab}
        fontWeight={700}
        fontSize={n > 9999 ? 52 : 62}
        fill="#2B193D"
      >
        {n.toLocaleString("en-AU")}
      </text>
      {/* what the number is actually made of */}
      <g opacity={split}>
        <rect x={150} y={1440} width={780} height={70} rx={35} fill="#47325C" />
        <rect x={150} y={1440} width={780 * 0.9956} height={70} rx={35} fill={w.accent} />
        <text x={150} y={1570} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.ink}>
          read
        </text>
        <text x={930} y={1570} textAnchor="end" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.ink}>
          12,791
        </text>
        <text x={150} y={1634} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.soft}>
          replied to
        </text>
        <text x={930} y={1634} textAnchor="end" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.soft}>
          56
        </text>
      </g>
    </g>
  );
};

const Counting: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  const n = Math.round(smooth((frame - 20) / 110) * 12847);
  return (
    <AbsoluteFill name="Counting" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Inbox n={n} split={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Twelve thousand unread.</Headline>
    </AbsoluteFill>
  );
};

const TheSplit: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="The split" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Inbox n={12847} split={smooth((frame - 20) / 40)} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>You have read almost all of them.</Headline>
      <Whisper color={w.soft} at={70} top={640} size={50}>
        Reading was never the hard part.
      </Whisper>
    </AbsoluteFill>
  );
};

const TwoSystems: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Two systems" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={410}>Replying is a completely different system.</Headline>
      <Sub color={w.soft} at={36} top={790} size={58}>
        It needs a decision, a start, and an ending. That is three things you do
        not have spare.
      </Sub>
    </AbsoluteFill>
  );
};

export const R20Unread: React.FC = () => (
  <AbsoluteFill name="R20 Twelve thousand unread" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Counting"><Counting /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="The split"><TheSplit /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Two systems"><TwoSystems /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Not rudeness. Task initiation." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
