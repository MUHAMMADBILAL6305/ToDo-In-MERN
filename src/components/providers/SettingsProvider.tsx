// ============================================================
// Settings Provider — fetches and applies app settings globally
// ============================================================

"use client";

import { useEffect, ReactNode } from "react";
import { useSettingsStore } from "@/stores/settingsStore";

interface SettingsProviderProps {
  children: ReactNode;
}

export default function SettingsProvider({ children }: SettingsProviderProps) {
  const { fetchSettings, settings } = useSettingsStore();

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // Apply CSS custom properties based on admin settings
  useEffect(() => {
    if (!settings) return;

    const root = document.documentElement;

    // Apply primary color
    if (settings.primaryColor) {
      root.style.setProperty("--primary", settings.primaryColor);
      root.style.setProperty("--neon-blue", settings.primaryColor);
    }

    // Apply glow intensity
    const intensityMap = { low: "0.15", medium: "0.3", high: "0.5" };
    root.style.setProperty(
      "--glow-intensity",
      intensityMap[settings.glowIntensity] || "0.3"
    );

    // Apply theme class
    if (settings.theme === "midnight") {
      root.style.setProperty("--bg-dark", "#050510");
      root.style.setProperty("--bg-dark-secondary", "#0a0a20");
    } else if (settings.theme === "dark-minimal") {
      root.style.setProperty("--bg-dark", "#111111");
      root.style.setProperty("--bg-dark-secondary", "#1a1a1a");
    } else {
      root.style.setProperty("--bg-dark", "#0a0a1a");
      root.style.setProperty("--bg-dark-secondary", "#0f0f2a");
    }

    // Toggle glassmorphism
    if (!settings.glassmorphismEnabled) {
      root.style.setProperty("--bg-card", "rgba(15, 15, 35, 0.95)");
    } else {
      root.style.setProperty("--bg-card", "rgba(15, 15, 35, 0.6)");
    }
  }, [settings]);

  return <>{children}</>;
}
