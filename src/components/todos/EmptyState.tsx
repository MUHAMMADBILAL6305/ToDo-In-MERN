// ============================================================
// EmptyState Component — Illustrated view when no tasks exist
// ============================================================

"use client";

import { motion } from "framer-motion";
import { Sparkles, Plus } from "lucide-react";

interface EmptyStateProps {
  onOpenCreateModal: () => void;
}

export default function EmptyState({ onOpenCreateModal }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-strong rounded-3xl p-12 text-center border border-white/10 flex flex-col items-center justify-center my-8"
    >
      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[var(--neon-blue)]/20 to-[var(--neon-purple)]/20 border border-[var(--neon-blue)]/30 flex items-center justify-center mb-6 neon-glow">
        <Sparkles className="w-10 h-10 text-[var(--neon-blue)]" />
      </div>

      <h3
        className="text-xl font-bold text-white mb-2"
        style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
      >
        No Tasks Found
      </h3>

      <p className="text-slate-400 text-sm max-w-md mb-8">
        Your task list is clear! Enjoy your free time or add a new task to boost your productivity.
      </p>

      <button
        onClick={onOpenCreateModal}
        className="btn-neon px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Create Your First Task
      </button>
    </motion.div>
  );
}
