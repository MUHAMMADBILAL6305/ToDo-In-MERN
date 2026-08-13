// ============================================================
// Type definitions for the Premium Neon To-Do Application
// ============================================================

import { DefaultSession } from "next-auth";

// ---------- NextAuth type augmentation ----------
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "user" | "admin";
      status: "active" | "banned";
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: "user" | "admin";
    status: "active" | "banned";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "user" | "admin";
    status: "active" | "banned";
  }
}

// ---------- User ----------
export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  status: "active" | "banned";
  createdAt: string;
  updatedAt: string;
}

export type UserPublic = Omit<IUser, "password">;

// ---------- Todo ----------
export type TodoStatus = "pending" | "completed";
export type TodoPriority = "low" | "medium" | "high";

export interface ITodo {
  _id: string;
  userId: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminTodo extends Omit<ITodo, "userId"> {
  userId: {
    _id: string;
    name: string;
    email: string;
    role: "user" | "admin";
  };
}

export interface TodoFormData {
  title: string;
  description?: string;
  priority: TodoPriority;
  dueDate?: string;
  category: string;
  tags: string[];
}

// ---------- Guest Todo (localStorage) ----------
export interface GuestTodo {
  id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// ---------- App Settings ----------
export interface ISettings {
  _id: string;
  appName: string;
  tagline: string;
  logoUrl: string;
  primaryColor: string;
  glowIntensity: "low" | "medium" | "high";
  glassmorphismEnabled: boolean;
  theme: "dark-neon" | "dark-minimal" | "midnight";
  guestModeEnabled: boolean;
  defaultCategories: string[];
  maintenanceMode: boolean;
  updatedAt: string;
}

// ---------- Filter & Sort ----------
export interface TodoFilters {
  search: string;
  status: "all" | TodoStatus;
  priority: "all" | TodoPriority;
  category: string;
  sortBy: "createdAt" | "dueDate" | "priority" | "title";
  sortOrder: "asc" | "desc";
}

// ---------- API Responses ----------
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ---------- Admin Stats ----------
export interface AdminStats {
  totalUsers: number;
  totalTodos: number;
  activeUsers: number;
  recentSignups: UserPublic[];
  todosByStatus: { pending: number; completed: number };
  todosByPriority: { low: number; medium: number; high: number };
  userGrowth: { date: string; count: number }[];
  todoGrowth: { date: string; count: number }[];
}
