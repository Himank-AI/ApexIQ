"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { simulationService } from "@/services/simulationService";
import type { SimulationSnapshot, SimulationSpeed } from "@/types/simulation";
import type { StrategyAction } from "@/types/strategy";

interface RaceContextValue {
  snapshot: SimulationSnapshot;
  start: () => void;
  pause: () => void;
  reset: () => void;
  setSpeed: (speed: SimulationSpeed) => void;
  setDemoMode: (enabled: boolean) => void;
  applyAction: (action: StrategyAction) => void;
}

const RaceContext = createContext<RaceContextValue | null>(null);

export function RaceProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<SimulationSnapshot>(() => simulationService.getSnapshot());

  useEffect(() => {
    const unsub = simulationService.subscribe(setSnapshot);
    simulationService.start();
    return unsub;
  }, []);

  const value = useMemo<RaceContextValue>(
    () => ({
      snapshot,
      start: () => simulationService.start(),
      pause: () => simulationService.pause(),
      reset: () => simulationService.reset(),
      setSpeed: (speed) => simulationService.setSpeed(speed),
      setDemoMode: (enabled) => simulationService.setDemoMode(enabled),
      applyAction: (action) => simulationService.applyAction(action),
    }),
    [snapshot],
  );

  return <RaceContext.Provider value={value}>{children}</RaceContext.Provider>;
}

export function useRace(): RaceContextValue {
  const ctx = useContext(RaceContext);
  if (!ctx) {
    throw new Error("useRace must be used within RaceProvider");
  }
  return ctx;
}
