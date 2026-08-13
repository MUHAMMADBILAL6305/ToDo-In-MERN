// ============================================================
// TodoFilters Component — Filter controls bar
// ============================================================

"use client";

import { Filter, ArrowUpDown, RefreshCw, X } from "lucide-react";
import { TodoFilters as ITodoFilters, TodoPriority, TodoStatus } from "@/types";

interface TodoFiltersProps {
  filters: ITodoFilters;
  onFilterChange: (filters: Partial<ITodoFilters>) => void;
  onReset: () => void;
  categories: string[];
}

export default function TodoFilters({
  filters,
  onFilterChange,
  onReset,
  categories,
}: TodoFiltersProps) {
  const isFiltered =
    filters.search ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.category;

  return (
    <div className="glass rounded-2xl p-4 mb-6 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
      {/* Filter Options */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Status Filter */}
        <select
          value={filters.status}
          onChange={(e) =>
            onFilterChange({ status: e.target.value as "all" | TodoStatus })
          }
          className="input-neon px-3 py-1.5 rounded-xl text-xs bg-slate-900"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        {/* Priority Filter */}
        <select
          value={filters.priority}
          onChange={(e) =>
            onFilterChange({ priority: e.target.value as "all" | TodoPriority })
          }
          className="input-neon px-3 py-1.5 rounded-xl text-xs bg-slate-900"
        >
          <option value="all">All Priority</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        {/* Category Filter */}
        <select
          value={filters.category}
          onChange={(e) => onFilterChange({ category: e.target.value })}
          className="input-neon px-3 py-1.5 rounded-xl text-xs bg-slate-900"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Reset Filter Button */}
        {isFiltered && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/30 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      {/* Sorting */}
      <div className="flex items-center gap-2 ml-auto">
        <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
        <select
          value={filters.sortBy}
          onChange={(e) =>
            onFilterChange({
              sortBy: e.target.value as "createdAt" | "dueDate" | "priority" | "title",
            })
          }
          className="input-neon px-3 py-1.5 rounded-xl text-xs bg-slate-900"
        >
          <option value="createdAt">Date Created</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority Level</option>
          <option value="title">Alphabetical</option>
        </select>

        <button
          onClick={() =>
            onFilterChange({
              sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
            })
          }
          title="Toggle sort direction"
          className="p-1.5 rounded-xl glass hover:bg-white/10 text-slate-300 transition-colors border border-white/10"
        >
          {filters.sortOrder === "asc" ? "↑" : "↓"}
        </button>
      </div>
    </div>
  );
}
