// ============================================================
// SystemPanel Component — System Settings & Export Tools
// ============================================================

"use client";

import { useState } from "react";
import { Download, Database, Server, RefreshCw, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

export default function SystemPanel() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (type: "users" | "todos", format: "json" | "csv") => {
    setIsExporting(true);
    try {
      const res = await fetch(`/api/export?type=${type}&format=${format}`);

      if (format === "csv") {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${type}_export.csv`;
        a.click();
      } else {
        const json = await res.json();
        const blob = new Blob([JSON.stringify(json.data, null, 2)], {
          type: "application/json",
        });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${type}_export.json`;
        a.click();
      }
      toast.success(`${type.toUpperCase()} exported as ${format.toUpperCase()}`);
    } catch {
      toast.error("Export failed");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* System Information */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10 space-y-4">
        <div className="flex items-center gap-3 text-purple-400">
          <Server className="w-5 h-5" />
          <h3 className="font-bold text-white">System Information</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="glass rounded-xl p-4 border border-white/5 space-y-1">
            <span className="text-slate-400">Framework</span>
            <p className="font-bold text-white text-sm">Next.js 14+ (App Router)</p>
          </div>

          <div className="glass rounded-xl p-4 border border-white/5 space-y-1">
            <span className="text-slate-400">Database Engine</span>
            <p className="font-bold text-white text-sm">MongoDB + Mongoose ODM</p>
          </div>

          <div className="glass rounded-xl p-4 border border-white/5 space-y-1">
            <span className="text-slate-400">Authentication</span>
            <p className="font-bold text-white text-sm">NextAuth (Credentials + JWT)</p>
          </div>
        </div>
      </div>

      {/* Data Export Tools */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10 space-y-6">
        <div className="flex items-center gap-3 text-[var(--neon-blue)]">
          <Download className="w-5 h-5" />
          <h3 className="font-bold text-white">Export Application Data</h3>
        </div>

        <p className="text-xs text-slate-400">
          Download full backups of user or todo records in JSON or CSV formats.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Todos Export */}
          <div className="glass rounded-2xl p-5 border border-white/5 space-y-3">
            <h4 className="font-semibold text-white text-sm">Export All Tasks</h4>
            <div className="flex gap-2">
              <button
                onClick={() => handleExport("todos", "json")}
                disabled={isExporting}
                className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> JSON
              </button>
              <button
                onClick={() => handleExport("todos", "csv")}
                disabled={isExporting}
                className="flex-1 py-2 px-3 rounded-xl bg-[var(--neon-blue)]/20 hover:bg-[var(--neon-blue)]/30 text-[var(--neon-blue)] border border-[var(--neon-blue)]/30 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> CSV
              </button>
            </div>
          </div>

          {/* Users Export */}
          <div className="glass rounded-2xl p-5 border border-white/5 space-y-3">
            <h4 className="font-semibold text-white text-sm">Export All Users</h4>
            <div className="flex gap-2">
              <button
                onClick={() => handleExport("users", "json")}
                disabled={isExporting}
                className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> JSON
              </button>
              <button
                onClick={() => handleExport("users", "csv")}
                disabled={isExporting}
                className="flex-1 py-2 px-3 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
