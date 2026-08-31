export interface TelemetryPoint {
  tMs: number;
  lap: number;
  progress: number;
  speedKph: number;
  energyPct: number;
  consumptionKw: number;
  accelG: number;
  brakePct: number;
  throttlePct: number;
  gapAheadS: number;
}

export interface SectorTelemetry {
  sector: 1 | 2 | 3;
  lastTimeS: number;
  bestTimeS: number;
  energyUsedPct: number;
}

export interface AnalyticsSnapshot {
  energyPerLap: { lap: number; kwh: number }[];
  energyBySector: { sector: number; kwh: number }[];
  overtakeAttempts: number;
  successfulOvertakes: number;
  missedOpportunities: number;
  strategyChanges: number;
  positionProgression: { lap: number; position: number }[];
  strategyAccuracyPct: number;
  energySavedPct: number;
  projectedRaceGainS: number;
}
