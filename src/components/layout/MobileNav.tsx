// ============================================================
// MobileNav Component — Bottom navigation bar for mobile devices
// ============================================================

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CheckCircle2, Clock, Shield, Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { useTodoStore } from "@/stores/todoStore";

interface MobileNavProps {
  onOpenCreateModal: () => void;
}

export default function MobileNav({ onOpenCreateModal }: MobileNavProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { filters, setFilters } = useTodoStore();

  const navItems = [
    {
      name: "All",
      icon: LayoutDashboard,
      onClick: () => setFilters({ status: "all" }),
      active: filters.status === "all",
    },
    {
      name: "Pending",
      icon: Clock,
      onClick: () => setFilters({ status: "pending" }),
      active: filters.status === "pending",
    },
    {
      name: "Completed",
      icon: CheckCircle2,
      onClick: () => setFilters({ status: "completed" }),
      active: filters.status === "completed",
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-strong border-t border-white/10 px-4 py-2 flex items-center justify-around md:hidden z-30">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.name}
            onClick={item.onClick}
            className={`flex flex-col items-center gap-1 py-1 px-3 text-[11px] font-medium transition-all ${
              item.active
                ? "text-[var(--neon-blue)] font-bold"
                : "text-slate-400"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.name}</span>
          </button>
        );
      })}

      {/* Center FAB for mobile */}
      <button
        onClick={onOpenCreateModal}
        className="p-3 rounded-full bg-gradient-to-tr from-[var(--neon-blue)] to-[var(--neon-purple)] text-white shadow-lg neon-glow -mt-5"
      >
        <Plus className="w-6 h-6" />
      </button>

      {session?.user?.role === "admin" && (
        <Link
          href="/admin"
          className="flex flex-col items-center gap-1 py-1 px-3 text-[11px] font-medium text-purple-400"
        >
          <Shield className="w-5 h-5" />
          <span>Admin</span>
        </Link>
      )}
    </div>
  );
}
