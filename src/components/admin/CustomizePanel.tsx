// ============================================================
// CustomizePanel Component — Live App Customization & Settings
// ============================================================

"use client";

import { useState } from "react";
import { useSettingsStore } from "@/stores/settingsStore";
import { Sliders, Palette, Layers, Layout, Save, Plus, X } from "lucide-react";
import toast from "react-hot-toast";

export default function CustomizePanel() {
  const { settings, updateSettings } = useSettingsStore();

  const [form, setForm] = useState({
    appName: settings?.appName || "NeonTodo",
    tagline: settings?.tagline || "Premium Task Management",
    primaryColor: settings?.primaryColor || "#00d4ff",
    glowIntensity: settings?.glowIntensity || "medium",
    glassmorphismEnabled: settings?.glassmorphismEnabled ?? true,
    theme: settings?.theme || "dark-neon",
    guestModeEnabled: settings?.guestModeEnabled ?? true,
    maintenanceMode: settings?.maintenanceMode ?? false,
    defaultCategories: settings?.defaultCategories || [
      "General",
      "Work",
      "Personal",
      "Shopping",
      "Health",
      "Learning",
    ],
  });

  const [newCat, setNewCat] = useState("");

  const presetColors = [
    "#00d4ff", // Neon Electric Blue
    "#a855f7", // Neon Purple
    "#ec4899", // Neon Pink
    "#06b6d4", // Cyan
    "#10b981", // Emerald Green
    "#f59e0b", // Amber Gold
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(form);
  };

  const handleAddCategory = () => {
    if (newCat.trim() && !form.defaultCategories.includes(newCat.trim())) {
      setForm((prev) => ({
        ...prev,
        defaultCategories: [...prev.defaultCategories, newCat.trim()],
      }));
      setNewCat("");
    }
  };

  const handleRemoveCategory = (cat: string) => {
    setForm((prev) => ({
      ...prev,
      defaultCategories: prev.defaultCategories.filter((c) => c !== cat),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      {/* Save Button Bar */}
      <div className="flex items-center justify-between glass-strong rounded-2xl p-4 border border-white/10 sticky top-4 z-20">
        <div>
          <h2
            className="text-lg font-bold text-white"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            Customization & Aesthetics
          </h2>
          <p className="text-xs text-slate-400">
            Changes apply live across the entire application
          </p>
        </div>
        <button
          type="submit"
          className="btn-neon px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      {/* Brand & Identity */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10 space-y-4">
        <div className="flex items-center gap-3 text-[var(--neon-blue)]">
          <Layout className="w-5 h-5" />
          <h3 className="font-bold text-white">App Branding & Text</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              App Name
            </label>
            <input
              type="text"
              value={form.appName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, appName: e.target.value }))
              }
              className="input-neon w-full px-4 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Tagline
            </label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, tagline: e.target.value }))
              }
              className="input-neon w-full px-4 py-2.5 rounded-xl text-sm"
            />
          </div>
        </div>
      </div>

      {/* Neon Color & Glow Customization */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10 space-y-6">
        <div className="flex items-center gap-3 text-[var(--neon-purple)]">
          <Palette className="w-5 h-5" />
          <h3 className="font-bold text-white">Neon Color & Glow Styling</h3>
        </div>

        {/* Primary Accent Color Picker */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Primary Neon Accent Color
          </label>
          <div className="flex items-center gap-3 flex-wrap">
            {presetColors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, primaryColor: color }))}
                className={`w-9 h-9 rounded-xl transition-all flex items-center justify-center border-2 ${
                  form.primaryColor === color
                    ? "border-white scale-110 shadow-lg"
                    : "border-transparent opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
            <input
              type="color"
              value={form.primaryColor}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, primaryColor: e.target.value }))
              }
              className="w-10 h-10 rounded-xl bg-transparent border border-white/20 cursor-pointer"
            />
          </div>
        </div>

        {/* Glow Intensity Slider */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Neon Glow Intensity: <span className="text-[var(--neon-blue)] uppercase font-bold">{form.glowIntensity}</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(["low", "medium", "high"] as const).map((intensity) => (
              <button
                key={intensity}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, glowIntensity: intensity }))
                }
                className={`py-2 px-4 rounded-xl text-xs font-semibold border capitalize transition-all ${
                  form.glowIntensity === intensity
                    ? "bg-[var(--neon-blue)]/20 text-[var(--neon-blue)] border-[var(--neon-blue)] neon-glow"
                    : "border-white/10 text-slate-400 hover:border-white/20"
                }`}
              >
                {intensity}
              </button>
            ))}
          </div>
        </div>

        {/* Glassmorphism Toggle */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <h4 className="text-sm font-semibold text-white">
              Glassmorphism Backdrop Filter
            </h4>
            <p className="text-xs text-slate-400">
              Enable blur and semi-transparent dark glass textures
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setForm((prev) => ({
                ...prev,
                glassmorphismEnabled: !prev.glassmorphismEnabled,
              }))
            }
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              form.glassmorphismEnabled ? "bg-[var(--neon-blue)]" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                form.glassmorphismEnabled ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Categories Manager */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10 space-y-4">
        <div className="flex items-center gap-3 text-[var(--neon-pink)]">
          <Layers className="w-5 h-5" />
          <h3 className="font-bold text-white">Default Task Categories</h3>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            placeholder="New category name"
            className="input-neon px-4 py-2 rounded-xl text-xs flex-1"
          />
          <button
            type="button"
            onClick={handleAddCategory}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {form.defaultCategories.map((cat) => (
            <span
              key={cat}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold glass border border-white/10 text-slate-200"
            >
              {cat}
              <button
                type="button"
                onClick={() => handleRemoveCategory(cat)}
                className="hover:text-rose-400 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Feature Toggles */}
      <div className="glass-strong rounded-2xl p-6 border border-white/10 space-y-4">
        <h3 className="font-bold text-white">App System Toggles</h3>

        {/* Guest Mode */}
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-white">
              Guest Mode Access
            </h4>
            <p className="text-xs text-slate-400">
              Allow unauthenticated users to use the local app mode
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setForm((prev) => ({
                ...prev,
                guestModeEnabled: !prev.guestModeEnabled,
              }))
            }
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              form.guestModeEnabled ? "bg-emerald-500" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                form.guestModeEnabled ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Maintenance Mode */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <h4 className="text-sm font-semibold text-white">
              Maintenance Mode
            </h4>
            <p className="text-xs text-slate-400">
              Temporarily disable user app access for maintenance
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setForm((prev) => ({
                ...prev,
                maintenanceMode: !prev.maintenanceMode,
              }))
            }
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              form.maintenanceMode ? "bg-rose-500" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                form.maintenanceMode ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </form>
  );
}
