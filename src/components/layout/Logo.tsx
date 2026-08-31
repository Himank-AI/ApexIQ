import Link from "next/link";
import { BRAND } from "@/lib/constants/brand";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-baseline gap-0.5" aria-label="ApexIQ home">
      <span className="font-display text-[1.35rem] font-semibold tracking-[0.18em] text-apex-text">
        APEX
      </span>
      <span className="font-display text-[1.35rem] font-semibold tracking-[0.18em] text-apex-intel">
        IQ
      </span>
      {!compact ? (
        <span className="ml-3 hidden text-[10px] font-medium tracking-[0.22em] text-apex-muted sm:inline">
          {BRAND.subtitle}
        </span>
      ) : null}
    </Link>
  );
}
