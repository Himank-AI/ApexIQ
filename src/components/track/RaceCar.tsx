import { getPointAtProgress } from "@/lib/simulation/trackGeometry";

export function RaceCar({
  progress,
  color,
  number,
  isPlayer = false,
}: {
  progress: number;
  color: string;
  number: number;
  isPlayer?: boolean;
}) {
  const pt = getPointAtProgress(progress);
  const scale = isPlayer ? 1.15 : 1;

  return (
    <g
      className="car-move"
      transform={`translate(${pt.x} ${pt.y}) rotate(${pt.heading}) scale(${scale})`}
    >
      {isPlayer ? (
        <circle r="14" fill={color} opacity="0.16" />
      ) : null}
      <rect x="-9" y="-4" width="18" height="8" rx="2" fill={color} />
      <polygon points="9,-3 14,0 9,3" fill={color} />
      <text
        x="0"
        y="1.5"
        textAnchor="middle"
        fill="#061014"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="var(--font-ibm-mono)"
      >
        {number}
      </text>
    </g>
  );
}
