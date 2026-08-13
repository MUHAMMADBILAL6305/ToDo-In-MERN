// ============================================================
// StatsCards Component — Admin Overview Metrics
// ============================================================

"use client";

import { motion } from "framer-motion";
import { Users, CheckSquare, UserCheck, UserPlus } from "lucide-react";
import { AdminStats } from "@/types";

interface StatsCardsProps {
  stats: AdminStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    },
    {
      title: "Total Todos",
      value: stats.totalTodos,
      icon: CheckSquare,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    },
    {
      title: "Active Users",
      value: stats.activeUsers,
      icon: UserCheck,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    },
    {
      title: "Recent Signups",
      value: stats.recentSignups.length,
      icon: UserPlus,
      color: "text-pink-400 bg-pink-500/10 border-pink-500/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-strong rounded-2xl p-5 border border-white/10 flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                {card.title}
              </p>
              <h3 className="text-3xl font-extrabold text-white">{card.value}</h3>
            </div>
            <div className={`p-3.5 rounded-2xl border ${card.color}`}>
              <Icon className="w-6 h-6" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
