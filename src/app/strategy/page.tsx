"use client";

import { EnergyPanel } from "@/components/energy/EnergyPanel";
import { OvertakePanel } from "@/components/overtake/OvertakePanel";
import { StrategyReasoning } from "@/components/strategy/StrategyReasoning";
import { StrategyRecommendationCard } from "@/components/strategy/StrategyRecommendation";
import { StrategyTimeline } from "@/components/strategy/StrategyTimeline";
import { Panel } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";
import { useRace } from "@/hooks/useRace";

export default function StrategyPage() {
  const { snapshot } = useRace();
  const { race, strategy, overtake, lapPlan } = snapshot;
  const threats = race.competitors.map((car) => ({
    car,
    note:
      car.id === "p3"
        ? "Primary rival. Attack window scored on the back straight."
        : car.id === "p5"
          ? "Pressure from behind if we over-deploy."
          : "Clear air. Not in this fight.",
  }));

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 xl:grid-cols-2">
        <StrategyRecommendationCard recommendation={strategy} />
        <div className="flex flex-col gap-3">
          <Panel title="Current strategy">
            <div className="flex items-center justify-between">
              <Badge action={strategy.action}>{strategy.action}</Badge>
              <p className="num text-sm text-apex-muted">
                Lap {race.currentLap} / {race.totalLaps}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-apex-muted">{strategy.summary}</p>
          </Panel>
          <StrategyReasoning recommendation={strategy} />
        </div>
      </div>

      <Panel eyebrow="Plan" title="Lap-by-lap strategy timeline">
        <StrategyTimeline plan={lapPlan} currentLap={race.currentLap} />
      </Panel>

      <div className="grid gap-3 lg:grid-cols-2">
        <EnergyPanel energy={race.energy} history={race.energyHistory} />
        <OvertakePanel opportunity={overtake} />
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Panel title="Attack windows">
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between border-b border-apex-border pb-2">
              <span className="text-apex-muted">Main straight</span>
              <span className="num">S/F → T1 · high deploy</span>
            </li>
            <li className="flex justify-between border-b border-apex-border pb-2">
              <span className="text-apex-muted">Back straight</span>
              <span className="num text-apex-attack">Primary · next opportunity</span>
            </li>
            <li className="flex justify-between">
              <span className="text-apex-muted">Hairpin exit</span>
              <span className="num">Low probability · high energy cost</span>
            </li>
          </ul>
        </Panel>
        <Panel title="Competitor threats">
          <ul className="space-y-3">
            {threats.map(({ car, note }) => (
              <li key={car.id} className="flex gap-3 border-b border-apex-border pb-3 last:border-0 last:pb-0">
                <span className="num w-10 text-apex-intel">P{car.position}</span>
                <div>
                  <p className="text-sm">
                    #{car.number} {car.name}
                  </p>
                  <p className="text-sm text-apex-muted">{note}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Projected finish">
        <p className="text-sm text-apex-muted">
          If the current plan is held, ApexIQ projects a finish at{" "}
          <span className="text-apex-text">
            {race.energy.projectedFinishPct >= 0 ? "+" : ""}
            {race.energy.projectedFinishPct.toFixed(1)}% energy
          </span>
          , position <span className="text-apex-text">P{race.player.position}</span>. Aggressive
          deployment finishes at {race.energy.projectedAggressivePct.toFixed(1)}%. Conservative
          deployment finishes at {race.energy.projectedConservativePct.toFixed(1)}%.
        </p>
      </Panel>
    </div>
  );
}
