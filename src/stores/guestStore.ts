// ============================================================
// Guest Store — Zustand with localStorage persist for guest todos
// ============================================================

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { GuestTodo, TodoFilters, TodoPriority } from "@/types";
import { generateId } from "@/lib/utils";
import toast from "react-hot-toast";

interface GuestState {
  todos: GuestTodo[];
  filters: TodoFilters;

  // Actions
  addTodo: (data: {
    title: string;
    description?: string;
    priority: TodoPriority;
    dueDate?: string;
    category: string;
    tags: string[];
  }) => void;
  updateTodo: (id: string, data: Partial<GuestTodo>) => void;
  deleteTodo: (id: string) => void;
  toggleStatus: (id: string) => void;
  setFilters: (filters: Partial<TodoFilters>) => void;
  resetFilters: () => void;
  clearAll: () => void;
  getFilteredTodos: () => GuestTodo[];
}

const defaultFilters: TodoFilters = {
  search: "",
  status: "all",
  priority: "all",
  category: "",
  sortBy: "createdAt",
  sortOrder: "desc",
};

export const useGuestStore = create<GuestState>()(
  persist(
    (set, get) => ({
      todos: [],
      filters: { ...defaultFilters },

      addTodo: (data) => {
        const newTodo: GuestTodo = {
          id: generateId(),
          title: data.title,
          description: data.description || "",
          status: "pending",
          priority: data.priority,
          dueDate: data.dueDate || undefined,
          category: data.category || "General",
          tags: data.tags || [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({ todos: [newTodo, ...state.todos] }));
        toast.success("Todo created! ✨");
      },

      updateTodo: (id, data) => {
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id
              ? { ...t, ...data, updatedAt: new Date().toISOString() }
              : t
          ),
        }));
        toast.success("Todo updated! ✏️");
      },

      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        }));
        toast.success("Todo deleted! 🗑️");
      },

      toggleStatus: (id) => {
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status: t.status === "pending" ? "completed" : "pending",
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      setFilters: (filters) => {
        set((state) => ({
          filters: { ...state.filters, ...filters },
        }));
      },

      resetFilters: () => {
        set({ filters: { ...defaultFilters } });
      },

      clearAll: () => {
        set({ todos: [] });
        toast.success("All todos cleared");
      },

      getFilteredTodos: () => {
        const { todos, filters } = get();
        let filtered = [...todos];

        // Search
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.title.toLowerCase().includes(searchLower) ||
              (t.description?.toLowerCase().includes(searchLower))
          );
        }

        // Status filter
        if (filters.status !== "all") {
          filtered = filtered.filter((t) => t.status === filters.status);
        }

        // Priority filter
        if (filters.priority !== "all") {
          filtered = filtered.filter((t) => t.priority === filters.priority);
        }

        // Category filter
        if (filters.category) {
          filtered = filtered.filter((t) => t.category === filters.category);
        }

        // Sort
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        filtered.sort((a, b) => {
          let compare = 0;
          switch (filters.sortBy) {
            case "title":
              compare = a.title.localeCompare(b.title);
              break;
            case "priority":
              compare = priorityOrder[a.priority] - priorityOrder[b.priority];
              break;
            case "dueDate":
              compare =
                new Date(a.dueDate || 0).getTime() -
                new Date(b.dueDate || 0).getTime();
              break;
            default:
              compare =
                new Date(a.createdAt).getTime() -
                new Date(b.createdAt).getTime();
          }
          return filters.sortOrder === "desc" ? -compare : compare;
        });

        return filtered;
      },
    }),
    {
      name: "neon-todo-guest",
      // Only persist todos, not filters
      partialize: (state) => ({ todos: state.todos }),
    }
  )
);
