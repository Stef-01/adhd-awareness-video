import { grotesk, slab } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { type Way } from "./colorway";

/**
 * The year-in-review card. The first rows are funny; the last one is the
 * reason the reel exists, so it renders bigger and in the accent.
 */
export const WrappedCard: React.FC<{
  title: string;
  stats: [string, string][];
  shown: number;
  w: Way;
}> = ({ title, stats, shown, w }) => (
  <g>
    <rect x={130} y={880} width={820} height={820} rx={44} fill={w.panel} />
    <text x={540} y={982} textAnchor="middle" fontFamily={slab} fontWeight={700} fontSize={42} fill={w.accent}>
      {title}
    </text>
    {stats.map(([label, n], i) => {
      const on = smooth((shown * 200 - i * 36) / 34);
      const last = i === stats.length - 1;
      return (
        <g key={label} opacity={on} transform={`translate(0 ${(1 - on) * 24})`}>
          <text x={186} y={1116 + i * 142} fontFamily={grotesk} fontWeight={600} fontSize={38} fill="#FBFAF7">
            {label}
          </text>
          <text
            x={894}
            y={1132 + i * 142}
            textAnchor="end"
            fontFamily={slab}
            fontWeight={700}
            fontSize={last ? 92 : 64}
            fill={last ? w.accent : "#FBFAF7"}
          >
            {n}
          </text>
        </g>
      );
    })}
  </g>
);
