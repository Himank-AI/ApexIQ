import { clamp } from "@/lib/utils/format";

export function energyRequired(
  remainingLaps: number,
  targetKwhPerLap: number,
  packKwh = 52,
): number {
  if (remainingLaps <= 0) return 0;
  return clamp(((remainingLaps * targetKwhPerLap) / packKwh) * 100, 0, 100);
}

export function energyReserve(currentPct: number, requiredPct: number): number {
  return currentPct - requiredPct;
}

export function projectFinishEnergy(
  currentPct: number,
  remainingLaps: number,
  consumptionKwhPerLap: number,
  packKwh = 52,
): number {
  const usedPct = ((remainingLaps * consumptionKwhPerLap) / packKwh) * 100;
  return clamp(currentPct - usedPct, -12, 40);
}

export function consumptionForAction(
  baseKwh: number,
  action: "ATTACK" | "CONSERVE" | "DEFEND" | "HOLD",
): number {
  switch (action) {
    case "ATTACK":
      return baseKwh * 1.18;
    case "CONSERVE":
      return baseKwh * 0.86;
    case "DEFEND":
      return baseKwh * 1.08;
    default:
      return baseKwh;
  }
}
