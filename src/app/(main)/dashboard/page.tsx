// ============================================================
// Authenticated User Dashboard Page
// ============================================================

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, ListTodo, AlertTriangle } from "lucide-react";
import { useTodoStore } from "@/stores/todoStore";
import { useSettingsStore } from "@/stores/settingsStore";
import TodoList from "@/components/todos/TodoList";
import TodoFilters from "@/components/todos/TodoFilters";
import TodoForm from "@/components/todos/TodoForm";
import { ITodo, GuestTodo } from "@/types";

export default function DashboardPage() {
  const {
    todos,
    isLoading,
    fetchTodos,
    toggleStatus,
    deleteTodo,
    updateTodo,
    addTodo,
    filters,
    setFilters,
    resetFilters,
  } = useTodoStore();
  const { settings } = useSettingsStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<ITodo | null>(null);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const categories = Array.from(
    new Set([
      ...(settings?.defaultCategories || []),
      ...todos.map((t) => t.category),
    ])
  ).filter(Boolean);

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.status === "completed").length;
  const pendingCount = todos.filter((t) => t.status === "pending").length;
  const highPriorityCount = todos.filter(
    (t) => t.priority === "high" && t.status === "pending"
  ).length;

  const handleEdit = (todo: ITodo | GuestTodo) => {
    setEditingTodo(todo as ITodo);
    setIsModalOpen(true);
  };

  const handleOpenCreateModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (data: any) => {
    if (editingTodo) {
      await updateTodo(editingTodo._id, data);
    } else {
      await addTodo(data);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-2xl p-4 border border-white/10 flex items-center gap-4"
        >
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <ListTodo className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Tasks
            </p>
            <h3 className="text-2xl font-extrabold text-white">{totalCount}</h3>
          </div>
        </motion.div>

        {/* Pending Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass-strong rounded-2xl p-4 border border-white/10 flex items-center gap-4"
        >
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Pending
            </p>
            <h3 className="text-2xl font-extrabold text-white">{pendingCount}</h3>
          </div>
        </motion.div>

        {/* Completed Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-2xl p-4 border border-white/10 flex items-center gap-4"
        >
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Completed
            </p>
            <h3 className="text-2xl font-extrabold text-white">
              {completedCount}
            </h3>
          </div>
        </motion.div>

        {/* Urgent High Priority */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-strong rounded-2xl p-4 border border-white/10 flex items-center gap-4"
        >
          <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              High Priority
            </p>
            <h3 className="text-2xl font-extrabold text-white">
              {highPriorityCount}
            </h3>
          </div>
        </motion.div>
      </div>

      {/* Filter & Toolbar */}
      <TodoFilters
        filters={filters}
        onFilterChange={setFilters}
        onReset={resetFilters}
        categories={categories}
      />

      {/* Todo List */}
      <TodoList
        todos={todos}
        isLoading={isLoading}
        onToggle={toggleStatus}
        onEdit={handleEdit}
        onDelete={deleteTodo}
        onOpenCreateModal={handleOpenCreateModal}
      />

      {/* Modal */}
      <TodoForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingTodo}
      />
    </div>
  );
}
