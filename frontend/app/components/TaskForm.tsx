"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { Plus, Loader2 } from "lucide-react";
import { useToast } from "@/app/components/ToastProvider";

interface Props {
  refresh: () => void;
}

export default function TaskForm({ refresh }: Props) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      await apiFetch("/tasks", {
        method: "POST",
        body: JSON.stringify({ title }),
      });

      setTitle("");
      toast("Task added successfully", "success");
      refresh();
    } catch {
      toast("Failed to add task", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 rounded-lg bg-neutral-900 border border-neutral-800 p-3 text-neutral-200 placeholder-neutral-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading || !title.trim()}
        className="flex items-center justify-center rounded-lg bg-blue-600 px-5 text-white transition-all hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(37,99,235,0.3)]"
      >
        {loading ? <Loader2 className="animate-spin" /> : <Plus />}
      </button>
    </form>
  );
}
