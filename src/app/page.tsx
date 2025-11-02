"use client";
import { useEffect, useMemo, useState } from "react";
import { AnalyticsChart } from "@/components/analytics/AnalyticsChart";
import { AnalyticsCard } from "@/components/analytics/AnalyticsCard";
import { useAnalyticsData } from "@/hooks/useAnalyticsData";
import { Grid } from "@/components/layout/Grid";

export default function DashboardPage() {
  const { data, latest } = useAnalyticsData();
  const [deltas, setDeltas] = useState({
    users: 0,
    requests: 0,
    errors: 0,
    latency: 0,
  });

  // Update deltas on each tick of new data
  useEffect(() => {
    if (!latest) return;

    const id = setTimeout(() => {
      setDeltas({
        users: Math.random() * 5 - 2.5,
        requests: Math.random() * 5 - 2.5,
        errors: Math.random() * 5 - 2.5,
        latency: Math.random() * 5 - 2.5,
      });
    }, 0);

    return () => clearTimeout(id);
  }, [latest]);

  // Or: memoize the current metrics for stable re-renders
  const cards = useMemo(
    () => [
      { label: "Active Users", value: latest?.users, delta: deltas.users },
      {
        label: "Requests/min",
        value: latest?.requests,
        delta: deltas.requests,
      },
      {
        label: "Error Count",
        value: latest?.errors,
        delta: deltas.errors,
        color: "text-red-600",
      },
      {
        label: "Avg Latency (ms)",
        value: latest?.latency,
        delta: deltas.latency,
        color: "text-yellow-600",
      },
    ],
    [latest, deltas]
  );

  if (!latest) return <div className="p-6">Loading metrics...</div>;

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📊 Realtime Analytics Dashboard</h1>

      <Grid>
        {cards.map((card) => (
          <AnalyticsCard key={card.label} {...card} />
        ))}
      </Grid>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnalyticsChart
          title="Active Users"
          data={data}
          dataKey="users"
          color="#2563eb"
        />
        <AnalyticsChart
          title="Requests"
          data={data}
          dataKey="requests"
          color="#059669"
        />
        <AnalyticsChart
          title="Errors"
          data={data}
          dataKey="errors"
          color="#dc2626"
        />
        <AnalyticsChart
          title="Latency (ms)"
          data={data}
          dataKey="latency"
          color="#d97706"
        />
      </div>
    </main>
  );
}
