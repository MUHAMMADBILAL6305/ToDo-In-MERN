// ============================================================
// Admin Overview / Analytics Page — /admin
// ============================================================

"use client";

import { useEffect, useState } from "react";
import StatsCards from "@/components/admin/StatsCards";
import Charts from "@/components/admin/Charts";
import { AdminStats } from "@/types";
import { formatDate } from "@/lib/utils";
import { ShieldAlert, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/stats");
      const json = await res.json();
      if (json.success) {
        setStats(json.data);
      } else {
        toast.error(json.error || "Failed to load stats");
      }
    } catch {
      toast.error("Failed to load admin stats");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 skeleton rounded-lg" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 skeleton rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80 skeleton rounded-2xl" />
          <div className="h-80 skeleton rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <ShieldAlert className="w-6 h-6 text-purple-400" />
            Admin Overview & Analytics
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time metric summary of users, task activities, and growth
          </p>
        </div>

        <button
          onClick={fetchStats}
          className="p-2.5 rounded-xl glass hover:bg-white/10 text-slate-300 transition-colors border border-white/10 flex items-center gap-2 text-xs font-semibold"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Metric Cards */}
      <StatsCards stats={stats} />

      {/* Visual Analytics Charts */}
      <Charts stats={stats} />

      {/* Recent User Signups */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10">
        <h3
          className="text-lg font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          Recent Signups
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-white/10">
              <tr>
                <th className="pb-3">User</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {stats.recentSignups.map((user) => (
                <tr key={user._id}>
                  <td className="py-3">
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                  </td>
                  <td className="py-3">
                    <span className="capitalize font-bold text-purple-400">
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400">
                    {formatDate(user.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
