"use client";

import Link from "next/link";
import { TrackMap } from "@/components/track/TrackMap";
import { Panel } from "@/components/ui/Panel";
import { BRAND } from "@/lib/constants/brand";
import { useRace } from "@/hooks/useRace";

const PILLARS = [
  {
    kicker: "01",
    title: "Energy Intelligence",
    copy: "Every attack spends battery that cannot be recovered. ApexIQ tracks remaining energy against the laps still owed to the finish.",
  },
  {
    kicker: "02",
    title: "Overtake Intelligence",
    copy: "Gap, closing speed, and track geometry are scored together. A close car is not always a pass — only a pass the energy window can afford.",
  },
  {
    kicker: "03",
    title: "Predictive Strategy",
    copy: "The product is not a chart. It is the next action: ATTACK, CONSERVE, DEFEND, or HOLD — with the reason a race engineer can defend.",
  },
];

const FLOW = ["Telemetry", "Prediction", "Optimization", "Recommendation"];

export default function OverviewPage() {
  const { snapshot } = useRace();
  const { race, analytics, strategy } = snapshot;

  return (
    <div className="flex flex-col gap-6">
      <section className="relative overflow-hidden rounded-md border border-apex-border bg-apex-surface px-6 py-10 sm:px-10">
        <p className="text-[11px] tracking-[0.32em] text-apex-intel uppercase">{BRAND.subtitle}</p>
        <h1 className="font-display mt-4 text-5xl font-semibold tracking-[0.14em] sm:text-7xl">
          APEX<span className="text-apex-intel">IQ</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-apex-muted">{BRAND.tagline}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-apex-muted">
          Electric motorsport is an energy-constrained fight. Spend now and you may take the place.
          Spend too much and you will not finish the fight. ApexIQ is the copilot that answers what
          to do next — and why.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/live"
            className="rounded-sm border border-apex-intel/40 bg-apex-intel/15 px-4 py-2 text-[11px] tracking-[0.18em] text-apex-intel uppercase"
          >
            Open live race
          </Link>
          <Link
            href="/simulation"
            className="rounded-sm border border-apex-border px-4 py-2 text-[11px] tracking-[0.18em] text-apex-text uppercase"
          >
            Run simulation
          </Link>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <article key={pillar.title} className="rounded-md border border-apex-border bg-apex-surface p-5">
            <p className="num text-apex-intel">{pillar.kicker}</p>
            <h2 className="font-display mt-3 text-lg tracking-[0.08em]">{pillar.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-apex-muted">{pillar.copy}</p>
          </article>
        ))}
      </section>

      <Panel eyebrow="Live feed" title="Harbor Circuit · current stint" padded={false}>
        <div className="grid lg:grid-cols-[1.4fr_0.8fr]">
          <TrackMap
            player={race.player}
            competitors={race.competitors}
            sector={race.sector}
            compact
          />
          <div className="border-t border-apex-border p-5 lg:border-t-0 lg:border-l">
            <p className="text-[10px] tracking-[0.22em] text-apex-muted uppercase">Current call</p>
            <p className="font-display mt-2 text-4xl tracking-[0.12em] text-apex-intel">
              {strategy.action}
            </p>
            <p className="mt-3 text-sm text-apex-muted">{strategy.summary}</p>
            <p className="mt-6 num text-sm text-apex-text">
              P{race.player.position} · LAP {race.currentLap}/{race.totalLaps} · ENERGY{" "}
              {race.energy.currentPct.toFixed(1)}%
            </p>
          </div>
        </div>
      </Panel>

      <section className="rounded-md border border-apex-border bg-apex-surface p-6">
        <p className="text-[10px] tracking-[0.24em] text-apex-muted uppercase">How ApexIQ works</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {FLOW.map((step, i) => (
            <div key={step} className="flex flex-1 items-center gap-3">
              <div className="flex-1 rounded-sm border border-apex-border px-4 py-3 text-center">
                <p className="num text-[10px] text-apex-intel">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-1 text-sm tracking-[0.12em] uppercase">{step}</p>
              </div>
              {i < FLOW.length - 1 ? (
                <span className="text-apex-muted" aria-hidden>
                  <span className="sm:hidden">↓</span>
                  <span className="hidden sm:inline">→</span>
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-apex-muted">
          Data in. Intelligence in the middle. A single decision out. Prediction and optimization
          will connect to the Python / FastAPI models; this MVP runs a transparent heuristic engine
          on simulated Harbor Circuit telemetry.
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Energy saved" value={`${analytics.energySavedPct.toFixed(1)}%`} />
        <Stat label="Overtake opportunities" value={String(analytics.overtakeAttempts)} />
        <Stat label="Strategy accuracy" value={`${analytics.strategyAccuracyPct}%`} />
        <Stat label="Projected race gain" value={`${analytics.projectedRaceGainS.toFixed(1)}s`} />
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-apex-border bg-apex-surface px-4 py-4">
      <p className="text-[10px] tracking-[0.18em] text-apex-muted uppercase">{label}</p>
      <p className="num mt-2 text-3xl text-apex-text">{value}</p>
    </div>
  );
}
