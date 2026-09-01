import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { Kid } from "../adhd/graphics/Kid";
import { smooth } from "../adhd/graphics/motion";
import { Beat, Copy, Turn } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const Clipboard: React.FC<{ ticks: number[]; board: string }> = ({
  ticks,
  board,
}) => (
  <g>
    <rect x={130} y={820} width={600} height={820} rx={22} fill={board} />
    <rect x={158} y={856} width={544} height={748} rx={10} fill="#FBFAF7" />
    <rect x={370} y={794} width={120} height={46} rx={14} fill={board} />
    {ticks.map((t, i) => (
      <g key={i}>
        <rect
          x={200}
          y={926 + i * 118}
          width={48}
          height={48}
          rx={8}
          fill="none"
          stroke={board}
          strokeWidth={6}
        />
        <rect
          x={276}
          y={940 + i * 118}
          width={360 - ((i * 53) % 130)}
          height={20}
          rx={10}
          fill="#DAD3C2"
        />
        <g transform={`translate(224 ${950 + i * 118}) scale(${t})`}>
          <path
            d="M -16 1 L -5 13 L 17 -13"
            stroke="#B0632C"
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      </g>
    ))}
  </g>
);

const TheForm: React.FC = () => {
  const frame = useReelFrame();
  const settle = smooth(frame / 26);

  return (
    <AbsoluteFill name="The form" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Clipboard board="#191A17" ticks={[0, 0, 0, 0, 0, 0]} />
        <g transform={`translate(890 ${1590 + Math.sin(frame * 0.2) * 8 * settle}) scale(2.0)`}>
          <Kid
            color="#191A17"
            armL={20 + Math.sin(frame * 0.2) * 14 * settle}
            armR={-20 - Math.sin(frame * 0.2) * 14 * settle}
            legL={8}
            legR={-8}
            headTilt={Math.sin(frame * 0.26) * 5 * settle}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 108,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 26], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        You took your child to be assessed.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Recognition: React.FC = () => {
  const frame = useReelFrame();
  const settle = smooth(frame / 26);
  const seen = smooth((frame - 112) / 30);

  return (
    <AbsoluteFill name="Recognition" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Dropped 150 units so its top clears the copy stack. It used to start
            at screen y 619, under a headline that ran to 650. */}
        <g transform="translate(0 150)">
          <Clipboard
            board="#E9D6B4"
            ticks={[0, 1, 2, 3, 4, 5].map((i) => smooth((frame - (10 + i * 17)) / 14))}
          />
        </g>
        <g transform={`translate(830 ${1596 + Math.sin(frame * 0.2) * 7 * settle}) scale(1.7)`}>
          <Kid color="#E9D6B4" armL={18} armR={-18} legL={7} legR={-7} />
        </g>
        <g
          transform={`translate(968 ${1572 + Math.sin(frame * 0.18 + 1.4) * 7 * settle}) scale(1.7)`}
          opacity={smooth((frame - 50) / 34)}
        >
          <Adult color="#E9D6B4" armL={12} armR={-12} legL={5} legR={-5} />
        </g>
        <g
          transform={`translate(968 ${1572 + Math.sin(frame * 0.18 + 1.4) * 7 * settle}) scale(1.7)`}
          opacity={seen}
        >
          <Adult color="#E0A458" armL={12} armR={-12} legL={5} legR={-5} />
        </g>
      </svg>

      {/* Was two absolutely-placed blocks at top 250 and top 636. The headline
          wrapped to four lines and ran to 650, so it collided with the turn and
          with the clipboard behind it. A flex stack cannot do that. */}
      <Copy>
        <Beat color="#FBFAF7">
          Halfway down, you stopped reading about them.
        </Beat>
        <Turn at={116} color="#E0A458">
          Every answer was about you.
        </Turn>
      </Copy>
    </AbsoluteFill>
  );
};

const HowCommon: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="How common" style={{ backgroundColor: "#B0632C" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const pop = smooth((frame - (18 + i * 13)) / 18);
          return (
            <g
              key={i}
              transform={`translate(${168 + i * 186} 1560) scale(${1.9 * pop})`}
              opacity={pop}
            >
              <Adult
                color={i === 2 ? "#191A17" : "#9C4E1E"}
                armL={12}
                armR={-12}
                legL={5}
                legR={-5}
              />
            </g>
          );
        })}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 280,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        It is one of the most common routes to an adult diagnosis there is.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D04Recognise: React.FC = () => {
  return (
    <AbsoluteFill name="D04 Diagnosed after your child" style={{ backgroundColor: "#E9D6B4" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={91} name="The form">
          <TheForm />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 6 })}
        />
        <TransitionSeries.Sequence durationInFrames={169} name="Recognition">
          <Recognition />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 6 })}
        />
        <TransitionSeries.Sequence durationInFrames={113} name="How common">
          <HowCommon />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 6 })}
        />
        <TransitionSeries.Sequence durationInFrames={206} name="End card">
          <ReelEnd code="D04" line="You are allowed to get yourself looked at too." />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
