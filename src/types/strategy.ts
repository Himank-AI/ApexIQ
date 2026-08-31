export type StrategyAction = "ATTACK" | "CONSERVE" | "DEFEND" | "HOLD";

export type StrategySource = "heuristic" | "optimization_engine";

export interface StrategyFactor {
  label: string;
  value: string;
  polarity: "positive" | "negative" | "neutral";
}

export interface StrategyRecommendation {
  action: StrategyAction;
  title: string;
  summary: string;
  overtakeProbabilityPct: number;
  energyCostPct: number;
  confidencePct: number;
  why: StrategyFactor[];
  risks: StrategyFactor[];
  source: StrategySource;
}

export interface OvertakeOpportunity {
  rivalId: string;
  rivalName: string;
  rivalNumber: number;
  rivalPosition: number;
  gapS: number;
  closingSpeedKph: number;
  probabilityPct: number;
  energyCostPct: number;
  attackWindow: string;
  attackWindowProgress: number;
  expectedPosition: number;
  isActive: boolean;
}

export interface LapStrategy {
  lap: number;
  action: StrategyAction;
  note: string;
}

export interface CompetitorThreat {
  id: string;
  name: string;
  number: number;
  position: number;
  gapS: number;
  threatLevel: "LOW" | "MEDIUM" | "HIGH";
  note: string;
}
