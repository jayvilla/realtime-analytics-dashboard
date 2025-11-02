"use client";
import { useEffect, useState } from "react";

export type AnalyticsMetric = {
  timestamp: number;
  users: number;
  requests: number;
  errors: number;
  latency: number;
};

export function useAnalyticsData(intervalMs = 3000) {
  const [data, setData] = useState<AnalyticsMetric[]>([]);

  useEffect(() => {
    queueMicrotask(() => {
      const seed: AnalyticsMetric[] = Array.from({ length: 20 }).map(
        (_, i) => ({
          timestamp: Date.now() - (20 - i) * 3000,
          users: Math.floor(100 + Math.random() * 200),
          requests: Math.floor(800 + Math.random() * 300),
          errors: Math.floor(Math.random() * 10),
          latency: parseFloat((100 + Math.random() * 40).toFixed(2)),
        })
      );
      setData(seed);
    });

    const id = setInterval(() => {
      setData((prev) => {
        const next = {
          timestamp: Date.now(),
          users: Math.floor(100 + Math.random() * 200),
          requests: Math.floor(800 + Math.random() * 300),
          errors: Math.floor(Math.random() * 10),
          latency: parseFloat((100 + Math.random() * 40).toFixed(2)),
        };
        return [...prev.slice(-19), next];
      });
    }, intervalMs);

    return () => clearInterval(id);
  }, [intervalMs]);

  const latest = data[data.length - 1];
  return { data, latest };
}
