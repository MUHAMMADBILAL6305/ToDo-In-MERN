// ============================================================
// AdminTaskTable Component — Admin view of all user tasks
// ============================================================

"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Trash2,
  Search,
  Filter,
  AlertTriangle,
  Clock,
  User,
} from "lucide-react";
import { AdminTodo } from "@/types";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

interface AdminTaskTableProps {
  tasks: AdminTodo[];
  onRefresh: () => void;
}

export default function AdminTaskTable({ tasks, onRefresh }: AdminTaskTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.userId?.name.toLowerCase().includes(search.toLowerCase()) ||
      t.userId?.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || t.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleStatusToggle = async (task: AdminTodo) => {
    const newStatus = task.status === "pending" ? "completed" : "pending";
    try {
      const res = await fetch(`/api/todos/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success(`Task marked as ${newStatus}`);
        onRefresh();
      } else {
        toast.error(json.error || "Failed to update task");
      }
    } catch {
      toast.error("Failed to update task");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        toast.success("Task deleted");
        setDeleteId(null);
        onRefresh();
      } else {
        toast.error(json.error || "Failed to delete task");
      }
    } catch {
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="glass-strong rounded-2xl border border-white/10 overflow-hidden">
      {/* Controls */}
      <div className="p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks or owners..."
            className="input-neon w-full pl-10 pr-4 py-2 rounded-xl text-xs"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-neon px-3 py-2 rounded-xl text-xs bg-slate-900"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="input-neon px-3 py-2 rounded-xl text-xs bg-slate-900"
          >
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-white/5 text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
            <tr>
              <th className="px-6 py-3">Task Details</th>
              <th className="px-6 py-3">Owner</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Priority</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-slate-300">
            {filteredTasks.map((task) => (
              <tr key={task._id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <p className={`font-semibold ${task.status === "completed" ? "line-through text-slate-500" : "text-white"}`}>
                    {task.title}
                  </p>
                  <div className="flex gap-2 items-center mt-1">
                    <span className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-slate-400">
                      {task.category}
                    </span>
                    {task.dueDate && (
                      <span className="flex items-center gap-1 text-[10px] text-slate-400">
                        <Clock className="w-3 h-3" />
                        {formatDate(task.dueDate)}
                      </span>
                    )}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[var(--neon-blue)]/20 text-[var(--neon-blue)] flex items-center justify-center font-bold text-[10px]">
                      {task.userId?.name[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">{task.userId?.name}</p>
                      <p className="text-[10px] text-slate-400">{task.userId?.email}</p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                      task.status === "completed"
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                        : "bg-amber-500/20 text-amber-300 border-amber-500/40"
                    }`}
                  >
                    {task.status === "completed" ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                    {task.status}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                      task.priority === "high"
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/30"
                        : task.priority === "medium"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                    }`}
                  >
                    {task.priority}
                  </span>
                </td>

                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleStatusToggle(task)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        task.status === "pending"
                          ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                          : "border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
                      }`}
                      title={task.status === "pending" ? "Mark Completed" : "Mark Pending"}
                    >
                      {task.status === "pending" ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setDeleteId(task._id)}
                      className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Delete Task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass-strong rounded-2xl p-6 max-w-sm w-full border border-rose-500/40 space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="font-bold text-lg text-white">Delete Task?</h3>
            </div>
            <p className="text-xs text-slate-300">
              This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500 text-white hover:bg-rose-600 transition-colors"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
