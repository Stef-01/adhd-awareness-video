import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X14 — she found it on TikTok, then got the bill.
 *
 * Split screen. Left: a phone, scrolling — free, endless, frictionless. Right:
 * an invoice, filling one line at a time, slowly, the total climbing.
 *
 * Two speeds in one frame: how fast you can find out, and how slow you can get
 * an answer. The scroll never stops and the invoice never finishes, which is
 * the honest state of the thing rather than a resolution.
 *
 * This is the reel that answers the self-diagnosis argument by walking
 * straight through it — she names the pathway herself, and then names what it
 * cost. Nothing here mocks the pathway and nothing here endorses it.
 *
 * ⚠️ No age is stated in the sources. Do not invent one; the chassis takes
 * none. The invoice figures are illustrative of an Australian private
 * assessment and are not a quote for anything — no clinician on the list is
 * priced here.
 */

const PHONE = { x: 90, y: 1080, w: 400, h: 700 };
const BILL = { x: 550, y: 1080, w: 440, h: 700 };

const LINES = [
  ["Initial consultation", 480],
  ["Assessment, session one", 690],
  ["Assessment, session two", 690],
  ["Report and findings", 450],
  ["Review", 320],
] as const;

const rand = (i: number) => {
  const h = Math.sin(i * 37.7) * 6122.3;
  return h - Math.floor(h);
};

const SplitScreen: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  // Endless, frictionless, and it never stops.
  const scroll = Math.max(0, frame - 20) * 3.4;
  const shown = Math.max(0, Math.min(LINES.length, Math.floor((frame - 70) / 44)));
  const total = LINES.slice(0, shown).reduce((a, [, v]) => a + v, 0);

  return (
    <AbsoluteFill name="Split screen" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          {/* The phone. */}
          <rect x={PHONE.x} y={PHONE.y} width={PHONE.w} height={PHONE.h} rx={34} fill={T.ink} />
          <clipPath id="x14-screen">
            <rect x={PHONE.x + 14} y={PHONE.y + 14} width={PHONE.w - 28} height={PHONE.h - 28} rx={24} />
          </clipPath>
          <g clipPath="url(#x14-screen)">
            <rect x={PHONE.x + 14} y={PHONE.y + 14} width={PHONE.w - 28} height={PHONE.h - 28} fill={T.sInk} />
            {Array.from({ length: 26 }, (_, i) => {
              const y = PHONE.y + 30 + ((i * 240 - scroll) % (26 * 240));
              return (
                <g key={i}>
                  <rect x={PHONE.x + 30} y={y} width={PHONE.w - 60} height={150} rx={10} fill={T.panel} />
                  <rect x={PHONE.x + 46} y={y + 172} width={(0.4 + rand(i) * 0.5) * (PHONE.w - 92)} height={10} rx={5} fill={T.slate} />
                </g>
              );
            })}
          </g>

          {/* The invoice. */}
          <rect x={BILL.x} y={BILL.y} width={BILL.w} height={BILL.h} rx={12} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={BILL.x + 28} y={BILL.y + 58} fontFamily={grotesk} fontWeight={600} fontSize={22} letterSpacing={5} fill={T.muted}>
            INVOICE
          </text>
        </g>

        {LINES.map(([label, amount], i) => {
          const on = smooth((frame - 70 - i * 44) / 22);
          const y = BILL.y + 130 + i * 74;
          return (
            <g key={label} opacity={on}>
              <text x={BILL.x + 28} y={y} fontFamily={grotesk} fontWeight={500} fontSize={24} fill={T.slate}>
                {label}
              </text>
              <text
                x={BILL.x + BILL.w - 28}
                y={y}
                textAnchor="end"
                fontFamily={slab}
                fontWeight={700}
                fontSize={28}
                fill={T.ink}
              >
                ${amount}
              </text>
            </g>
          );
        })}

        <g opacity={up}>
          <rect x={BILL.x + 28} y={BILL.y + 540} width={BILL.w - 56} height={3} rx={1.5} fill={T.line} />
          <text x={BILL.x + 28} y={BILL.y + 600} fontFamily={grotesk} fontWeight={700} fontSize={28} fill={T.ink}>
            so far
          </text>
          <text
            x={BILL.x + BILL.w - 28}
            y={BILL.y + 606}
            textAnchor="end"
            fontFamily={slab}
            fontWeight={700}
            fontSize={52}
            fill={T.ember}
          >
            ${total.toLocaleString("en-AU")}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X14TheBill: React.FC = () => (
  <PersonReel
    code="X14"
    ground={T.stone}
    artefact={<SplitScreen />}
    hook="&ldquo;My whole anxiety is feeling that I&rsquo;m always behind on something. That&rsquo;s my feeling at all times.&rdquo;"
    hookColor={T.ink}
    cost="&ldquo;I first thought I had ADHD when it became more visible on social media, particularly on TikTok.&rdquo;"
    costColor={T.bronze}
    name="Abbie Chatfield"
    credential="Broadcaster and podcaster."
    moment="&ldquo;It&rsquo;s quite inaccessible, which is upsetting. I&rsquo;m very privileged to be able to do that.&rdquo;"
    quote="The medication is hard to get right — I'm still going to a psychiatrist to get that levelled out."
    source="Abbie Chatfield — Mamamia, 2022, and Now to Love, 2023"
    closing="How fast you can find out, and how slowly you can get an answer."
    signature="She describes the pathway honestly and unresolved, which is rarer than it should be."
  />
);
