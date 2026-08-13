// ============================================================
// Main App Layout — Sidebar + Header Shell
// ============================================================

"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import MobileNav from "@/components/layout/MobileNav";
import TodoForm from "@/components/todos/TodoForm";
import FloatingAddButton from "@/components/todos/FloatingAddButton";
import { useTodoStore } from "@/stores/todoStore";
import { ITodo } from "@/types";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<ITodo | null>(null);
  const { addTodo, updateTodo } = useTodoStore();

  const handleOpenCreateModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  const handleFormSubmit = async (data: any) => {
    if (editingTodo) {
      await updateTodo(editingTodo._id, data);
    } else {
      await addTodo(data);
    }
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-dark)]">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-8">
        <Header onOpenCreateModal={handleOpenCreateModal} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav onOpenCreateModal={handleOpenCreateModal} />

      {/* Floating Action Button */}
      <FloatingAddButton onClick={handleOpenCreateModal} />

      {/* Create / Edit Modal */}
      <TodoForm
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        initialData={editingTodo}
      />
    </div>
  );
}
