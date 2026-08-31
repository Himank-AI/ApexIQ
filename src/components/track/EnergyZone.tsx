import { ENERGY_ZONES } from "@/lib/constants/track";
import { getSegmentPoints, pointsToPath } from "@/lib/simulation/trackGeometry";

export function EnergyZone() {
  return (
    <g>
      {ENERGY_ZONES.map((zone) => {
        const d = pointsToPath(getSegmentPoints(zone.start, zone.end));
        return (
          <path
            key={zone.id}
            d={d}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.16"
          />
        );
      })}
    </g>
  );
}
