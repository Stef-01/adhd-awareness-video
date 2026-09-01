// Flat, chunky child figure that matches the ADHDme. mark's geometry.
// Deliberately faceless so it reads as "any kid".
export const Kid: React.FC<{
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
  armL = 20,
  armR = -20,
  legL = 8,
  legR = -8,
  headTilt = 0,
}) => {
  return (
    <g transform={`rotate(${lean} 0 52)`}>
      <g transform={`rotate(${armL} -13 -18)`}>
        <rect x={-19} y={-22} width={13} height={40} rx={6.5} fill={color} />
      </g>
      <g transform={`rotate(${armR} 13 -18)`}>
        <rect x={6} y={-22} width={13} height={40} rx={6.5} fill={color} />
      </g>
      <g transform={`rotate(${legL} -7 16)`}>
        <rect x={-14} y={10} width={14} height={44} rx={7} fill={color} />
      </g>
      <g transform={`rotate(${legR} 7 16)`}>
        <rect x={0} y={10} width={14} height={44} rx={7} fill={color} />
      </g>
      <rect x={-16} y={-28} width={32} height={48} rx={15} fill={color} />
      <g transform={`rotate(${headTilt} 0 -40)`}>
        <circle cx={0} cy={-46} r={21} fill={color} />
      </g>
    </g>
  );
};
