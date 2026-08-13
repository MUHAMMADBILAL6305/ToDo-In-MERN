// ============================================================
// FloatingAddButton Component — Desktop & Mobile FAB
// ============================================================

"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";

interface FloatingAddButtonProps {
  onClick: () => void;
}

export default function FloatingAddButton({ onClick }: FloatingAddButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="fixed bottom-20 right-6 md:bottom-8 md:right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-[var(--neon-blue)] via-[var(--neon-purple)] to-[var(--neon-pink)] text-white shadow-2xl flex items-center justify-center pulse-neon"
      title="Create task"
    >
      <Plus className="w-7 h-7 stroke-[2.5]" />
    </motion.button>
  );
}
