import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const Pair: React.FC<{
  a: string;
  b: string;
  accent: string;
  listTicks: number;
  turn: number;
}> = ({ a, b, accent, listTicks, turn }) => (
  <g>
    <rect x={0} y={1782} width={1080} height={10} fill={a} />
    {/* The one holding the list, arm out */}
    <g transform="translate(286 1607) scale(2.5)">
      <Adult
        color={accent}
        armL={-64}
        armR={-96}
        legL={5}
        legR={-5}
        headTilt={8}
      />
    </g>
    <g transform="translate(432 1398)">
      <rect x={0} y={0} width={158} height={200} rx={12} fill={accent} />
      <rect x={16} y={16} width={126} height={168} rx={7} fill="#FBFAF7" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={listTicks > i ? 1 : 0.2}>
          <rect
            x={32}
            y={34 + i * 36}
            width={20}
            height={20}
            rx={4}
            fill="#191A17"
          />
          <rect
            x={62}
            y={39 + i * 36}
            width={62}
            height={11}
            rx={5}
            fill="#C3C2B7"
          />
        </g>
      ))}
    </g>
    {/* The one being managed, turning away */}
    <g transform="translate(818 1607) scale(2.5)">
      <Adult
        color={b}
        armL={16}
        armR={-16}
        legL={5}
        legR={-5}
        headTilt={-16 - turn * 12}
        lean={-turn * 5}
      />
    </g>
  </g>
);

const TheDynamic: React.FC = () => {
  const frame = useReelFrame();
  const ticks = Math.floor(smooth((frame - 30) / 80) * 4);
  return (
    <AbsoluteFill name="The dynamic" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Pair
          a="#191A17"
          b="#191A17"
          accent="#B0632C"
          listTicks={ticks}
          turn={smooth((frame - 60) / 60)}
        />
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
          fontSize: 92,
          lineHeight: 0.99,
          letterSpacing: -3,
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
        Your partner has started managing you.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 572,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 56,
          lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: interpolate(frame, [44, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        And you both hate it.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheLoop: React.FC = () => {
  const frame = useReelFrame();
  const draw = smooth((frame - 40) / 70);
  return (
    <AbsoluteFill name="The loop" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <path
          d="M 380 1180 A 180 180 0 0 1 740 1180"
          fill="none"
          stroke="#B0632C"
          strokeWidth={16}
          strokeLinecap="round"
          strokeDasharray={566}
          strokeDashoffset={566 * (1 - draw)}
        />
        <path
          d="M 740 1180 L 706 1128 L 768 1124 Z"
          fill="#B0632C"
          opacity={draw > 0.94 ? 1 : 0}
        />
        <path
          d="M 740 1180 A 180 180 0 0 1 380 1180"
          fill="none"
          stroke="#E9D6B4"
          strokeWidth={16}
          strokeLinecap="round"
          strokeDasharray={566}
          strokeDashoffset={566 * (1 - Math.max(0, (draw - 0.45) / 0.55))}
        />
        <path
          d="M 380 1180 L 414 1232 L 352 1236 Z"
          fill="#E9D6B4"
          opacity={draw > 0.99 ? 1 : 0}
        />
        <Pair a="#E9D6B4" b="#E9D6B4" accent="#B0632C" listTicks={4} turn={1} />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FBFAF7",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        They chase. You resent being chased. They resent having to chase.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NotSignedUp: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Not signed up" style={{ backgroundColor: "#B0632C" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Pair a="#191A17" b="#191A17" accent="#191A17" listTicks={0} turn={0} />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Neither of you signed up for that.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 560,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#F7EFE3",
          opacity: interpolate(frame, [40, 64], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        A diagnosis does not undo it overnight. It does stop it being a trial of
        your character.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const K01Manager: React.FC = () => (
  <AbsoluteFill
    name="K01 Partner as manager"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="The dynamic">
        <TheDynamic />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={169} name="The loop">
        <TheLoop />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={132} name="Not signed up">
        <NotSignedUp />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={177} name="End card">
        <ReelEnd
          code="K01"
          line="It is not a character flaw. It is undiagnosed."
          send="Send this to your partner."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
