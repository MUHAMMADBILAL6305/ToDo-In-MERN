// ============================================================
// Todo Store — Zustand state management for authenticated todos
// ============================================================

import { create } from "zustand";
import { ITodo, TodoFilters } from "@/types";
import toast from "react-hot-toast";

interface TodoState {
  todos: ITodo[];
  isLoading: boolean;
  filters: TodoFilters;

  // Actions
  fetchTodos: () => Promise<void>;
  addTodo: (data: Partial<ITodo>) => Promise<void>;
  updateTodo: (id: string, data: Partial<ITodo>) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  toggleStatus: (id: string) => Promise<void>;
  setFilters: (filters: Partial<TodoFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: TodoFilters = {
  search: "",
  status: "all",
  priority: "all",
  category: "",
  sortBy: "createdAt",
  sortOrder: "desc",
};

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  isLoading: false,
  filters: { ...defaultFilters },

  fetchTodos: async () => {
    set({ isLoading: true });
    try {
      const { filters } = get();
      const params = new URLSearchParams();

      if (filters.search) params.set("search", filters.search);
      if (filters.status !== "all") params.set("status", filters.status);
      if (filters.priority !== "all") params.set("priority", filters.priority);
      if (filters.category) params.set("category", filters.category);
      params.set("sortBy", filters.sortBy);
      params.set("sortOrder", filters.sortOrder);

      const res = await fetch(`/api/todos?${params.toString()}`);
      const json = await res.json();

      if (json.success) {
        set({ todos: json.data });
      } else {
        toast.error(json.error || "Failed to fetch todos");
      }
    } catch {
      toast.error("Failed to fetch todos");
    } finally {
      set({ isLoading: false });
    }
  },

  addTodo: async (data) => {
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (json.success) {
        // Optimistic: prepend the new todo
        set((state) => ({ todos: [json.data, ...state.todos] }));
        toast.success("Todo created! ✨");
      } else {
        toast.error(json.error || "Failed to create todo");
      }
    } catch {
      toast.error("Failed to create todo");
    }
  },

  updateTodo: async (id, data) => {
    // Optimistic update
    const prevTodos = get().todos;
    set((state) => ({
      todos: state.todos.map((t) =>
        t._id === id ? { ...t, ...data } : t
      ),
    }));

    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (json.success) {
        set((state) => ({
          todos: state.todos.map((t) =>
            t._id === id ? json.data : t
          ),
        }));
        toast.success("Todo updated! ✏️");
      } else {
        // Rollback
        set({ todos: prevTodos });
        toast.error(json.error || "Failed to update todo");
      }
    } catch {
      set({ todos: prevTodos });
      toast.error("Failed to update todo");
    }
  },

  deleteTodo: async (id) => {
    const prevTodos = get().todos;
    // Optimistic delete
    set((state) => ({
      todos: state.todos.filter((t) => t._id !== id),
    }));

    try {
      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      const json = await res.json();

      if (!json.success) {
        set({ todos: prevTodos });
        toast.error(json.error || "Failed to delete todo");
      } else {
        toast.success("Todo deleted! 🗑️");
      }
    } catch {
      set({ todos: prevTodos });
      toast.error("Failed to delete todo");
    }
  },

  toggleStatus: async (id) => {
    const todo = get().todos.find((t) => t._id === id);
    if (!todo) return;

    const newStatus = todo.status === "pending" ? "completed" : "pending";
    await get().updateTodo(id, { status: newStatus } as Partial<ITodo>);
  },

  setFilters: (filters) => {
    set((state) => ({
      filters: { ...state.filters, ...filters },
    }));
    // Re-fetch with new filters
    get().fetchTodos();
  },

  resetFilters: () => {
    set({ filters: { ...defaultFilters } });
    get().fetchTodos();
  },
}));
