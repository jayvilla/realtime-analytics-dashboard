"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AnalyticsMetric } from "@/hooks/useAnalyticsData";

export type AnalyticsChartProps = {
  data: AnalyticsMetric[];
  dataKey: keyof AnalyticsMetric;
  color?: string;
  title?: string;
};

export function AnalyticsChart({
  data,
  dataKey,
  color = "#2563eb",
  title,
}: AnalyticsChartProps) {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4">
      {title && (
        <h3 className="text-sm font-semibold mb-2 text-gray-700">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <XAxis
            dataKey="timestamp"
            tickFormatter={(t) =>
              new Date(t as number).toLocaleTimeString("en-US", {
                minute: "2-digit",
                second: "2-digit",
              })
            }
            tick={{ fontSize: 10 }}
          />
          <YAxis tick={{ fontSize: 10 }} />
          <Tooltip
            labelFormatter={(t) => new Date(t as number).toLocaleTimeString()}
            contentStyle={{ fontSize: 12 }}
          />
          <Line
            type="monotone"
            dataKey={dataKey as string}
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
