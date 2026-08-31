/**
 * Track-relative speed profile (km/h) for Harbor Circuit.
 * Used by the simulator — not live telemetry.
 */
export function speedAtProgress(progress: number, modeBias = 0): number {
  const p = ((progress % 1) + 1) % 1;
  let base = 180;
  if (p < 0.16) base = 248 + p * 140;
  else if (p < 0.24) base = 270 - (p - 0.16) * 1600;
  else if (p < 0.34) base = 128 + Math.sin((p - 0.24) * 40) * 22;
  else if (p < 0.4) base = 150 + (p - 0.34) * 900;
  else if (p < 0.56) base = 255 + (p - 0.4) * 80;
  else if (p < 0.66) base = 268 - (p - 0.56) * 1500;
  else if (p < 0.78) base = 118 + Math.sin((p - 0.66) * 50) * 18;
  else if (p < 0.9) base = 140 + (p - 0.78) * 400;
  else base = 188 + (p - 0.9) * 620;
  return Math.max(88, Math.min(278, base + modeBias));
}

export function throttleAtProgress(progress: number): number {
  const p = ((progress % 1) + 1) % 1;
  if (p < 0.16 || (p > 0.4 && p < 0.55)) return 96;
  if (p > 0.88) return 88;
  if (p > 0.2 && p < 0.28) return 18;
  if (p > 0.56 && p < 0.68) return 12;
  return 54;
}

export function brakeAtProgress(progress: number): number {
  const p = ((progress % 1) + 1) % 1;
  if (p > 0.16 && p < 0.24) return 78;
  if (p > 0.54 && p < 0.64) return 82;
  if (p > 0.78 && p < 0.84) return 40;
  return 4;
}

export function accelAtProgress(progress: number): number {
  const throttle = throttleAtProgress(progress);
  const brake = brakeAtProgress(progress);
  return (throttle - brake * 1.2) / 50;
}
