// ============================================================
// Sidebar Component — Navigation for Main App (User)
// ============================================================

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CheckCircle2,
  Clock,
  Settings,
  LogOut,
  Shield,
  Zap,
  Tag,
  ChevronRight,
} from "lucide-react";
import { useSettingsStore } from "@/stores/settingsStore";
import { useTodoStore } from "@/stores/todoStore";

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { settings } = useSettingsStore();
  const { todos, setFilters, filters } = useTodoStore();

  const totalTodos = todos.length;
  const pendingTodos = todos.filter((t) => t.status === "pending").length;
  const completedTodos = todos.filter((t) => t.status === "completed").length;

  const categories = Array.from(
    new Set([
      ...(settings?.defaultCategories || []),
      ...todos.map((t) => t.category),
    ])
  ).filter(Boolean);

  const mainNav = [
    {
      name: "All Tasks",
      href: "/dashboard",
      icon: LayoutDashboard,
      badge: totalTodos,
      onClick: () => setFilters({ status: "all", category: "" }),
      active: pathname === "/dashboard" && filters.status === "all" && !filters.category,
    },
    {
      name: "Pending",
      href: "/dashboard",
      icon: Clock,
      badge: pendingTodos,
      onClick: () => setFilters({ status: "pending", category: "" }),
      active: pathname === "/dashboard" && filters.status === "pending",
    },
    {
      name: "Completed",
      href: "/dashboard",
      icon: CheckCircle2,
      badge: completedTodos,
      onClick: () => setFilters({ status: "completed", category: "" }),
      active: pathname === "/dashboard" && filters.status === "completed",
    },
  ];

  return (
    <aside className="w-64 glass-strong border-r border-white/10 flex flex-col justify-between hidden md:flex min-h-screen sticky top-0 h-screen z-20">
      <div className="p-6">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-3 mb-8 group">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-[var(--neon-blue)] to-[var(--neon-purple)] neon-glow group-hover:scale-105 transition-transform">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1
              className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)]"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              {settings?.appName || "NeonTodo"}
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
              {settings?.tagline || "Premium Task Hub"}
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="space-y-6">
          <div>
            <p className="px-3 text-xs font-semibold text-slate-500 tracking-wider uppercase mb-3">
              Overview
            </p>
            <nav className="space-y-1">
              {mainNav.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={item.onClick}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                      item.active
                        ? "bg-gradient-to-r from-[var(--neon-blue)]/20 to-[var(--neon-purple)]/20 text-white border border-[var(--neon-blue)]/40 neon-glow"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 ${
                          item.active
                            ? "text-[var(--neon-blue)]"
                            : "text-slate-400 group-hover:text-slate-200"
                        }`}
                      />
                      <span>{item.name}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`px-2 py-0.5 text-xs rounded-full font-semibold ${
                          item.active
                            ? "bg-[var(--neon-blue)] text-slate-950"
                            : "bg-white/10 text-slate-400"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Categories */}
          <div>
            <p className="px-3 text-xs font-semibold text-slate-500 tracking-wider uppercase mb-3">
              Categories
            </p>
            <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
              <button
                onClick={() => setFilters({ category: "" })}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  filters.category === ""
                    ? "text-[var(--neon-blue)] bg-white/5"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5" />
                  <span>All Categories</span>
                </div>
              </button>
              {categories.map((cat) => {
                const count = todos.filter((t) => t.category === cat).length;
                const isSelected = filters.category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilters({ category: cat })}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isSelected
                        ? "text-[var(--neon-blue)] bg-[var(--neon-blue)]/10 border border-[var(--neon-blue)]/30 font-semibold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-purple)]" />
                      <span className="truncate">{cat}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer / User Profile & Logout */}
      <div className="p-4 border-t border-white/10 bg-slate-950/40">
        {session?.user?.role === "admin" && (
          <Link
            href="/admin"
            className="flex items-center justify-between px-3 py-2.5 mb-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-purple-600/30 to-pink-600/30 text-purple-200 border border-purple-500/40 hover:border-purple-500 transition-all neon-glow-purple"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-400" />
              <span>Admin Portal</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
          </Link>
        )}

        <div className="flex items-center justify-between gap-3 p-2 rounded-xl bg-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[var(--neon-blue)] to-[var(--neon-purple)] flex items-center justify-center font-bold text-white text-sm shrink-0">
              {session?.user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-slate-200 truncate">
                {session?.user?.name || "User"}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {session?.user?.email}
              </p>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            title="Log out"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
