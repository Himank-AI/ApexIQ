import type { ReactNode } from "react";
import { Tooltip } from "@/components/ui/Tooltip";

export function Metric({
  label,
  value,
  unit,
  hint,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  hint?: string;
  tone?: "default" | "attack" | "conserve" | "defend" | "hold" | "intel";
}) {
  const toneClass = {
    default: "text-apex-text",
    attack: "text-apex-attack",
    conserve: "text-apex-conserve",
    defend: "text-apex-defend",
    hold: "text-apex-hold",
    intel: "text-apex-intel",
  }[tone];

  const labelNode = (
    <p className="text-[10px] tracking-[0.18em] text-apex-muted uppercase">{label}</p>
  );

  return (
    <div>
      {hint ? <Tooltip content={hint}>{labelNode}</Tooltip> : labelNode}
      <p className={`num mt-1 text-xl font-medium leading-tight sm:text-2xl ${toneClass}`}>
        {value}
        {unit ? <span className="ml-1 text-xs text-apex-muted">{unit}</span> : null}
      </p>
    </div>
  );
}
