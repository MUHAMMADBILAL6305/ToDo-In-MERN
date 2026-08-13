// ============================================================
// Admin System Settings Page — /admin/system
// ============================================================

"use client";

import SystemPanel from "@/components/admin/SystemPanel";
import { Database } from "lucide-react";

export default function AdminSystemPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1
          className="text-2xl font-bold text-white flex items-center gap-2"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          <Database className="w-6 h-6 text-purple-400" />
          System Settings & Data Export
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Export application data to JSON/CSV or check system framework status
        </p>
      </div>

      <SystemPanel />
    </div>
  );
}
