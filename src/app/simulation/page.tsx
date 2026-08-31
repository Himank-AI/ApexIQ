"use client";

import { LiveRaceDashboard } from "@/components/dashboard/LiveRaceDashboard";
import { SimulationControls } from "@/components/simulation/SimulationControls";
import { Panel } from "@/components/ui/Panel";
import { useRace } from "@/hooks/useRace";

export default function SimulationPage() {
  const { snapshot, start, pause, reset, setSpeed, applyAction, setDemoMode } = useRace();

  return (
    <div className="flex flex-col gap-3">
      <Panel eyebrow="Race simulator" title="Controlled stint">
        <p className="mb-4 text-sm text-apex-muted">
          The simulator is a TypeScript engine, not a trained model. Use it to walk a judge through
          energy decline, a closing rival, an attack window, and the resulting recommendation.
        </p>
        <SimulationControls
          simulation={snapshot.simulation}
          onStart={start}
          onPause={pause}
          onReset={reset}
          onSpeed={setSpeed}
          onAction={applyAction}
        />
        <label className="mt-4 flex items-center gap-2 text-[11px] tracking-[0.14em] text-apex-muted uppercase">
          <input
            type="checkbox"
            checked={snapshot.simulation.demoMode}
            onChange={(e) => setDemoMode(e.target.checked)}
          />
          Demo sequence
        </label>
      </Panel>
      <LiveRaceDashboard />
    </div>
  );
}
