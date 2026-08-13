// ============================================================
// Header Component — Search bar & Top actions
// ============================================================

"use client";

import { Search, Plus, Bell, User } from "lucide-react";
import { useTodoStore } from "@/stores/todoStore";

interface HeaderProps {
  onOpenCreateModal: () => void;
  title?: string;
}

export default function Header({
  onOpenCreateModal,
  title = "Dashboard",
}: HeaderProps) {
  const { filters, setFilters } = useTodoStore();

  return (
    <header className="sticky top-0 z-10 glass-strong border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
      {/* Title / Search */}
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <h1
          className="text-2xl font-bold text-white hidden sm:block shrink-0"
          style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          {title}
        </h1>

        {/* Global Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            placeholder="Search tasks by title or description..."
            className="input-neon w-full pl-10 pr-4 py-2 rounded-xl text-sm"
          />
        </div>
      </div>

      {/* Quick Action */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenCreateModal}
          className="btn-neon px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Task</span>
        </button>
      </div>
    </header>
  );
}
