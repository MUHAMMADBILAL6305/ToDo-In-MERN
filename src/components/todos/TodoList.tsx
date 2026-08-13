// ============================================================
// TodoList Component — Container with Framer Motion AnimatePresence
// ============================================================

"use client";

import { motion, AnimatePresence } from "framer-motion";
import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";
import { ITodo, GuestTodo } from "@/types";

interface TodoListProps {
  todos: (ITodo | GuestTodo)[];
  isLoading?: boolean;
  onToggle: (id: string) => void;
  onEdit: (todo: ITodo | GuestTodo) => void;
  onDelete: (id: string) => void;
  onOpenCreateModal: () => void;
}

export default function TodoList({
  todos,
  isLoading,
  onToggle,
  onEdit,
  onDelete,
  onOpenCreateModal,
}: TodoListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-strong rounded-2xl p-5 border border-white/5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg skeleton shrink-0" />
              <div className="h-5 w-48 skeleton rounded-md" />
            </div>
            <div className="h-4 w-3/4 skeleton rounded-md ml-9" />
            <div className="flex gap-2 ml-9">
              <div className="h-4 w-16 skeleton rounded-full" />
              <div className="h-4 w-20 skeleton rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (todos.length === 0) {
    return <EmptyState onOpenCreateModal={onOpenCreateModal} />;
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {todos.map((todo) => {
          const key = "_id" in todo ? todo._id : todo.id;
          return (
            <TodoItem
              key={key}
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
