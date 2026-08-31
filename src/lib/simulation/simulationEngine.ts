import { BASE_KWH_PER_LAP, LAP_DURATION_S, PACK_KWH, TELEMETRY_BUFFER, TICK_MS } from "@/lib/constants/brand";
import { approachingAttackZone, progressToSector } from "@/lib/constants/track";
import { formatProgressLabel } from "@/lib/simulation/trackGeometry";
import {
  accelAtProgress,
  brakeAtProgress,
  speedAtProgress,
  throttleAtProgress,
} from "@/lib/simulation/speedProfile";
import { consumptionForAction } from "@/lib/calculations/energy";
import { estimateEnergyCostPct, estimateOvertakeProbability } from "@/lib/calculations/overtake";
import { buildRecommendation, recommendAction } from "@/lib/calculations/strategyRules";
import { beatAt } from "@/lib/simulation/demoScript";
import {
  generateAnalytics,
  generateEnergyHistory,
  generateEnergyState,
  generateLapPlan,
  generateOvertakeOpportunity,
  generateRaceState,
  generateTelemetrySeed,
} from "@/lib/simulation/mockGenerators";
import type { SimulationSnapshot, SimulationSpeed } from "@/types/simulation";
import type { StrategyAction } from "@/types/strategy";
import { clamp } from "@/lib/utils/format";

function cloneSnapshot(snapshot: SimulationSnapshot): SimulationSnapshot {
  return structuredClone(snapshot);
}

function initialSnapshot(demoMode: boolean): SimulationSnapshot {
  const race = generateRaceState();
  const rival = race.competitors.find((c) => c.id === "p3")!;
  const strategy = demoMode
    ? buildRecommendation("HOLD", {
        gapAhead: 1.15,
        closing: 8,
        inWindow: false,
        probability: 48,
        energyCost: 1.6,
        energy: race.energy,
        remainingLaps: race.totalLaps - race.currentLap,
      })
    : recommendAction({
        player: race.player,
        rival,
        carBehind: race.competitors.find((c) => c.id === "p5"),
        energy: race.energy,
        remainingLaps: race.totalLaps - race.currentLap,
        totalLaps: race.totalLaps,
      });

  if (!demoMode) {
    race.player.gapAheadS = 0.7;
    rival.relativeSpeedKph = 18;
  } else {
    race.player.gapAheadS = 1.15;
    race.player.speedKph = 236;
    rival.relativeSpeedKph = 8;
  }

  return {
    race,
    strategy,
    overtake: generateOvertakeOpportunity(
      rival,
      race.player,
      strategy.energyCostPct,
      strategy.overtakeProbabilityPct,
    ),
    telemetry: generateTelemetrySeed(race.player, race.currentLap),
    lapPlan: generateLapPlan(race.currentLap),
    analytics: generateAnalytics(race.currentLap, race.player.position),
    simulation: {
      running: true,
      speed: 1,
      demoMode,
      demoPhase: "RACE_START",
      elapsedMs: 0,
      tick: 0,
      forcedAction: null,
    },
  };
}

export class SimulationEngine {
  private snapshot: SimulationSnapshot;
  private overtakesDone = 0;

  constructor(demoMode = false) {
    this.snapshot = initialSnapshot(demoMode);
  }

  getSnapshot(): SimulationSnapshot {
    return cloneSnapshot(this.snapshot);
  }

  start(): void {
    this.snapshot.simulation.running = true;
  }

  pause(): void {
    this.snapshot.simulation.running = false;
  }

  reset(demoMode = this.snapshot.simulation.demoMode): void {
    this.snapshot = initialSnapshot(demoMode);
    this.snapshot.simulation.running = false;
    this.overtakesDone = 0;
  }

  setSpeed(speed: SimulationSpeed): void {
    this.snapshot.simulation.speed = speed;
  }

  setDemoMode(enabled: boolean): void {
    this.reset(enabled);
    this.snapshot.simulation.demoMode = enabled;
  }

  applyAction(action: StrategyAction): void {
    this.snapshot.simulation.forcedAction = action;
    this.snapshot.strategy = buildRecommendation(action, {
      gapAhead: this.snapshot.race.player.gapAheadS,
      closing: this.snapshot.race.competitors.find((c) => c.id === "p3")?.relativeSpeedKph ?? 0,
      inWindow: approachingAttackZone(this.snapshot.race.player.trackProgress),
      probability: action === "ATTACK" ? 86 : 54,
      energyCost: action === "ATTACK" ? 1.8 : 0.6,
      energy: this.snapshot.race.energy,
      remainingLaps: this.snapshot.race.totalLaps - this.snapshot.race.currentLap,
    });
  }

  clearForcedAction(): void {
    this.snapshot.simulation.forcedAction = null;
  }

  tick(dtMs = TICK_MS): SimulationSnapshot {
    if (!this.snapshot.simulation.running) return this.getSnapshot();

    const scaled = dtMs * this.snapshot.simulation.speed;
    this.snapshot.simulation.elapsedMs += scaled;
    this.snapshot.simulation.tick += 1;
    this.snapshot.race.raceTimeS += scaled / 1000;

    if (this.snapshot.simulation.demoMode) {
      this.applyDemo(scaled);
    } else {
      this.applyPhysics(scaled);
    }

    this.pushTelemetry();
    this.refreshDerived();
    return this.getSnapshot();
  }

  private applyDemo(dtMs: number): void {
    const beat = beatAt(this.snapshot.simulation.elapsedMs);
    this.snapshot.simulation.demoPhase = beat.phase;
    const race = this.snapshot.race;
    const player = race.player;
    const rival = race.competitors.find((c) => c.id === "p3")!;
    const p2 = race.competitors.find((c) => c.id === "p2")!;
    const p5 = race.competitors.find((c) => c.id === "p5")!;

    const progressDelta = dtMs / 1000 / LAP_DURATION_S;
    const prev = player.trackProgress;
    player.trackProgress = (player.trackProgress + progressDelta) % 1;
    if (player.trackProgress < prev) {
      race.currentLap = Math.min(race.totalLaps, race.currentLap + 1);
    }

    const modeBias =
      beat.action === "ATTACK" ? 14 : beat.action === "CONSERVE" ? -10 : beat.action === "DEFEND" ? 4 : 0;
    player.speedKph = speedAtProgress(player.trackProgress, modeBias);
    player.sector = progressToSector(player.trackProgress);
    race.sector = player.sector;
    race.track.currentSector = player.sector;

    player.gapAheadS = lerp(player.gapAheadS, beat.gapAhead, 0.08);
    rival.relativeSpeedKph = lerp(rival.relativeSpeedKph, beat.closing, 0.1);

    const consume =
      consumptionForAction(BASE_KWH_PER_LAP, beat.action) * (dtMs / 1000 / LAP_DURATION_S) + beat.energyBias * 0.002;
    player.energyPct = clamp(player.energyPct - (consume / PACK_KWH) * 100, 8, 100);

    if (beat.phase === "OVERTAKE" || beat.phase === "HOLD_AFTER") {
      if (player.position === 4) {
        player.position = 3;
        rival.position = 4;
        this.overtakesDone = 1;
        this.snapshot.analytics.successfulOvertakes = 2;
      }
      rival.trackProgress = (player.trackProgress - 0.012 + 1) % 1;
      p5.trackProgress = (player.trackProgress - 0.04 + 1) % 1;
    } else {
      rival.trackProgress = (player.trackProgress + Math.max(0.006, player.gapAheadS * 0.026) + 1) % 1;
      p5.trackProgress = (player.trackProgress - 0.03 + 1) % 1;
    }
    p2.trackProgress = (player.trackProgress + 0.09) % 1;

    player.gapBehindS = beat.phase === "HOLD_AFTER" ? 1.1 : 1.4;
    rival.gapAheadS = Math.abs(player.gapAheadS);

    this.snapshot.strategy = buildRecommendation(beat.action, {
      gapAhead: Math.abs(player.gapAheadS),
      closing: rival.relativeSpeedKph,
      inWindow: beat.phase === "WINDOW_OPEN" || beat.phase === "ATTACK" || approachingAttackZone(player.trackProgress),
      probability: estimateOvertakeProbability({
        gapS: Math.abs(player.gapAheadS),
        closingSpeedKph: rival.relativeSpeedKph,
        energyReservePct: race.energy.reservePct,
        inAttackWindow: true,
        rivalDefense: 0.2,
      }),
      energyCost: 1.8,
      energy: race.energy,
      remainingLaps: race.totalLaps - race.currentLap,
    });
    this.snapshot.strategy.summary = beat.note;

    this.snapshot.overtake = generateOvertakeOpportunity(
      rival,
      player,
      1.8,
      this.snapshot.strategy.overtakeProbabilityPct,
    );
    this.snapshot.overtake.attackWindow = formatProgressLabel(0.45);
    this.snapshot.overtake.isActive = beat.phase === "WINDOW_OPEN" || beat.phase === "ATTACK";
    this.snapshot.overtake.expectedPosition = player.position === 3 ? 3 : 3;
  }

  private applyPhysics(dtMs: number): void {
    const race = this.snapshot.race;
    const player = race.player;
    const action = this.snapshot.simulation.forcedAction ?? this.snapshot.strategy.action;
    const progressDelta = dtMs / 1000 / LAP_DURATION_S;
    const prev = player.trackProgress;
    player.trackProgress = (player.trackProgress + progressDelta * (action === "ATTACK" ? 1.012 : action === "CONSERVE" ? 0.988 : 1)) % 1;
    if (player.trackProgress < prev) {
      race.currentLap = Math.min(race.totalLaps, race.currentLap + 1);
    }

    const modeBias = action === "ATTACK" ? 12 : action === "CONSERVE" ? -9 : action === "DEFEND" ? 5 : 0;
    player.speedKph = speedAtProgress(player.trackProgress, modeBias);
    player.sector = progressToSector(player.trackProgress);
    race.sector = player.sector;
    race.track.currentSector = player.sector;

    const consume = consumptionForAction(BASE_KWH_PER_LAP, action) * (dtMs / 1000 / LAP_DURATION_S);
    player.energyPct = clamp(player.energyPct - (consume / PACK_KWH) * 100, 6, 100);

    const gapDelta =
      action === "ATTACK" ? -0.018 : action === "CONSERVE" ? 0.01 : action === "DEFEND" ? 0.004 : 0.001;
    player.gapAheadS = clamp(player.gapAheadS + gapDelta * (dtMs / TICK_MS), -0.4, 3.2);
    player.gapBehindS = clamp(player.gapBehindS - gapDelta * 0.4 * (dtMs / TICK_MS), 0.3, 3.5);

    const rival = race.competitors.find((c) => c.id === "p3")!;
    const p2 = race.competitors.find((c) => c.id === "p2")!;
    const p5 = race.competitors.find((c) => c.id === "p5")!;
    rival.relativeSpeedKph = lerp(rival.relativeSpeedKph, action === "ATTACK" ? 16 : 4, 0.06);
    rival.trackProgress = (player.trackProgress + Math.max(0.004, player.gapAheadS * 0.025) + 1) % 1;
    p2.trackProgress = (player.trackProgress + 0.088) % 1;
    p5.trackProgress = (player.trackProgress - 0.03 + 1) % 1;

    if (player.gapAheadS < -0.12 && player.position === 4) {
      player.position = 3;
      rival.position = 4;
      this.overtakesDone += 1;
      this.snapshot.analytics.successfulOvertakes += 1;
      player.gapAheadS = 0.45;
    }

    const remaining = race.totalLaps - race.currentLap;
    this.snapshot.strategy = this.snapshot.simulation.forcedAction
      ? this.snapshot.strategy
      : recommendAction({
          player,
          rival,
          carBehind: p5,
          energy: race.energy,
          remainingLaps: remaining,
          totalLaps: race.totalLaps,
        });

    this.snapshot.overtake = generateOvertakeOpportunity(
      rival,
      player,
      estimateEnergyCostPct(player.gapAheadS, rival.relativeSpeedKph),
      this.snapshot.strategy.overtakeProbabilityPct,
    );
    this.snapshot.overtake.attackWindow = formatProgressLabel(player.trackProgress);
  }

  private pushTelemetry(): void {
    const { race } = this.snapshot;
    const p = race.player;
    const tMs = this.snapshot.telemetry.at(-1)?.tMs ?? 0;
    this.snapshot.telemetry.push({
      tMs: tMs + TICK_MS,
      lap: race.currentLap,
      progress: p.trackProgress,
      speedKph: Number(p.speedKph.toFixed(1)),
      energyPct: Number(p.energyPct.toFixed(2)),
      consumptionKw: 120 + throttleAtProgress(p.trackProgress) * 1.4,
      accelG: Number(accelAtProgress(p.trackProgress).toFixed(2)),
      brakePct: brakeAtProgress(p.trackProgress),
      throttlePct: throttleAtProgress(p.trackProgress),
      gapAheadS: Number(p.gapAheadS.toFixed(2)),
    });
    if (this.snapshot.telemetry.length > TELEMETRY_BUFFER) {
      this.snapshot.telemetry.splice(0, this.snapshot.telemetry.length - TELEMETRY_BUFFER);
    }
  }

  private refreshDerived(): void {
    const race = this.snapshot.race;
    const remaining = Math.max(0, race.totalLaps - race.currentLap);
    const action = this.snapshot.strategy.action;
    race.energy = generateEnergyState(Number(race.player.energyPct.toFixed(1)), remaining);
    race.energy.consumptionKwhPerLap = Number(consumptionForAction(BASE_KWH_PER_LAP, action).toFixed(2));
    const history = generateEnergyHistory(race.currentLap, race.player.energyPct);
    race.energyHistory = history;
    race.player.energyPct = race.energy.currentPct;
    this.snapshot.lapPlan = generateLapPlan(race.currentLap).map((row) =>
      row.lap === race.currentLap ? { ...row, action } : row,
    );
    this.snapshot.analytics.positionProgression = generateAnalytics(
      race.currentLap,
      race.player.position,
    ).positionProgression;
  }
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export const simulationEngine = new SimulationEngine(true);
