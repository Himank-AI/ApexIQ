import { TRACK_PATH } from "@/lib/simulation/trackGeometry";
import { getPointAtProgress } from "@/lib/simulation/trackGeometry";
import { AttackZone } from "@/components/track/AttackZone";
import { EnergyZone } from "@/components/track/EnergyZone";
import { SectorMarker } from "@/components/track/SectorMarker";
import { RaceCar } from "@/components/track/RaceCar";
import { CompetitorMarker } from "@/components/track/CompetitorMarker";
import type { Competitor, SectorNumber, VehicleState } from "@/types/race";

export function TrackMap({
  player,
  competitors,
  sector,
  compact = false,
}: {
  player: VehicleState;
  competitors: Competitor[];
  sector: SectorNumber;
  compact?: boolean;
}) {
  const start = getPointAtProgress(0);

  return (
    <div className={`relative h-full min-h-[280px] ${compact ? "" : "min-h-[420px]"}`}>
      <svg
        viewBox="0 0 1000 620"
        className="h-full w-full"
        role="img"
        aria-label="Harbor Circuit with live car positions"
      >
        <rect width="1000" height="620" fill="#070b10" />
        <EnergyZone />
        <AttackZone />
        <path d={TRACK_PATH} fill="none" stroke="#1c2530" strokeWidth="28" strokeLinejoin="round" />
        <path d={TRACK_PATH} fill="none" stroke="#2a3442" strokeWidth="18" strokeLinejoin="round" />
        <path
          d={TRACK_PATH}
          fill="none"
          stroke="#9aa7b5"
          strokeWidth="1.2"
          strokeDasharray="6 10"
          opacity="0.35"
        />
        <rect
          x={start.x - 3}
          y={start.y - 16}
          width="6"
          height="32"
          fill="#e8eef4"
          transform={`rotate(${start.heading} ${start.x} ${start.y})`}
        />
        <text x="40" y="48" fill="#8b95a3" fontSize="11" letterSpacing="3" fontFamily="var(--font-oxanium)">
          HARBOR CIRCUIT
        </text>
        <text x="40" y="68" fill="#5d6773" fontSize="10" letterSpacing="2" fontFamily="var(--font-ibm-mono)">
          3.42 km · 3 SECTORS · CLOCKWISE
        </text>
        <text x="40" y="580" fill="#34d399" fontSize="9" letterSpacing="2">
          ATTACK ZONE
        </text>
        <text x="40" y="596" fill="#fbbf24" fontSize="9" letterSpacing="2">
          ENERGY-SENSITIVE
        </text>
        <SectorMarker active={sector} />
        {competitors.map((car) => (
          <CompetitorMarker key={car.id} car={car} />
        ))}
        <RaceCar
          progress={player.trackProgress}
          color={player.color}
          number={player.number}
          isPlayer
        />
      </svg>
      {!compact ? (
        <div className="pointer-events-none absolute right-3 bottom-3 flex flex-col gap-1 text-[10px] tracking-[0.14em] text-apex-muted uppercase">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-sm bg-apex-intel" /> #{player.number} Apex
          </span>
          {competitors.map((car) => (
            <span key={car.id} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-sm" style={{ background: car.color }} /> #{car.number}{" "}
              {car.name}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
