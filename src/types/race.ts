export type RacePhase =
  | "FORMATION"
  | "GREEN"
  | "MID_RACE"
  | "FINAL_LAPS"
  | "FINISHED";

export type ConnectionStatus = "SIMULATED" | "LIVE" | "DISCONNECTED";

export type ThreatLevel = "LOW" | "MEDIUM" | "HIGH";

export type SectorNumber = 1 | 2 | 3;

export interface Point {
  x: number;
  y: number;
}

export interface TrackZone {
  id: string;
  label: string;
  start: number;
  end: number;
}

export interface TrackSector {
  number: SectorNumber;
  start: number;
  end: number;
  label: string;
}

export interface VehicleState {
  id: string;
  name: string;
  number: number;
  team: string;
  color: string;
  isPlayer: boolean;
  position: number;
  trackProgress: number;
  speedKph: number;
  energyPct: number;
  tireWearPct: number;
  sector: SectorNumber;
  gapToLeaderS: number;
  gapAheadS: number;
  gapBehindS: number;
}

export interface Competitor extends VehicleState {
  threatLevel: ThreatLevel;
  relativeSpeedKph: number;
}

export interface EnergyState {
  currentPct: number;
  requiredPct: number;
  reservePct: number;
  consumptionKwhPerLap: number;
  targetConsumptionKwhPerLap: number;
  projectedFinishPct: number;
  projectedAggressivePct: number;
  projectedBalancedPct: number;
  projectedConservativePct: number;
}

export interface EnergyLapSample {
  lap: number;
  remainingPct: number;
  usedKwh: number;
}

export interface TrackState {
  id: string;
  name: string;
  lengthKm: number;
  totalLaps: number;
  currentSector: SectorNumber;
}

export interface RaceState {
  sessionName: string;
  sessionId: string;
  circuitName: string;
  connection: ConnectionStatus;
  phase: RacePhase;
  currentLap: number;
  totalLaps: number;
  raceTimeS: number;
  sector: SectorNumber;
  player: VehicleState;
  competitors: Competitor[];
  energy: EnergyState;
  energyHistory: EnergyLapSample[];
  track: TrackState;
}
