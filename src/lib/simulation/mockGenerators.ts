import { PACK_KWH, TARGET_KWH_PER_LAP, BASE_KWH_PER_LAP, SESSION } from "@/lib/constants/brand";
import { progressToSector } from "@/lib/constants/track";
import { energyRequired, energyReserve, projectFinishEnergy } from "@/lib/calculations/energy";
import type { Competitor, EnergyLapSample, EnergyState, RaceState, VehicleState } from "@/types/race";
import type { LapStrategy, OvertakeOpportunity, StrategyRecommendation } from "@/types/strategy";
import type { AnalyticsSnapshot, TelemetryPoint } from "@/types/telemetry";
import { buildRecommendation } from "@/lib/calculations/strategyRules";

const TARGET_KWH = TARGET_KWH_PER_LAP;
const BASE_KWH = BASE_KWH_PER_LAP;

export function createPlayer(overrides: Partial<VehicleState> = {}): VehicleState {
  return {
    id: "player",
    name: SESSION.playerName,
    number: SESSION.playerCarNumber,
    team: SESSION.playerTeam,
    color: "#2dd4bf",
    isPlayer: true,
    position: 4,
    trackProgress: 0.41,
    speedKph: 241,
    energyPct: 42,
    tireWearPct: 38,
    sector: 2,
    gapToLeaderS: 4.8,
    gapAheadS: 0.7,
    gapBehindS: 1.4,
    ...overrides,
  };
}

export function generateCompetitors(playerProgress: number): Competitor[] {
  return [
    {
      id: "p2",
      name: "NAKAMURA",
      number: 4,
      team: "Northline",
      color: "#a78bfa",
      isPlayer: false,
      position: 2,
      trackProgress: (playerProgress + 0.085 + 1) % 1,
      speedKph: 236,
      energyPct: 44,
      tireWearPct: 41,
      sector: progressToSector((playerProgress + 0.085 + 1) % 1),
      gapToLeaderS: 1.6,
      gapAheadS: 1.6,
      gapBehindS: 2.5,
      threatLevel: "LOW",
      relativeSpeedKph: -4,
    },
    {
      id: "p3",
      name: "REYES",
      number: 27,
      team: "Volt Ridge",
      color: "#fb923c",
      isPlayer: false,
      position: 3,
      trackProgress: (playerProgress + 0.018 + 1) % 1,
      speedKph: 223,
      energyPct: 40,
      tireWearPct: 36,
      sector: progressToSector((playerProgress + 0.018 + 1) % 1),
      gapToLeaderS: 4.1,
      gapAheadS: 0.7,
      gapBehindS: 0.7,
      threatLevel: "HIGH",
      relativeSpeedKph: 18,
    },
    {
      id: "p5",
      name: "HART",
      number: 44,
      team: "Harbor Works",
      color: "#94a3b8",
      isPlayer: false,
      position: 5,
      trackProgress: (playerProgress - 0.032 + 1) % 1,
      speedKph: 238,
      energyPct: 45,
      tireWearPct: 33,
      sector: progressToSector((playerProgress - 0.032 + 1) % 1),
      gapToLeaderS: 6.2,
      gapAheadS: 1.4,
      gapBehindS: 2.1,
      threatLevel: "MEDIUM",
      relativeSpeedKph: -3,
    },
  ];
}

export function generateEnergyState(currentPct = 42, remainingLaps = 14): EnergyState {
  const requiredPct = Number(energyRequired(remainingLaps, TARGET_KWH, PACK_KWH).toFixed(1));
  const reservePct = Number(energyReserve(currentPct, requiredPct).toFixed(1));
  return {
    currentPct,
    requiredPct,
    reservePct,
    consumptionKwhPerLap: BASE_KWH,
    targetConsumptionKwhPerLap: TARGET_KWH,
    projectedFinishPct: Number(projectFinishEnergy(currentPct, remainingLaps, BASE_KWH, PACK_KWH).toFixed(1)),
    projectedAggressivePct: Number(projectFinishEnergy(currentPct, remainingLaps, BASE_KWH * 1.18, PACK_KWH).toFixed(1)),
    projectedBalancedPct: Number(projectFinishEnergy(currentPct, remainingLaps, BASE_KWH, PACK_KWH).toFixed(1)),
    projectedConservativePct: Number(projectFinishEnergy(currentPct, remainingLaps, BASE_KWH * 0.86, PACK_KWH).toFixed(1)),
  };
}

export function generateEnergyHistory(currentLap: number, currentPct: number): EnergyLapSample[] {
  const samples: EnergyLapSample[] = [];
  let energy = 100;
  for (let lap = 1; lap < currentLap; lap += 1) {
    const used = 1.72 + Math.sin(lap * 0.7) * 0.12 + (lap > 12 ? -0.08 : 0);
    energy -= (used / PACK_KWH) * 100;
    samples.push({
      lap,
      remainingPct: Number(energy.toFixed(1)),
      usedKwh: Number(used.toFixed(2)),
    });
  }
  samples.push({
    lap: currentLap,
    remainingPct: currentPct,
    usedKwh: BASE_KWH,
  });
  return samples;
}

export function generateOvertakeOpportunity(
  rival: Competitor,
  player: VehicleState,
  energyCostPct = 1.8,
  probabilityPct = 82,
): OvertakeOpportunity {
  return {
    rivalId: rival.id,
    rivalName: rival.name,
    rivalNumber: rival.number,
    rivalPosition: rival.position,
    gapS: player.gapAheadS,
    closingSpeedKph: rival.relativeSpeedKph,
    probabilityPct,
    energyCostPct,
    attackWindow: "NEXT STRAIGHT",
    attackWindowProgress: 0.42,
    expectedPosition: Math.max(1, player.position - 1),
    isActive: player.gapAheadS < 1.2 && rival.relativeSpeedKph > 6,
  };
}

export function generateInitialStrategy(): StrategyRecommendation {
  return buildRecommendation("ATTACK", {
    gapAhead: 0.7,
    closing: 18,
    inWindow: true,
    probability: 82,
    energyCost: 1.8,
    energy: generateEnergyState(),
    remainingLaps: 14,
  });
}

export function generateRaceState(): RaceState {
  const player = createPlayer();
  const competitors = generateCompetitors(player.trackProgress);
  const energy = generateEnergyState(player.energyPct, SESSION.totalLaps - 18);
  return {
    sessionName: SESSION.name,
    sessionId: SESSION.id,
    circuitName: SESSION.circuitName,
    connection: "SIMULATED",
    phase: "MID_RACE",
    currentLap: 18,
    totalLaps: SESSION.totalLaps,
    raceTimeS: 31 * 60 + 42,
    sector: 2,
    player,
    competitors,
    energy,
    energyHistory: generateEnergyHistory(18, 42),
    track: {
      id: SESSION.circuitId,
      name: SESSION.circuitName,
      lengthKm: SESSION.lengthKm,
      totalLaps: SESSION.totalLaps,
      currentSector: 2,
    },
  };
}

export function generateTelemetrySeed(player: VehicleState, lap: number): TelemetryPoint[] {
  const points: TelemetryPoint[] = [];
  for (let i = 0; i < 48; i += 1) {
    const progress = (player.trackProgress - (48 - i) * 0.008 + 1) % 1;
    points.push({
      tMs: i * 400,
      lap,
      progress,
      speedKph: player.speedKph - 20 + (i % 9) * 3,
      energyPct: player.energyPct + (48 - i) * 0.02,
      consumptionKw: 180 + (i % 7) * 8,
      accelG: ((i % 11) - 5) / 6,
      brakePct: i % 13 === 0 ? 70 : 8,
      throttlePct: 60 + (i % 5) * 6,
      gapAheadS: player.gapAheadS + (48 - i) * 0.008,
    });
  }
  return points;
}

export function generateLapPlan(currentLap: number): LapStrategy[] {
  const plan: LapStrategy[] = [];
  for (let lap = currentLap; lap <= Math.min(currentLap + 8, SESSION.totalLaps); lap += 1) {
    if (lap === 20 || lap === 21) {
      plan.push({ lap, action: "ATTACK", note: "Back-straight window vs #27" });
    } else if (lap <= 19) {
      plan.push({ lap, action: "CONSERVE", note: "Build reserve into the attack window" });
    } else if (lap === 22) {
      plan.push({ lap, action: "HOLD", note: "Re-stabilize consumption after the pass" });
    } else if (lap >= 29) {
      plan.push({ lap, action: "ATTACK", note: "Final-lap position defence / last push" });
    } else {
      plan.push({ lap, action: "HOLD", note: "Target consumption, watch #44" });
    }
  }
  return plan;
}

export function generateAnalytics(currentLap: number, position: number): AnalyticsSnapshot {
  const energyPerLap = Array.from({ length: currentLap }, (_, i) => ({
    lap: i + 1,
    kwh: Number((1.72 + Math.sin((i + 1) * 0.55) * 0.14 - (i > 14 ? 0.08 : 0)).toFixed(2)),
  }));
  return {
    energyPerLap,
    energyBySector: [
      { sector: 1, kwh: 0.61 },
      { sector: 2, kwh: 0.58 },
      { sector: 3, kwh: 0.39 },
    ],
    overtakeAttempts: 3,
    successfulOvertakes: 1,
    missedOpportunities: 1,
    strategyChanges: 6,
    positionProgression: Array.from({ length: currentLap }, (_, i) => ({
      lap: i + 1,
      position: i < 4 ? 6 : i < 11 ? 5 : i < 20 ? 4 : position,
    })),
    strategyAccuracyPct: 87,
    energySavedPct: 3.4,
    projectedRaceGainS: 2.1,
  };
}
