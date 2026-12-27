import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

// Twelve products, every one of them nearly full.
const SHELF = [
  { kind: "bottle", full: 0.92 }, { kind: "jar", full: 0.88 },
  { kind: "tube", full: 0.95 }, { kind: "bottle", full: 0.84 },
  { kind: "compact", full: 0.9 }, { kind: "tube", full: 0.97 },
  { kind: "jar", full: 0.86 }, { kind: "bottle", full: 0.93 },
  { kind: "tube", full: 0.82 }, { kind: "compact", full: 0.95 },
  { kind: "bottle", full: 0.89 }, { kind: "jar", full: 0.91 },
];

const Product: React.FC<{ kind: string; body: string; cap: string }> = ({
  kind,
  body,
  cap,
}) => {
  if (kind === "jar")
    return (
      <g>
        <rect x={-46} y={-56} width={92} height={78} rx={10} fill={body} />
        <rect x={-38} y={-72} width={76} height={20} rx={7} fill={cap} />
      </g>
    );
  if (kind === "tube")
    return (
      <g>
        <rect x={-26} y={-124} width={52} height={146} rx={12} fill={body} />
        <rect x={-16} y={-142} width={32} height={22} rx={6} fill={cap} />
      </g>
    );
  if (kind === "compact")
    return (
      <g>
        <circle cx={0} cy={-30} r={48} fill={body} />
        <circle cx={0} cy={-30} r={28} fill={cap} opacity={0.3} />
      </g>
    );
  return (
    <g>
      <rect x={-34} y={-108} width={68} height={130} rx={12} fill={body} />
      <rect x={-18} y={-136} width={36} height={30} rx={7} fill={cap} />
    </g>
  );
};

const Shelf: React.FC<{ shown: number; body: string; cap: string; plank: string }> = ({
  shown,
  body,
  cap,
  plank,
}) => (
  <g>
    {[0, 1].map((row) => (
      <rect key={row} x={110} y={1330 + row * 300} width={860} height={16} rx={8} fill={plank} />
    ))}
    {SHELF.map((p, i) => {
      const on = smooth((shown * 200 - i * 12) / 26);
      const row = Math.floor(i / 6);
      return (
        <g
          key={i}
          transform={`translate(${182 + (i % 6) * 148} ${1330 + row * 300}) scale(${on})`}
          opacity={on}
        >
          <Product kind={p.kind} body={body} cap={cap} />
        </g>
      );
    })}
  </g>
);

const TheShelf: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The shelf" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Shelf shown={smooth((frame - 14) / 90)} body="#2B193D" cap="#9660D8" plank="#2B193D" />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Twelve products. Not one of them finished.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const ThreeDays: React.FC = () => {
  const frame = useReelFrame();
  const runs = [
    { label: "the expensive serum", days: 3, start: 16 },
    { label: "the retinol everyone swears by", days: 2, start: 66 },
    { label: "the one from your feed", days: 4, start: 116 },
  ];
  return (
    <AbsoluteFill name="Three days" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {runs.map((r, i) => {
          const on = smooth((frame - r.start) / 22);
          const lit = Math.floor(Math.max(0, (frame - r.start - 14) / 7));
          return (
            <g key={r.label} opacity={on}>
              <text x={110} y={1216 + i * 210} fontFamily={grotesk} fontWeight={700} fontSize={40} fill="#FFF0B5">
                {r.label}
              </text>
              {Array.from({ length: 14 }, (_, d) => (
                <rect
                  key={d}
                  x={110 + d * 62}
                  y={1250 + i * 210}
                  width={48}
                  height={72}
                  rx={8}
                  fill={d < Math.min(r.days, lit) ? "#9660D8" : "#392651"}
                />
              ))}
            </g>
          );
        })}
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Buying it is the exciting part.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute", left: 90, top: 1330, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 52, lineHeight: 1.26, color: "#FFF0B5",
          opacity: interpolate(frame, [170, 194], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Day one. Day two. Day three. Then it stops being new.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Everyone: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Everyone else" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={310} y={1080} width={460} height={720} rx={46} fill="#2B193D" />
        <rect x={336} y={1118} width={408} height={644} rx={16} fill="#1C0F2B" />
        {[0, 1, 2].map((i) => {
          const on = smooth((frame - (20 + i * 26)) / 24);
          return (
            <g key={i} opacity={on}>
              <circle cx={412} cy={1200 + i * 210} r={44} fill="#FFF0B5" />
              <rect x={472} y={1176 + i * 210} width={200} height={18} rx={9} fill="#47325C" />
              <rect x={472} y={1206 + i * 210} width={140} height={18} rx={9} fill="#33204A" />
              <rect x={364} y={1258 + i * 210} width={352} height={92} rx={10} fill="#392651" />
            </g>
          );
        })}
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Meanwhile everyone else just keeps going.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NotVanity: React.FC = () => {
  const frame = useReelFrame();
  const lines = [
    { t: "You skipped it again.", size: 62, c: "#8F829A", start: 12 },
    { t: "You cannot keep up one simple routine.", size: 76, c: "#FFF0B5", start: 56 },
    { t: "What is actually wrong with you?", size: 92, c: "#9660D8", start: 100 },
  ];
  const shrink = smooth((frame - 100) / 50);
  return (
    <AbsoluteFill name="Not vanity" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={0} y={1810} width={1080} height={10} fill="#47325C" />
        <g transform={`translate(540 ${1700 + shrink * 22}) scale(${2.2 - shrink * 0.5})`}>
          <Adult color="#47325C" armL={10} armR={-10} legL={4} legR={-4} headTilt={-shrink * 12} />
        </g>
      </svg>
      {lines.map((l) => (
        <Interactive.Div
          key={l.t}
          name={l.t}
          style={{
            position: "absolute", left: 90, top: 250 + lines.indexOf(l) * 290, maxWidth: 780,
            fontFamily: grotesk, fontWeight: 800, fontSize: l.size, lineHeight: 1.02,
            letterSpacing: -3, color: l.c,
            opacity: interpolate(frame, [l.start, l.start + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            translate: interpolate(frame, [l.start, l.start + 32], ["0px 24px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          {l.t}
        </Interactive.Div>
      ))}
    </AbsoluteFill>
  );
};

const HowItShows: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="How it shows up"
      style={{
        backgroundColor: "#D4BCFF", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 44,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 104,
          lineHeight: 0.98, letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        Novelty. Then a wall. Then shame.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 56,
          lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [30, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        That loop is one of the most common ways ADHD shows up in women. It is
        almost never the thing anyone checks for.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D11Skincare: React.FC = () => (
  <AbsoluteFill name="D11 The shelf of unfinished products" style={{ backgroundColor: "#FFF0B5" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="The shelf"><TheShelf /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={177} name="Three days"><ThreeDays /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Everyone else"><Everyone /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Not vanity"><NotVanity /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="How it shows up"><HowItShows /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code="D11" line="You were never lazy about this." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
