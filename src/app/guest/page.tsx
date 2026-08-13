// ============================================================
// Guest Mode Page — Local Storage persisted todo application
// ============================================================

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  UserCircle,
  Zap,
  ArrowRight,
  Trash2,
  ListTodo,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { useGuestStore } from "@/stores/guestStore";
import TodoList from "@/components/todos/TodoList";
import TodoFilters from "@/components/todos/TodoFilters";
import TodoForm from "@/components/todos/TodoForm";
import FloatingAddButton from "@/components/todos/FloatingAddButton";
import { GuestTodo, ITodo } from "@/types";

export default function GuestPage() {
  const {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleStatus,
    filters,
    setFilters,
    resetFilters,
    clearAll,
    getFilteredTodos,
  } = useGuestStore();

  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<GuestTodo | null>(null);

  // Prevent SSR hydration mismatch for localStorage
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const filteredTodos = getFilteredTodos();
  const categories = Array.from(new Set(todos.map((t) => t.category))).filter(
    Boolean
  );

  const handleEdit = (todo: ITodo | GuestTodo) => {
    setEditingTodo(todo as GuestTodo);
    setIsModalOpen(true);
  };

  const handleOpenCreateModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (data: any) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, data);
    } else {
      addTodo(data);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-dark)] text-slate-200">
      {/* Header */}
      <header className="glass-strong border-b border-white/10 px-6 py-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-[var(--neon-blue)] to-[var(--neon-purple)] neon-glow">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1
                  className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)]"
                  style={{
                    fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
                  }}
                >
                  NeonTodo
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase tracking-wider">
                  Guest Mode
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                Tasks stored locally on your device
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/signup"
              className="btn-neon px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
            >
              <span>Sign Up to Sync</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Guest Banner Notice */}
      <div className="bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-blue-500/10 border-b border-amber-500/20 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-300 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              You are currently using Guest Mode. Your tasks are saved only in your browser&apos;s Local Storage.
            </span>
          </div>
          <Link
            href="/login"
            className="text-[var(--neon-blue)] font-semibold hover:underline"
          >
            Log in to save to cloud →
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-strong rounded-2xl p-4 border border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <ListTodo className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Total
              </p>
              <h3 className="text-2xl font-extrabold text-white">
                {todos.length}
              </h3>
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-4 border border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Pending
              </p>
              <h3 className="text-2xl font-extrabold text-white">
                {todos.filter((t) => t.status === "pending").length}
              </h3>
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-4 border border-white/10 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Completed
              </p>
              <h3 className="text-2xl font-extrabold text-white">
                {todos.filter((t) => t.status === "completed").length}
              </h3>
            </div>
          </div>

          {todos.length > 0 && (
            <button
              onClick={clearAll}
              className="glass-strong rounded-2xl p-4 border border-rose-500/30 hover:border-rose-500/60 flex items-center justify-center gap-2 text-rose-400 hover:bg-rose-500/10 transition-all"
            >
              <Trash2 className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Clear Local Data
              </span>
            </button>
          )}
        </div>

        {/* Filters */}
        <TodoFilters
          filters={filters}
          onFilterChange={setFilters}
          onReset={resetFilters}
          categories={categories}
        />

        {/* Todo List */}
        <TodoList
          todos={filteredTodos}
          onToggle={toggleStatus}
          onEdit={handleEdit}
          onDelete={deleteTodo}
          onOpenCreateModal={handleOpenCreateModal}
        />

        <FloatingAddButton onClick={handleOpenCreateModal} />

        <TodoForm
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleFormSubmit}
          initialData={editingTodo}
        />
      </main>
    </div>
  );
}
