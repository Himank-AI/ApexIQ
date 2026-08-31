import { RaceCar } from "@/components/track/RaceCar";
import type { Competitor } from "@/types/race";

export function CompetitorMarker({ car }: { car: Competitor }) {
  return (
    <RaceCar progress={car.trackProgress} color={car.color} number={car.number} />
  );
}
