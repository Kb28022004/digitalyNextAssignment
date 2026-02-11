"use client";

import { apiFetch } from "@/lib/api";
import { useToast } from "@/app/components/ToastProvider";
import { CheckCircle, Circle, Clock } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  title: string;
  status: string;
}

interface Props {
  tasks: Task[];
  refresh: () => void;
}

const statusConfig = {
  TODO: {
    label: "To Do",
    color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    icon: Circle,
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    icon: Clock,
  },
  DONE: {
    label: "Done",
    color: "bg-green-500/10 text-green-500 border-green-500/20",
    icon: CheckCircle,
  },
};

export default function TaskList({ tasks, refresh }: Props) {
  const { toast } = useToast();
  const [updating, setUpdating] = useState<string | null>(null);

  if (!tasks.length) {
    return (
      <div className="text-center py-12 border border-dashed border-neutral-800 rounded-lg">
        <p className="text-neutral-500">No tasks found. Add one to get started!</p>
      </div>
    );
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdating(id);
    try {
      await apiFetch(`/tasks/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStatus }),
      });
      refresh();
      toast("Task updated", "success");
    } catch {
      toast("Failed to update task", "error");
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => {
        const config = statusConfig[task.status as keyof typeof statusConfig] || statusConfig.TODO;
        const Icon = config.icon;

        return (
          <div
            key={task.id}
            className="group relative flex flex-col justify-between rounded-xl bg-neutral-900 p-5 border border-neutral-800 transition-all hover:border-neutral-700 hover:shadow-lg hover:-translate-y-1"
          >
            <h3 className="text-lg font-medium text-neutral-200 mb-4 line-clamp-2">{task.title}</h3>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-800/50">
              <div className={cn("flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold border", config.color)}>
                <Icon size={14} />
                {config.label}
              </div>

              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task.id, e.target.value)}
                disabled={updating === task.id}
                className="bg-transparent text-sm text-neutral-400 focus:text-white border-none outline-none cursor-pointer hover:text-white transition-colors text-right"
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </div>

            {updating === task.id && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl backdrop-blur-sm">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
