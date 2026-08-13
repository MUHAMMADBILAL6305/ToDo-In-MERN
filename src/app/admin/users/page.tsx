// ============================================================
// Admin User Management Page — /admin/users
// ============================================================

"use client";

import { useEffect, useState } from "react";
import UserTable from "@/components/admin/UserTable";
import { UserPublic } from "@/types";
import { Users, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserPublic[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/users");
      const json = await res.json();
      if (json.success) {
        setUsers(json.data.users);
      } else {
        toast.error(json.error || "Failed to load users");
      }
    } catch {
      toast.error("Failed to load users");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <Users className="w-6 h-6 text-purple-400" />
            User Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage user roles, account statuses (active/banned), and permissions
          </p>
        </div>

        <button
          onClick={fetchUsers}
          className="p-2.5 rounded-xl glass hover:bg-white/10 text-slate-300 transition-colors border border-white/10 flex items-center gap-2 text-xs font-semibold"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {isLoading ? (
        <div className="h-96 skeleton rounded-2xl" />
      ) : (
        <UserTable users={users} onRefresh={fetchUsers} />
      )}
    </div>
  );
}
