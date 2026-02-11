"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import TaskForm from "@/app/components/TaskForm";
import TaskList from "@/app/components/TaskList";
import { LogOut, LayoutDashboard } from "lucide-react";
import { useToast } from "@/app/components/ToastProvider";

export default function Dashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const data = await apiFetch("/tasks");
      setTasks(data);
    } catch (err: any) {
      if (err.message === "Unauthorized") {
        router.push("/login");
      } else {
        toast("Failed to load tasks", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch {
      // ignore error
    }

    // Also clear client-side cookie just in case
    document.cookie = "token=; Max-Age=0; path=/;";
    router.push("/login");
    toast("Logged out successfully", "success");
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <LayoutDashboard size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">Task Board</span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">My Tasks</h1>
          <p className="text-neutral-400">Manage your daily goals and track progress.</p>
        </div>

        <TaskForm refresh={fetchTasks} />

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-600 border-t-blue-500" />
          </div>
        ) : (
          <TaskList tasks={tasks} refresh={fetchTasks} />
        )}
      </main>
    </div>
  );
}
