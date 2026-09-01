// Adult counterpart to <Kid>: same flat language, but ~4.3 heads tall instead
// of ~2.9, so the two read as different generations side by side.
export const Adult: React.FC<{
  color: string;
  lean?: number;
  armL?: number;
  armR?: number;
  legL?: number;
  legR?: number;
  headTilt?: number;
}> = ({
  color,
  lean = 0,
  armL = 14,
  armR = -14,
  legL = 5,
  legR = -5,
  headTilt = 0,
}) => {
  return (
    <g transform={`rotate(${lean} 0 70)`}>
      <g transform={`rotate(${armL} -16 -38)`}>
        <rect x={-23} y={-42} width={14} height={54} rx={7} fill={color} />
      </g>
      <g transform={`rotate(${armR} 16 -38)`}>
        <rect x={9} y={-42} width={14} height={54} rx={7} fill={color} />
      </g>
      <g transform={`rotate(${legL} -8 14)`}>
        <rect x={-17} y={6} width={16} height={66} rx={8} fill={color} />
      </g>
      <g transform={`rotate(${legR} 8 14)`}>
        <rect x={1} y={6} width={16} height={66} rx={8} fill={color} />
      </g>
      <rect x={-19} y={-50} width={38} height={68} rx={18} fill={color} />
      <g transform={`rotate(${headTilt} 0 -58)`}>
        <circle cx={0} cy={-66} r={19} fill={color} />
      </g>
    </g>
  );
};
