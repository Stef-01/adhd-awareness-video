import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * TR11 — the map changed. Series TR, the feed.
 *
 * THE FASTEST-PERISHING REEL ON EITHER SLATE, and it is built to survive that
 * by being about the instability rather than the state of play.
 *
 * SOURCE: the Australasian ADHD Professionals Association prescribing
 * regulations page for Australia and New Zealand, read 31 August 2026 and
 * carrying "Updated: February 2026". Its own words: every state and territory
 * has different laws on stimulant prescribing, which "poses a problem for
 * patients moving between jurisdictions and for doctors engaging in
 * tele-psychiatry across jurisdictions" — and "some states/territories do not
 * honour prescriptions from other jurisdictions". Departmental information
 * ranges from well laid out to "increasingly vague".
 *
 * The one dated change on screen is the one the source states plainly: from
 * 1 December 2025, specialist GPs in Queensland are authorised to initiate,
 * modify and continue stimulant medication for adults aged 18 and over.
 *
 * WHAT IS DELIBERATELY NOT ON SCREEN: a state-by-state status table. Five
 * secondary sources gave five different maps, the professional body's own table
 * is six months behind, and three jurisdictions moved after it was published. A
 * map we cannot stand behind is worse than no map.
 *
 * DO NOT SAY that any reform is fully rolled out, or that a change for children
 * applies to adults. Several are one and not the other.
 *
 * REVIEW BY: one month after posting, and monthly after that.
 */

const ROWS = [
  { t: "Eight jurisdictions", s: "each with its own Schedule 8 law" },
  { t: "Some do not honour", s: "prescriptions written in another state" },
  { t: "Queensland, 1 Dec 2025", s: "specialist GPs may treat adults with ADHD" },
  { t: "The peak body's own table", s: "says 'Updated: February 2026'" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Not one system" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            Stimulant prescribing
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            Australasian ADHD Professionals Association
          </text>
          <rect x={152} y={1164} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - AT - i * STEP) / 24);
          const y = 1240 + i * 112;
          return (
            <g key={r.t} opacity={on}>
              <rect x={152} y={y - 26} width={14} height={14} rx={4} fill={T.ember} />
              <text x={196} y={y} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.ink}>
                {r.t}
              </text>
              <text x={196} y={y + 42} fontFamily={grotesk} fontWeight={500} fontSize={27} fill={T.slate}>
                {r.s}
              </text>
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={82}>
          There is no Australian system for this. There are eight.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="Six months behind" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        The authoritative table is six months out of date.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Not through anyone's fault. Three jurisdictions changed after it was published, and that is the actual story.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR11TheMapChanged: React.FC = () => (
  <AbsoluteFill name="TR11 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Six months behind">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR11"
          line="Check your own state, on the day, before you plan anything."
          signature="AADPA prescribing regulations, read 31 August 2026. If you move interstate, ask before you run out."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
