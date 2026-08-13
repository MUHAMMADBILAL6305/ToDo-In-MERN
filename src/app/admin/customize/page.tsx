// ============================================================
// Admin Customization & Theme Page — /admin/customize
// ============================================================

"use client";

import CustomizePanel from "@/components/admin/CustomizePanel";
import { Sliders } from "lucide-react";

export default function AdminCustomizePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1
          className="text-2xl font-bold text-white flex items-center gap-2"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          <Sliders className="w-6 h-6 text-purple-400" />
          App Customization & Settings Panel
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Customize primary neon colors, glow intensity, glassmorphism, app title, categories, and maintenance mode
        </p>
      </div>

      <CustomizePanel />
    </div>
  );
}
