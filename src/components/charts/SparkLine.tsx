"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function SparkLine({
  data,
  dataKey,
  color,
  name,
}: {
  data: Record<string, number>[];
  dataKey: string;
  color: string;
  name: string;
}) {
  if (data.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-[11px] tracking-[0.16em] text-apex-muted uppercase">
        No samples yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="t" hide />
        <YAxis stroke="#8b95a3" fontSize={10} width={36} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: "#111821",
            border: "1px solid rgba(148,163,184,0.2)",
            fontSize: 12,
          }}
        />
        <Line type="monotone" dataKey={dataKey} stroke={color} dot={false} strokeWidth={1.6} name={name} />
      </LineChart>
    </ResponsiveContainer>
  );
}
