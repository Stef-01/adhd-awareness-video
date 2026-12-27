import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R32";
const CLAUSES = [
  "1.1  I accept that the same argument will happen again, and that it will not be about the dishes.",
  "1.2  I accept late fees as a standing monthly expense.",
  "1.3  I accept being described as having potential, indefinitely.",
  "2.1  I accept that I will apologise more often than anybody else in the room.",
  "2.2  I accept that I will not raise any of this with a doctor.",
];

const Doc: React.FC<{ scroll: number; ticked: number; scene: number }> = ({
  scroll,
  ticked,
  scene,
}) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={110} y={1040} width={860} height={600} rx={20} fill="#FFFDF8" />
      <text x={158} y={1118} fontFamily={slab} fontWeight={700} fontSize={36} fill="#2B193D">
        TERMS OF STAYING UNDIAGNOSED
      </text>
      <rect x={158} y={1140} width={764} height={4} fill="#EBE4D4" />
      <defs>
        <clipPath id="r32-clip">
          <rect x={130} y={1160} width={820} height={456} />
        </clipPath>
      </defs>
      <g clipPath="url(#r32-clip)">
        {CLAUSES.map((c, i) => (
          <foreignObject
            key={i}
            x={158}
            y={1186 + i * 150 - scroll * 396}
            width={764}
            height={140}
          >
            <div
              style={{
                fontFamily: grotesk,
                fontWeight: 500,
                fontSize: 33,
                lineHeight: 1.3,
                color: i === 4 ? "#9660D8" : "#4C3F58",
              }}
            >
              {c}
            </div>
          </foreignObject>
        ))}
      </g>
      <g opacity={ticked}>
        <rect x={110} y={1684} width={62} height={62} rx={12} fill={w.accent} />
        <path
          d="M 127 1715 L 139 1729 L 158 1701"
          stroke={w.base}
          strokeWidth={9}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <text x={196} y={1732} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.ink}>
          I have read and accepted
        </text>
      </g>
    </g>
  );
};

const TheScroll: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="The scroll" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Doc scroll={smooth((frame - 30) / 130)} ticked={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>Nobody read you the terms.</Headline>
    </AbsoluteFill>
  );
};

const AlreadyTicked: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Already ticked" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Doc scroll={1} ticked={smooth((frame - 24) / 30)} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>The box was already ticked.</Headline>
      <Whisper color={w.soft} at={60} top={560} size={48}>
        Read clause 2.2 again. That is the one that costs the most.
      </Whisper>
    </AbsoluteFill>
  );
};

const NeverAgreed: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Never agreed" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={108} top={410}>You never actually agreed to any of this.</Headline>
      <Sub color={w.soft} at={36} top={790} size={58}>
        It was just the default, for years, because nobody put the alternative
        in front of you.
      </Sub>
    </AbsoluteFill>
  );
};

export const R32Terms: React.FC = () => (
  <AbsoluteFill name="R32 Terms and conditions" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={182} name="The scroll"><TheScroll /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="Already ticked"><AlreadyTicked /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Never agreed"><NeverAgreed /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="You can withdraw consent." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
