"use client";

import type { ReactNode } from "react";
import { METRIC_TOOLTIPS } from "@/lib/constants/brand";
import { formatTime } from "@/lib/utils/format";
import { Metric } from "@/components/ui/Metric";
import type { RaceState } from "@/types/race";

export function RaceStatusBar({ race }: { race: RaceState }) {

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-9">
      <StatusCell>
        <Metric label="Position" value={`P${race.player.position}`} tone="intel" />
      </StatusCell>
      <StatusCell>
        <Metric label="Lap" value={`${race.currentLap}`} unit={`/ ${race.totalLaps}`} />
      </StatusCell>
      <StatusCell>
        <Metric label="Gap ahead" value={race.player.gapAheadS.toFixed(2)} unit="s" />
      </StatusCell>
      <StatusCell>
        <Metric label="Gap behind" value={race.player.gapBehindS.toFixed(2)} unit="s" />
      </StatusCell>
      <StatusCell>
        <Metric label="Energy" value={race.energy.currentPct.toFixed(1)} unit="%" tone="intel" />
      </StatusCell>
      <StatusCell>
        <Metric
          label="Energy required"
          value={race.energy.requiredPct.toFixed(1)}
          unit="%"
          hint={METRIC_TOOLTIPS.energyRequired}
        />
      </StatusCell>
      <StatusCell>
        <Metric
          label="Energy reserve"
          value={`${race.energy.reservePct >= 0 ? "+" : ""}${race.energy.reservePct.toFixed(1)}`}
          unit="%"
          hint={METRIC_TOOLTIPS.energyReserve}
          tone={race.energy.reservePct >= 0 ? "attack" : "defend"}
        />
      </StatusCell>
      <StatusCell>
        <Metric label="Current speed" value={Math.round(race.player.speedKph)} unit="km/h" />
      </StatusCell>
      <StatusCell>
        <div className="flex items-end justify-between gap-3">
          <Metric label="Sector" value={race.sector} />
          <Metric label="Race time" value={formatTime(race.raceTimeS)} />
        </div>
      </StatusCell>
    </div>
  );
}

function StatusCell({ children }: { children: ReactNode }) {
  return <div className="rounded-md border border-apex-border bg-apex-surface px-3 py-3">{children}</div>;
}
