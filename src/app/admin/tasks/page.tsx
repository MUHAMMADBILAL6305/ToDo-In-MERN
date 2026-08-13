// ============================================================
// Admin Tasks Page — /admin/tasks
// ============================================================

"use client";

import { useEffect, useState } from "react";
import AdminTaskTable from "@/components/admin/AdminTaskTable";
import { AdminTodo } from "@/types";
import { CheckSquare, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminTasksPage() {
  const [tasks, setTasks] = useState<AdminTodo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/todos");
      const json = await res.json();
      if (json.success) {
        setTasks(json.data);
      } else {
        toast.error(json.error || "Failed to load tasks");
      }
    } catch {
      toast.error("Failed to load tasks");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            <CheckSquare className="w-6 h-6 text-purple-400" />
            All User Tasks
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            View and manage all tasks created by all users across the system
          </p>
        </div>

        <button
          onClick={fetchTasks}
          className="p-2.5 rounded-xl glass hover:bg-white/10 text-slate-300 transition-colors border border-white/10 flex items-center gap-2 text-xs font-semibold"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {isLoading ? (
        <div className="h-96 skeleton rounded-2xl" />
      ) : (
        <AdminTaskTable tasks={tasks} onRefresh={fetchTasks} />
      )}
    </div>
  );
}
