// ============================================================
// Settings Store — Zustand for app-wide settings
// ============================================================

import { create } from "zustand";
import { ISettings } from "@/types";
import toast from "react-hot-toast";

interface SettingsState {
  settings: ISettings | null;
  isLoading: boolean;

  fetchSettings: () => Promise<void>;
  updateSettings: (data: Partial<ISettings>) => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: null,
  isLoading: false,

  fetchSettings: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/settings");
      const json = await res.json();

      if (json.success) {
        set({ settings: json.data });
      }
    } catch {
      console.error("Failed to fetch settings");
    } finally {
      set({ isLoading: false });
    }
  },

  updateSettings: async (data) => {
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (json.success) {
        set({ settings: json.data });
        toast.success("Settings saved! ⚙️");
      } else {
        toast.error(json.error || "Failed to update settings");
      }
    } catch {
      toast.error("Failed to update settings");
    }
  },
}));
