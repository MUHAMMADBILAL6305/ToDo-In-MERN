// ============================================================
// Zod validation schemas for app settings
// ============================================================

import { z } from "zod";

export const settingsSchema = z.object({
  appName: z.string().min(1, "App name is required").max(50).optional(),
  tagline: z.string().max(100).optional(),
  logoUrl: z.string().optional(),
  primaryColor: z
    .string()
    .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Invalid hex color")
    .optional(),
  glowIntensity: z.enum(["low", "medium", "high"]).optional(),
  glassmorphismEnabled: z.boolean().optional(),
  theme: z.enum(["dark-neon", "dark-minimal", "midnight"]).optional(),
  guestModeEnabled: z.boolean().optional(),
  defaultCategories: z.array(z.string()).optional(),
  maintenanceMode: z.boolean().optional(),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;
