"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/live", label: "Live Race" },
  { href: "/strategy", label: "Strategy" },
  { href: "/telemetry", label: "Telemetry" },
  { href: "/simulation", label: "Simulation" },
  { href: "/analytics", label: "Analytics" },
] as const;

export function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="flex items-center gap-1 overflow-x-auto">
      {LINKS.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`whitespace-nowrap rounded-sm px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors ${
              active
                ? "bg-white/8 text-apex-text"
                : "text-apex-muted hover:bg-white/4 hover:text-apex-text"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
