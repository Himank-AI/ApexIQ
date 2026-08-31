"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { STRATEGY_COLORS, SIMULATION_SPEEDS } from "@/lib/constants/brand";
import type { SimulationControlsState, SimulationSpeed } from "@/types/simulation";
import type { StrategyAction } from "@/types/strategy";

const ACTIONS: StrategyAction[] = ["ATTACK", "CONSERVE", "DEFEND", "HOLD"];

export function SimulationControls({
  simulation,
  onStart,
  onPause,
  onReset,
  onSpeed,
  onAction,
}: {
  simulation: SimulationControlsState;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSpeed: (speed: SimulationSpeed) => void;
  onAction: (action: StrategyAction) => void;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-md border border-apex-border bg-apex-surface p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" onClick={onStart} disabled={simulation.running} aria-label="Start race">
          <Play size={12} /> Start race
        </Button>
        <Button onClick={onPause} disabled={!simulation.running} aria-label="Pause">
          <Pause size={12} /> Pause
        </Button>
        <Button onClick={onReset} aria-label="Reset simulation">
          <RotateCcw size={12} /> Reset
        </Button>
        <div className="ml-auto">
          <SegmentedControl
            label="Simulation speed"
            value={simulation.speed}
            onChange={onSpeed}
            options={SIMULATION_SPEEDS.map((s) => ({ value: s, label: `${s}x` }))}
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => onAction(action)}
            aria-label={`Simulate ${action}`}
            className="rounded-sm border px-3 py-1.5 text-[11px] tracking-[0.16em] uppercase"
            style={{
              color: STRATEGY_COLORS[action].fg,
              borderColor: STRATEGY_COLORS[action].border,
              background: STRATEGY_COLORS[action].bg,
            }}
          >
            Simulate {action}
          </button>
        ))}
      </div>
      <p className="text-[11px] text-apex-muted">
        Demo phase · {simulation.demoMode ? simulation.demoPhase.replaceAll("_", " ") : "Free run"} · tick{" "}
        {simulation.tick}
      </p>
    </div>
  );
}
