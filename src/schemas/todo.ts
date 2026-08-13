// ============================================================
// Zod validation schemas for todos
// ============================================================

import { z } from "zod";

export const todoSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title cannot exceed 200 characters"),
  description: z
    .string()
    .max(1000, "Description cannot exceed 1000 characters")
    .optional(),
  priority: z.enum(["low", "medium", "high"], {
    required_error: "Priority is required",
  }),
  dueDate: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()),
});

export const todoUpdateSchema = todoSchema.partial().extend({
  status: z.enum(["pending", "completed"]).optional(),
});

export type TodoFormValues = z.infer<typeof todoSchema>;
export type TodoUpdateValues = z.infer<typeof todoUpdateSchema>;
