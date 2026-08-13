// ============================================================
// Settings Model — stores app-wide customization settings
// ============================================================

import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISettingsDocument extends Document {
  appName: string;
  tagline: string;
  logoUrl: string;
  primaryColor: string;
  glowIntensity: "low" | "medium" | "high";
  glassmorphismEnabled: boolean;
  theme: "dark-neon" | "dark-minimal" | "midnight";
  guestModeEnabled: boolean;
  defaultCategories: string[];
  maintenanceMode: boolean;
  updatedAt: Date;
}

const SettingsSchema = new Schema<ISettingsDocument>(
  {
    appName: {
      type: String,
      default: "NeonTodo",
      trim: true,
    },
    tagline: {
      type: String,
      default: "Premium Task Management",
      trim: true,
    },
    logoUrl: {
      type: String,
      default: "",
    },
    primaryColor: {
      type: String,
      default: "#00d4ff",
      match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Invalid hex color"],
    },
    glowIntensity: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    glassmorphismEnabled: {
      type: Boolean,
      default: true,
    },
    theme: {
      type: String,
      enum: ["dark-neon", "dark-minimal", "midnight"],
      default: "dark-neon",
    },
    guestModeEnabled: {
      type: Boolean,
      default: true,
    },
    defaultCategories: {
      type: [String],
      default: ["General", "Work", "Personal", "Shopping", "Health", "Learning"],
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Settings: Model<ISettingsDocument> =
  mongoose.models.Settings ||
  mongoose.model<ISettingsDocument>("Settings", SettingsSchema);

export default Settings;
