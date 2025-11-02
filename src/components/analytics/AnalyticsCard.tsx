"use client";
import { motion } from "framer-motion";

export function AnalyticsCard({
  label,
  value,
  delta,
  color = "text-blue-600",
}: {
  label: string;
  value: number | string;
  delta?: number;
  color?: string;
}) {
  const formattedDelta =
    delta !== undefined
      ? delta > 0
        ? `+${delta.toFixed(1)}%`
        : `${delta.toFixed(1)}%`
      : null;

  return (
    <motion.div
      className="rounded-xl border bg-white shadow-sm p-4 flex flex-col"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
    >
      <span className="text-sm text-gray-500">{label}</span>
      <span className={`text-2xl font-semibold ${color}`}>{value}</span>
      {formattedDelta && (
        <span
          className={`text-xs ${
            delta! > 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {formattedDelta} from last tick
        </span>
      )}
    </motion.div>
  );
}
