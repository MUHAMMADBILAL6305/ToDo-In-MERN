// ============================================================
// TodoItem Component — Neon Glass Card for Individual Task
// ============================================================

"use client";

import { motion } from "framer-motion";
import {
  Check,
  Calendar,
  Tag,
  Trash2,
  Edit,
  Clock,
  AlertCircle,
} from "lucide-react";
import { ITodo, GuestTodo } from "@/types";
import { formatDate, getPriorityColor, getPriorityGlow } from "@/lib/utils";

interface TodoItemProps {
  todo: ITodo | GuestTodo;
  onToggle: (id: string) => void;
  onEdit: (todo: ITodo | GuestTodo) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
}: TodoItemProps) {
  const id = "_id" in todo ? todo._id : todo.id;
  const isCompleted = todo.status === "completed";

  // Priority indicator badges
  const priorityBadges = {
    low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    medium: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    high: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  };

  const priorityGlows = {
    low: "hover:border-emerald-500/40 hover:shadow-[0_0_15px_rgba(16,185,129,0.15)]",
    medium: "hover:border-amber-500/40 hover:shadow-[0_0_15px_rgba(245,158,11,0.15)]",
    high: "hover:border-rose-500/40 hover:shadow-[0_0_15px_rgba(244,63,94,0.15)]",
  };

  const isOverdue =
    todo.dueDate &&
    new Date(todo.dueDate) < new Date() &&
    !isCompleted;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ duration: 0.25 }}
      className={`glass-strong rounded-2xl p-4 sm:p-5 border transition-all duration-300 relative group overflow-hidden ${
        isCompleted
          ? "opacity-60 border-white/5 bg-slate-950/40"
          : priorityGlows[todo.priority]
      }`}
    >
      {/* Priority accent strip on left */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-1 ${
          todo.priority === "high"
            ? "bg-rose-500 shadow-[0_0_10px_#f43f5e]"
            : todo.priority === "medium"
            ? "bg-amber-500"
            : "bg-emerald-500"
        }`}
      />

      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(id)}
          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border transition-all duration-300 ${
            isCompleted
              ? "bg-gradient-to-tr from-[var(--neon-blue)] to-[var(--neon-purple)] border-transparent text-white neon-glow"
              : "border-white/20 hover:border-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10"
          }`}
        >
          {isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3
              className={`text-base font-semibold transition-all ${
                isCompleted
                  ? "line-through text-slate-500"
                  : "text-slate-100 group-hover:text-white"
              }`}
            >
              {todo.title}
            </h3>
          </div>

          {todo.description && (
            <p
              className={`text-xs mb-3 line-clamp-2 ${
                isCompleted ? "text-slate-600" : "text-slate-400"
              }`}
            >
              {todo.description}
            </p>
          )}

          {/* Badges & Meta */}
          <div className="flex items-center gap-2 flex-wrap text-[11px] mt-2">
            {/* Priority */}
            <span
              className={`px-2.5 py-0.5 rounded-full border uppercase font-bold tracking-wider ${
                priorityBadges[todo.priority]
              }`}
            >
              {todo.priority}
            </span>

            {/* Category */}
            <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 font-medium">
              {todo.category}
            </span>

            {/* Due Date */}
            {todo.dueDate && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-medium ${
                  isOverdue
                    ? "bg-rose-500/20 text-rose-300 border-rose-500/50"
                    : "bg-white/5 text-slate-400 border-white/10"
                }`}
              >
                <Clock className="w-3 h-3" />
                {formatDate(todo.dueDate)}
                {isOverdue && <AlertCircle className="w-3 h-3 text-rose-400" />}
              </span>
            )}

            {/* Tags */}
            {todo.tags?.map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-[var(--neon-blue)]/80 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hover Actions */}
        <div className="flex items-center gap-1 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(todo)}
            title="Edit task"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(id)}
            title="Delete task"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
