"use client";

import { Settings } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Nav } from "@/components/layout/Nav";
import { LiveDot } from "@/components/ui/LiveDot";
import { useRace } from "@/hooks/useRace";

export function Header() {
  const { snapshot, setDemoMode } = useRace();
  const { race, simulation, strategy } = snapshot;

  return (
    <header className="border-b border-apex-border bg-apex-surface/80 backdrop-blur-md">
      <div className="flex flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center justify-between gap-6 lg:justify-start">
          <Logo />
        </div>
        <div className="min-w-0 flex-1 lg:flex lg:justify-center">
          <Nav />
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[10px] tracking-[0.16em] uppercase">
          <LiveDot label={simulation.running ? "LIVE" : "PAUSED"} />
          <span className="hidden h-3 w-px bg-apex-border sm:block" />
          <span className="text-apex-muted">{race.sessionName}</span>
          <span className="text-apex-text">{race.circuitName}</span>
          <span className="rounded-sm border border-apex-border px-2 py-0.5 text-apex-muted">
            {race.connection}
          </span>
          <span className="rounded-sm border border-apex-border px-2 py-0.5 text-apex-muted">
            Engine · {strategy.source === "heuristic" ? "Heuristic" : "Optimizer"}
          </span>
          <button
            type="button"
            aria-pressed={simulation.demoMode}
            onClick={() => setDemoMode(!simulation.demoMode)}
            className={`rounded-sm border px-2 py-0.5 ${
              simulation.demoMode
                ? "border-apex-intel/50 text-apex-intel"
                : "border-apex-border text-apex-muted"
            }`}
          >
            Demo {simulation.demoMode ? "on" : "off"}
          </button>
          <span className="hidden items-center gap-2 text-apex-muted xl:inline-flex">
            <Settings size={12} aria-hidden />
            R. Chen · Strategy
          </span>
        </div>
      </div>
    </header>
  );
}
