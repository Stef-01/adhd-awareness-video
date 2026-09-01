import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Z01 — eight jurisdictions, six answers. The strongest premise in the track.
 *
 * A map of Australia in flat brand colours, unlabelled. Each state carries one
 * number: its age floor. No legend, no key, no chart — eight numbers on eight
 * shapes and the fact that they do not match.
 *
 * The turn is the Northern Territory. It never fills. Everything around it
 * colours in and it stays paper-white for the last three seconds.
 *
 * ⚠️ DO NOT SAY "the NT has no reform" as a fact. It has not *announced* one,
 * which is a different claim and the only one we can make — RACGP says
 * advocacy there is ongoing. The shape is simply left blank and the copy says
 * "has not announced one". Do not put a zero or a cross on it.
 *
 * ⚕ Clinical sign-off before publishing, and REVIEW MONTHLY — this is the
 * fastest-moving reel on the slate. Every figure below is per-jurisdiction and
 * dated in the caption; when one moves, the reel is wrong.
 *
 * The map is schematic rather than cartographic: flat blocks in the house
 * language, arranged so the country is readable at a glance. It is not a
 * survey and should never be mistaken for one.
 */

type State = {
  id: string;
  points: string;
  label: string;
  /** Counts up to this. Non-numeric labels just fade in. */
  value?: number;
  at: number;
  lx: number;
  ly: number;
  /** Tasmania is too small to hold a number; its label sits beside it. */
  size?: number;
  anchor?: "middle" | "start";
};

const STATES: State[] = [
  { id: "WA", points: "120,1180 420,1180 420,1560 250,1620 120,1470", label: "10", value: 10, at: 40, lx: 250, ly: 1400 },
  { id: "NT", points: "420,1120 600,1120 600,1330 420,1330", label: "", at: 9999, lx: 510, ly: 1240 },
  { id: "SA", points: "420,1330 600,1330 620,1560 420,1560", label: "8", value: 8, at: 74, lx: 512, ly: 1460 },
  { id: "QLD", points: "600,1090 860,1090 880,1330 620,1360", label: "adults", at: 108, lx: 742, ly: 1240 },
  { id: "NSW", points: "620,1360 880,1330 900,1490 640,1520", label: "6", value: 6, at: 142, lx: 760, ly: 1440 },
  { id: "VIC", points: "640,1520 900,1490 880,1584 660,1604", label: "2026", at: 176, lx: 772, ly: 1562 },
  { id: "TAS", points: "770,1646 846,1646 850,1700 774,1700", label: "6", value: 6, at: 210, lx: 880, ly: 1692, size: 52, anchor: "start" },
];

const TheMap: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The map" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {STATES.map((s) => {
          const filled = smooth((frame - s.at) / 26);
          const blank = s.id === "NT";
          // Every number counts at once, to a different value.
          const shown = s.value
            ? Math.round(
                interpolate(frame, [s.at + 10, s.at + 44], [0, s.value], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              )
            : 0;

          return (
            <g key={s.id}>
              <polygon
                points={s.points}
                fill={blank ? T.paper : T.bronze}
                fillOpacity={blank ? 1 : 0.28 + filled * 0.72}
                stroke={T.ink}
                strokeWidth={5}
              />
              {!blank && (
                <text
                  x={s.lx}
                  y={s.ly}
                  textAnchor={s.anchor ?? "middle"}
                  fontFamily={s.value ? slab : grotesk}
                  fontWeight={700}
                  fontSize={s.size ?? (s.value ? 78 : 34)}
                  fill={s.anchor === "start" ? T.band : T.ink}
                  opacity={smooth((frame - s.at - 10) / 20)}
                >
                  {s.value ? shown : s.label}
                </text>
              )}
            </g>
          );
        })}

        {/* The one shape with nothing on it. It holds. */}
        <text
          x={510}
          y={1256}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={78}
          fill={T.slate}
          opacity={smooth((frame - 250) / 30) * 0.55}
        >
          &ndash;
        </text>
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          Whether your GP can diagnose you depends which state you are standing
          in.
        </Beat>
        <Sub at={300} color={T.band}>
          Same condition. Same country. Eight jurisdictions, six answers.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NotAnnounced: React.FC = () => (
  <AbsoluteFill name="Not announced" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={84}>
        The Northern Territory has not announced one.
      </Beat>
      <Sub at={52} color={T.paper} size={54}>
        Check what applies where you actually live before assuming you need a
        specialist.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z01EightJurisdictions: React.FC = () => (
  <AbsoluteFill name="Z01 Eight jurisdictions" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={280} name="The map">
        <TheMap />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Not announced">
        <NotAnnounced />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z01"
          line="Same condition. Same country. Six different answers."
          signature="Correct us in the comments by state — that thread is how we know when to re-cut this."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
