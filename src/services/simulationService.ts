import type { SimulationSnapshot, SimulationSpeed } from "@/types/simulation";
import type { StrategyAction } from "@/types/strategy";
import { SimulationEngine } from "@/lib/simulation/simulationEngine";
import { TICK_MS } from "@/lib/constants/brand";

type Listener = (snapshot: SimulationSnapshot) => void;

/**
 * Process-wide simulation feed.
 * UI consumes this service; swapping to WebSocket/REST later should not
 * require component rewrites — keep the same snapshot contract.
 */
class SimulationService {
  private engine: SimulationEngine;
  private listeners = new Set<Listener>();
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.engine = new SimulationEngine(false);
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.engine.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  getSnapshot(): SimulationSnapshot {
    return this.engine.getSnapshot();
  }

  start(): void {
    this.engine.start();
    this.ensureTimer();
    this.emit();
  }

  pause(): void {
    this.engine.pause();
    this.emit();
  }

  reset(): void {
    const demo = this.engine.getSnapshot().simulation.demoMode;
    this.engine.reset(demo);
    this.emit();
  }

  setSpeed(speed: SimulationSpeed): void {
    this.engine.setSpeed(speed);
    this.emit();
  }

  setDemoMode(enabled: boolean): void {
    this.engine.setDemoMode(enabled);
    this.engine.start();
    this.ensureTimer();
    this.emit();
  }

  applyAction(action: StrategyAction): void {
    this.engine.applyAction(action);
    this.emit();
  }

  clearForcedAction(): void {
    this.engine.clearForcedAction();
    this.emit();
  }

  private ensureTimer(): void {
    if (this.timer) return;
    this.timer = setInterval(() => {
      const snap = this.engine.getSnapshot();
      if (!snap.simulation.running) return;
      this.engine.tick(TICK_MS);
      this.emit();
    }, TICK_MS);
  }

  private emit(): void {
    const snapshot = this.engine.getSnapshot();
    this.listeners.forEach((listener) => listener(snapshot));
  }
}

export const simulationService = new SimulationService();
