import { ATTACK_ZONES } from "@/lib/constants/track";
import { getSegmentPoints, pointsToPath } from "@/lib/simulation/trackGeometry";

export function AttackZone() {
  return (
    <g>
      {ATTACK_ZONES.map((zone) => {
        const d = pointsToPath(getSegmentPoints(zone.start, zone.end));
        return (
          <path
            key={zone.id}
            d={d}
            fill="none"
            stroke="#34d399"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.22"
          />
        );
      })}
    </g>
  );
}
