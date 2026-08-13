// ============================================================
// Charts Component — Admin Analytics visualizer (Recharts)
// ============================================================

"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { AdminStats } from "@/types";

interface ChartsProps {
  stats: AdminStats;
}

export default function Charts({ stats }: ChartsProps) {
  const priorityData = [
    { name: "Low", value: stats.todosByPriority.low, color: "#10b981" },
    { name: "Medium", value: stats.todosByPriority.medium, color: "#f59e0b" },
    { name: "High", value: stats.todosByPriority.high, color: "#f43f5e" },
  ];

  const statusData = [
    { name: "Pending", value: stats.todosByStatus.pending, color: "#00d4ff" },
    { name: "Completed", value: stats.todosByStatus.completed, color: "#10b981" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* User Growth Chart */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10">
        <h3
          className="text-lg font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          Activity Growth (Last 30 Days)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stats.userGrowth}>
              <defs>
                <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 15, 35, 0.9)",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "#e2e8f0",
                }}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#a855f7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#userGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Priority Distribution */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10">
        <h3
          className="text-lg font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          Todo Priority Distribution
        </h3>
        <div className="h-64 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={priorityData}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 15, 35, 0.9)",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
