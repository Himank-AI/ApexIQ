import { TRACK_SECTORS } from "@/lib/constants/track";
import { getPointAtProgress } from "@/lib/simulation/trackGeometry";
import type { SectorNumber } from "@/types/race";

export function SectorMarker({ active }: { active: SectorNumber }) {
  return (
    <g>
      {TRACK_SECTORS.map((sector) => {
        const pt = getPointAtProgress(sector.start);
        const on = sector.number === active;
        return (
          <g key={sector.number} transform={`translate(${pt.x} ${pt.y})`}>
            <circle r="7" fill={on ? "#2dd4bf" : "#111821"} stroke={on ? "#2dd4bf" : "#3d4a5c"} />
            <text
              y="3"
              textAnchor="middle"
              fill={on ? "#06201c" : "#c5ced8"}
              fontSize="7"
              fontWeight="700"
              fontFamily="var(--font-ibm-mono)"
            >
              {sector.number}
            </text>
          </g>
        );
      })}
    </g>
  );
}
