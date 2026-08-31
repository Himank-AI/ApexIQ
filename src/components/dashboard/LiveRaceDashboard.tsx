"use client";

import { EnergyPanel } from "@/components/energy/EnergyPanel";
import { OvertakePanel } from "@/components/overtake/OvertakePanel";
import { RaceStatusBar } from "@/components/dashboard/RaceStatusBar";
import { StrategyReasoning } from "@/components/strategy/StrategyReasoning";
import { StrategyRecommendationCard } from "@/components/strategy/StrategyRecommendation";
import { TrackMap } from "@/components/track/TrackMap";
import { Panel } from "@/components/ui/Panel";
import { useRace } from "@/hooks/useRace";

export function LiveRaceDashboard() {
  const { snapshot } = useRace();
  const { race, strategy, overtake } = snapshot;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.9fr)]">
        <Panel eyebrow="Track" title="Harbor Circuit · live positions" padded={false}>
          <TrackMap player={race.player} competitors={race.competitors} sector={race.sector} />
        </Panel>
        <div className="flex flex-col gap-3">
          <StrategyRecommendationCard recommendation={strategy} />
          <StrategyReasoning recommendation={strategy} />
        </div>
      </div>
      <RaceStatusBar race={race} />
      <div className="grid gap-3 lg:grid-cols-2">
        <EnergyPanel energy={race.energy} history={race.energyHistory} />
        <OvertakePanel opportunity={overtake} />
      </div>
    </div>
  );
}
