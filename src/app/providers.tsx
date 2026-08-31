"use client";

import { RaceProvider } from "@/hooks/useRace";
import { AppShell } from "@/components/layout/AppShell";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <RaceProvider>
      <AppShell>{children}</AppShell>
    </RaceProvider>
  );
}
