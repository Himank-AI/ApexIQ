import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="apex-grid flex min-h-full flex-col">
      <Header />
      <main className="mx-auto w-full max-w-[1680px] flex-1 px-3 py-3 sm:px-4 sm:py-4 lg:px-5">
        {children}
      </main>
    </div>
  );
}
