// ============================================================
// Utility helpers
// ============================================================

import { type ClassValue, clsx } from "clsx";

/**
 * Merge class names conditionally (lightweight clsx alternative if needed)
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Generate a random ID for guest todos
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Format a date for display
 */
export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Get priority color class
 */
export function getPriorityColor(priority: "low" | "medium" | "high"): string {
  const colors = {
    low: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
    medium: "text-amber-400 bg-amber-400/10 border-amber-400/30",
    high: "text-rose-400 bg-rose-400/10 border-rose-400/30",
  };
  return colors[priority];
}

/**
 * Get priority glow color for neon effects
 */
export function getPriorityGlow(priority: "low" | "medium" | "high"): string {
  const glows = {
    low: "shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    medium: "shadow-[0_0_15px_rgba(245,158,11,0.2)]",
    high: "shadow-[0_0_15px_rgba(244,63,94,0.2)]",
  };
  return glows[priority];
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Sleep utility for animations
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Convert data to CSV string
 */
export function toCSV(data: Record<string, unknown>[]): string {
  if (data.length === 0) return "";
  const headers = Object.keys(data[0]);
  const rows = data.map((row) =>
    headers.map((h) => {
      const val = row[h];
      const str = typeof val === "object" ? JSON.stringify(val) : String(val ?? "");
      return `"${str.replace(/"/g, '""')}"`;
    }).join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
