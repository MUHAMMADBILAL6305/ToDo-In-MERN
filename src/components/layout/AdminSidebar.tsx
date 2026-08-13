// ============================================================
// Admin Sidebar Component — Navigation for Admin Dashboard
// ============================================================

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  Sliders,
  Database,
  ArrowLeft,
  ShieldAlert,
  LogOut,
} from "lucide-react";
import { useSettingsStore } from "@/stores/settingsStore";

export default function AdminSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { settings } = useSettingsStore();

  const adminNav = [
    {
      name: "Overview & Analytics",
      href: "/admin",
      icon: LayoutDashboard,
      active: pathname === "/admin",
    },
    {
      name: "User Management",
      href: "/admin/users",
      icon: Users,
      active: pathname === "/admin/users",
    },
    {
      name: "All User Tasks",
      href: "/admin/tasks",
      icon: CheckSquare,
      active: pathname === "/admin/tasks",
    },
    {
      name: "Customization & Theme",
      href: "/admin/customize",
      icon: Sliders,
      active: pathname === "/admin/customize",
    },
    {
      name: "System Settings",
      href: "/admin/system",
      icon: Database,
      active: pathname === "/admin/system",
    },
  ];

  return (
    <aside className="w-64 glass-strong border-r border-purple-500/20 flex flex-col justify-between hidden md:flex min-h-screen sticky top-0 h-screen z-20">
      <div className="p-6">
        {/* Admin Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 neon-glow-purple">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1
              className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              Admin Control
            </h1>
            <p className="text-[10px] text-purple-300/70 font-medium tracking-wider uppercase">
              {settings?.appName || "NeonTodo"} Management
            </p>
          </div>
        </div>

        {/* Return to App Button */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-3 py-2 mb-6 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all border border-white/10"
        >
          <ArrowLeft className="w-4 h-4 text-[var(--neon-blue)]" />
          <span>Back to User App</span>
        </Link>

        {/* Navigation */}
        <nav className="space-y-1.5">
          <p className="px-3 text-xs font-semibold text-slate-500 tracking-wider uppercase mb-2">
            Administration
          </p>
          {adminNav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                  item.active
                    ? "bg-gradient-to-r from-purple-600/30 to-pink-600/30 text-purple-200 border border-purple-500/50 neon-glow-purple"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    item.active ? "text-purple-400" : "text-slate-400"
                  }`}
                />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 bg-slate-950/40">
        <div className="flex items-center justify-between gap-3 p-2 rounded-xl bg-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center font-bold text-white text-sm shrink-0">
              {session?.user?.name?.[0]?.toUpperCase() || "A"}
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-purple-200 truncate">
                {session?.user?.name}
              </p>
              <p className="text-[10px] text-purple-400/70 font-semibold uppercase tracking-wider">
                Admin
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
