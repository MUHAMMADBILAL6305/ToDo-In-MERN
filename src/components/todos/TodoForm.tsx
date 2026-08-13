// ============================================================
// Todo Form Modal — Create & Edit Tasks
// ============================================================

"use client";

import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Tag, Plus, Edit2 } from "lucide-react";
import { todoSchema, TodoFormValues } from "@/schemas/todo";
import { ITodo, GuestTodo, TodoPriority } from "@/types";
import { useSettingsStore } from "@/stores/settingsStore";

interface TodoFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TodoFormValues) => Promise<void> | void;
  initialData?: ITodo | GuestTodo | null;
}

export default function TodoForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: TodoFormProps) {
  const { settings } = useSettingsStore();
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const defaultCategories = settings?.defaultCategories || [
    "General",
    "Work",
    "Personal",
    "Shopping",
    "Health",
    "Learning",
  ];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TodoFormValues>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
      category: "General",
      tags: [],
    },
  });

  const selectedPriority = watch("priority");

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        description: initialData.description || "",
        priority: initialData.priority,
        dueDate: initialData.dueDate
          ? new Date(initialData.dueDate).toISOString().split("T")[0]
          : "",
        category: initialData.category || "General",
        tags: initialData.tags || [],
      });
      setTags(initialData.tags || []);
    } else {
      reset({
        title: "",
        description: "",
        priority: "medium",
        dueDate: "",
        category: "General",
        tags: [],
      });
      setTags([]);
    }
  }, [initialData, reset, isOpen]);

  const handleAddTag = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ("key" in e && e.key !== "Enter") return;
    e.preventDefault();
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      const newTags = [...tags, tagInput.trim()];
      setTags(newTags);
      setValue("tags", newTags);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const newTags = tags.filter((t) => t !== tagToRemove);
    setTags(newTags);
    setValue("tags", newTags);
  };

  const handleFormSubmit: SubmitHandler<TodoFormValues> = async (data) => {
    await onSubmit({ ...data, tags });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-lg glass-strong rounded-2xl p-6 sm:p-8 neon-border shadow-2xl z-10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-[var(--neon-blue)] to-[var(--neon-purple)]">
                {initialData ? (
                  <Edit2 className="w-5 h-5 text-white" />
                ) : (
                  <Plus className="w-5 h-5 text-white" />
                )}
              </div>
              <h2
                className="text-xl font-bold text-white"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                {initialData ? "Edit Task" : "Create New Task"}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Task Title *
              </label>
              <input
                {...register("title")}
                placeholder="What needs to be done?"
                className="input-neon w-full px-4 py-3 rounded-xl text-sm"
                autoFocus
              />
              {errors.title && (
                <p className="text-rose-400 text-xs mt-1">{errors.title.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Description (Optional)
              </label>
              <textarea
                {...register("description")}
                rows={3}
                placeholder="Add details or context..."
                className="input-neon w-full px-4 py-3 rounded-xl text-sm resize-none"
              />
              {errors.description && (
                <p className="text-rose-400 text-xs mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Priority & Category Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Priority Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Priority
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["low", "medium", "high"] as TodoPriority[]).map((p) => {
                    const active = selectedPriority === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setValue("priority", p)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold capitalize border transition-all ${
                          p === "low"
                            ? active
                              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500 neon-glow-green"
                              : "border-white/10 text-slate-400 hover:border-emerald-500/40"
                            : p === "medium"
                            ? active
                              ? "bg-amber-500/20 text-amber-300 border-amber-500"
                              : "border-white/10 text-slate-400 hover:border-amber-500/40"
                            : active
                            ? "bg-rose-500/20 text-rose-300 border-rose-500 neon-glow-pink"
                            : "border-white/10 text-slate-400 hover:border-rose-500/40"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Category Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Category
                </label>
                <select
                  {...register("category")}
                  className="input-neon w-full px-4 py-2.5 rounded-xl text-sm bg-slate-900"
                >
                  {defaultCategories.map((cat) => (
                    <option key={cat} value={cat} className="bg-slate-900">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Due Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  {...register("dueDate")}
                  type="date"
                  className="input-neon w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-slate-200"
                />
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Tags
              </label>
              <div className="flex items-center gap-2 mb-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder="Press enter to add tag"
                    className="input-neon w-full pl-10 pr-4 py-2 rounded-xl text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
                >
                  Add
                </button>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-[var(--neon-blue)]/10 text-[var(--neon-blue)] border border-[var(--neon-blue)]/30"
                    >
                      #{t}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(t)}
                        className="hover:text-rose-400"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-neon px-6 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-50"
              >
                {isSubmitting
                  ? "Saving..."
                  : initialData
                  ? "Update Task"
                  : "Create Task"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
