"use client";

import type { ReactNode } from "react";

export function Tooltip({
  content,
  children,
}: {
  content: string;
  children: ReactNode;
}) {
  return (
    <span className="group/tip relative inline-flex cursor-help">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-40 w-56 -translate-x-1/2 rounded-md border border-apex-border bg-apex-overlay px-3 py-2 text-left text-[11px] leading-relaxed text-apex-muted opacity-0 shadow-xl transition-opacity group-hover/tip:opacity-100 group-focus-visible/tip:opacity-100"
      >
        {content}
      </span>
    </span>
  );
}
