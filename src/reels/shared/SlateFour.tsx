import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate } from "remotion";
import { grotesk, slab } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { T } from "../../theme";
import { Beat, Copy, Payoff, Sub } from "./Copy";
import { PatternCard } from "./PatternCard";
import { ReelEnd } from "./ReelEnd";
import { useReelFrame } from "./tempo";

/**
 * The slate-4 chassis. Three shapes, one file.
 *
 * docs/adhdme-reel-slate-4.md is a hundred reels across five series, and they
 * are three shapes wearing different clothes:
 *
 *   LivedEvidenceReel  LE — a named pattern, a ✗ panel, a ✓ panel, an exoneration
 *   InCommonReel       CM — a mechanism in rows, ending on two clauses
 *   BriefReel          AD SV RF — a finding, an artefact, a turn
 *
 * Writing a hundred bespoke files would produce a hundred slightly different
 * reels, and the thing that makes a numbered set work is that it is a set. This
 * is also the fourth time in two days that copy moved into props and went
 * invisible to layout-audit.mjs, so the audit learned all three shapes at the
 * same time these were written.
 *
 * THE RULES THESE ENFORCE, so nobody has to remember them ninety-seven times:
 *
 *   · the headline is `hard` — legible at frame 0, no rise (spec rule S1)
 *   · every reel names its recipient (S7)
 *   · CM ends on two clauses and the second removes blame, and nothing follows
 *     it. That is the block's only hard formal constraint and it is enforced
 *     here by there being no prop to put anything after it.
 *   · LE puts both panels on one screen. There is no prop to split them.
 *
 * LENGTHS. "s" 20s · "m" 22s · "l" 24s. Only the first scene changes; the
 * payoff and the end card are fixed, because a payoff that grows with the reel
 * is a payoff nobody reaches.
 */

const SCENE_ONE = { s: 290, m: 350, l: 410 } as const;
const PAYOFF = 140;
const END = 190;
export const slateFourFrames = (l: keyof typeof SCENE_ONE) =>
  SCENE_ONE[l] + PAYOFF + END - 12;

type Length = keyof typeof SCENE_ONE;

const Shell: React.FC<{
  name: string;
  code: string;
  length: Length;
  scene: React.ReactNode;
  payoff: React.ReactNode;
  endLine: string;
  endSignature: string;
  send: string;
}> = ({ name, code, length, scene, payoff, endLine, endSignature, send }) => (
  <AbsoluteFill name={name} style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE_ONE[length]} name="Finding">
        {scene}
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={PAYOFF} name="Payoff">
        {payoff}
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={END} name="End card">
        <ReelEnd code={code} line={endLine} signature={endSignature} send={send} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);

/** Two clauses. The second removes blame. Nothing follows it. */
const TwoClauses: React.FC<{ first: string; second: string }> = ({ first, second }) => (
  <AbsoluteFill name="Two clauses" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Sub at={0} color={T.band} size={54}>
        {first}
      </Sub>
      <Beat at={30} color={T.paper} size={82}>
        {second}
      </Beat>
    </Payoff>
  </AbsoluteFill>
);

// ── LE ───────────────────────────────────────────────────────────────────────

export const LivedEvidenceReel: React.FC<{
  name: string;
  code: string;
  length?: Length;
  headline: string;
  mechanism: string;
  looks: string[];
  helps: string[];
  first: string;
  second: string;
  endLine: string;
  endSignature: string;
  send: string;
}> = ({
  name, code, length = "m", headline, mechanism, looks, helps,
  first, second, endLine, endSignature, send,
}) => (
  <Shell
    name={name}
    code={code}
    length={length}
    endLine={endLine}
    endSignature={endSignature}
    send={send}
    payoff={<TwoClauses first={first} second={second} />}
    scene={
      <AbsoluteFill name="Pattern" style={{ backgroundColor: T.stone }}>
        <Copy>
          <Beat hard color={T.ink} size={86}>
            {headline}
          </Beat>
          <Sub at={30} color={T.muted} size={40}>
            {mechanism}
          </Sub>
        </Copy>
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <PatternCard y={940} kind="looks" at={90} height={92 + looks.length * 50} lines={looks} />
          <PatternCard
            y={940 + 122 + looks.length * 50}
            kind="helps"
            at={190}
            height={92 + helps.length * 50}
            lines={helps}
          />
        </svg>
      </AbsoluteFill>
    }
  />
);

// ── CM ───────────────────────────────────────────────────────────────────────

export const InCommonReel: React.FC<{
  name: string;
  code: string;
  length?: Length;
  headline: string;
  sub: string;
  rows: { label: string; note: string }[];
  first: string;
  second: string;
  endLine: string;
  endSignature: string;
  send: string;
}> = ({
  name, code, length = "m", headline, sub, rows,
  first, second, endLine, endSignature, send,
}) => {
  const Scene: React.FC = () => {
    const frame = useReelFrame();
    const top = 1000 - (rows.length - 3) * 100;
    return (
      <AbsoluteFill name="The loop" style={{ backgroundColor: T.stone }}>
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {rows.map((r, i) => {
            const on = smooth((frame - (70 + i * 80)) / 24);
            const y = top + i * 200;
            const last = i === rows.length - 1;
            return (
              <g key={r.label} opacity={on}>
                <rect x={90} y={y} width={900} height={160} rx={14} fill={T.paper} stroke={T.line} strokeWidth={3} />
                <rect x={90} y={y} width={10} height={160} rx={5} fill={last ? T.ember : T.axis} />
                <text x={140} y={y + 68} fontFamily={grotesk} fontWeight={800} fontSize={46} letterSpacing={-2} fill={T.ink}>
                  {r.label}
                </text>
                <text x={140} y={y + 122} fontFamily={grotesk} fontWeight={500} fontSize={32} fill={T.muted}>
                  {r.note}
                </text>
              </g>
            );
          })}
        </svg>
        <Copy>
          <Beat hard color={T.ink} size={92}>
            {headline}
          </Beat>
          <Sub at={30} color={T.muted} size={42}>
            {sub}
          </Sub>
        </Copy>
      </AbsoluteFill>
    );
  };
  return (
    <Shell
      name={name}
      code={code}
      length={length}
      endLine={endLine}
      endSignature={endSignature}
      send={send}
      payoff={<TwoClauses first={first} second={second} />}
      scene={<Scene />}
    />
  );
};

// ── AD · SV · RF ─────────────────────────────────────────────────────────────

/**
 * The artefact variants. Adding a sixth is fine; making one bespoke inside a
 * reel file is how the set stops being a set.
 */
export type Artefact =
  | { kind: "bars"; items: { label: string; pct: number }[]; note?: string }
  | { kind: "rows"; items: { label: string; note: string }[] }
  | { kind: "steps"; items: string[]; markLast?: boolean }
  | { kind: "stat"; value: string; caption: string; note?: string }
  | { kind: "ledger"; left: string; right: string; leftItems: string[]; rightItems: string[] };

const Art: React.FC<{ art: Artefact }> = ({ art }) => {
  const frame = useReelFrame();
  const on = (at: number) => smooth((frame - at) / 22);

  if (art.kind === "bars") {
    const h = 150 + art.items.length * 96 + (art.note ? 60 : 0);
    return (
      <g opacity={on(110)}>
        <rect x={90} y={940} width={900} height={h} rx={16} fill={T.ink} />
        {art.items.map((b, i) => {
          const w = interpolate(frame, [130 + i * 34, 190 + i * 34], [0, 760 * (b.pct / 100)], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <g key={b.label}>
              {/* One colour. Two bars in different colours imply a ranking, and
                  SV02's whole claim is that its two are equal. */}
              <rect x={140} y={1010 + i * 96} width={w} height={46} rx={8} fill={T.band} />
              <text x={140} y={1090 + i * 96} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.axis}>
                {b.label} · {b.pct}%
              </text>
            </g>
          );
        })}
        {art.note ? (
          <text x={140} y={940 + h - 40} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.grey}>
            {art.note}
          </text>
        ) : null}
      </g>
    );
  }

  if (art.kind === "rows") {
    return (
      <g opacity={on(110)}>
        <rect x={90} y={940} width={900} height={90 + art.items.length * 118} rx={16} fill={T.ink} />
        {art.items.map((r, i) => (
          <g key={r.label}>
            <text x={140} y={1022 + i * 118} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={T.paper}>
              {r.label}
            </text>
            <text x={140} y={1070 + i * 118} fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.band}>
              {r.note}
            </text>
          </g>
        ))}
      </g>
    );
  }

  if (art.kind === "steps") {
    return (
      <g opacity={on(110)}>
        <rect x={90} y={940} width={900} height={80 + art.items.length * 84} rx={16} fill={T.ink} />
        {art.items.map((t, i) => {
          const last = art.markLast && i === art.items.length - 1;
          return (
            <g key={t} opacity={smooth((frame - (130 + i * 40)) / 20)}>
              <rect x={140} y={1000 + i * 84} width={8} height={44} rx={4} fill={last ? T.ember : T.slate} />
              <text
                x={186}
                y={1036 + i * 84}
                fontFamily={grotesk}
                fontWeight={last ? 700 : 500}
                fontSize={36}
                fill={last ? T.band : T.paper}
              >
                {t}
              </text>
            </g>
          );
        })}
      </g>
    );
  }

  if (art.kind === "stat") {
    return (
      <g opacity={on(110)}>
        <rect x={90} y={940} width={900} height={art.note ? 340 : 280} rx={16} fill={T.ink} />
        <text x={140} y={1080} fontFamily={slab} fontWeight={700} fontSize={110} fill={T.band}>
          {art.value}
        </text>
        <text x={140} y={1150} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.paper}>
          {art.caption}
        </text>
        {art.note ? (
          <text x={140} y={1214} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.axis}>
            {art.note}
          </text>
        ) : null}
      </g>
    );
  }

  const rows = Math.max(art.leftItems.length, art.rightItems.length);
  return (
    <g opacity={on(110)}>
      <rect x={90} y={940} width={430} height={110 + rows * 62} rx={16} fill={T.ink} />
      <text x={126} y={1006} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={2} fill={T.grey}>
        {art.left}
      </text>
      {art.leftItems.map((t, i) => (
        <text key={t} x={126} y={1068 + i * 62} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.paper}>
          {t}
        </text>
      ))}
      <rect x={560} y={940} width={430} height={110 + rows * 62} rx={16} fill={T.ink} />
      <text x={596} y={1006} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={2} fill={T.grey}>
        {art.right}
      </text>
      {art.rightItems.map((t, i) => (
        <text key={t} x={596} y={1068 + i * 62} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.band}>
          {t}
        </text>
      ))}
    </g>
  );
};

export const BriefReel: React.FC<{
  name: string;
  code: string;
  length?: Length;
  headline: string;
  sub: string;
  art: Artefact;
  turnA: string;
  turnB: string;
  endLine: string;
  endSignature: string;
  send: string;
}> = ({
  name, code, length = "m", headline, sub, art,
  turnA, turnB, endLine, endSignature, send,
}) => (
  <Shell
    name={name}
    code={code}
    length={length}
    endLine={endLine}
    endSignature={endSignature}
    send={send}
    payoff={<TwoClauses first={turnA} second={turnB} />}
    scene={
      <AbsoluteFill name="Finding" style={{ backgroundColor: T.stone }}>
        <Copy>
          <Beat hard color={T.ink} size={86}>
            {headline}
          </Beat>
          <Sub at={30} color={T.muted} size={40}>
            {sub}
          </Sub>
        </Copy>
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {/* Lifted 60px. The artefacts are top-anchored rather than centred,
              because a short card centred in the zone leaves a hole between the
              copy and the card, and a hole in the middle reads as a mistake
              where space at the bottom reads as deliberate. */}
          <g transform="translate(0 -60)">
            <Art art={art} />
          </g>
        </svg>
      </AbsoluteFill>
    }
  />
);
