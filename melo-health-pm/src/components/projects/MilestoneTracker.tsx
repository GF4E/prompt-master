"use client";

import { useState } from "react";
import { Target, Plus, Calendar } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { formatDate } from "@/lib/utils";
import type { MilestoneWithRelations } from "@/types";
import toast from "react-hot-toast";

interface MilestoneTrackerProps {
  milestones: MilestoneWithRelations[];
  projectId: string;
  onRefresh: () => void;
}

export default function MilestoneTracker({
  milestones,
  projectId,
  onRefresh,
}: MilestoneTrackerProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/milestones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, projectId, dueDate: dueDate || null }),
    });

    if (res.ok) {
      toast.success("Milestone created!");
      setTitle("");
      setDescription("");
      setDueDate("");
      setShowCreate(false);
      onRefresh();
    } else {
      toast.error("Failed to create milestone");
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-semibold text-slate-900 flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          Milestones
        </h3>
        <Button size="sm" variant="ghost" onClick={() => setShowCreate(true)}>
          <Plus className="w-3.5 h-3.5" /> Add
        </Button>
      </div>

      <div className="divide-y divide-slate-50">
        {milestones.length === 0 && (
          <p className="p-4 text-sm text-slate-400">No milestones yet</p>
        )}
        {milestones.map((ms) => {
          const total = ms.tasks.length;
          const done = ms.tasks.filter((t) => t.status === "DONE").length;
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;

          return (
            <div key={ms.id} className="p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-slate-800">
                  {ms.title}
                </span>
                <Badge
                  className={
                    ms.status === "COMPLETED"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-blue-100 text-blue-700"
                  }
                >
                  {ms.status === "COMPLETED" ? "Done" : `${pct}%`}
                </Badge>
              </div>
              {ms.dueDate && (
                <div className="flex items-center gap-1 text-xs text-slate-400 mb-2">
                  <Calendar className="w-3 h-3" />
                  {formatDate(ms.dueDate)}
                </div>
              )}
              <div className="w-full bg-slate-100 rounded-full h-1.5">
                <div
                  className="bg-primary h-1.5 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {done}/{total} tasks complete
              </p>
            </div>
          );
        })}
      </div>

      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create Milestone"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. MVP Launch"
            required
          />
          <Textarea
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
          />
          <Input
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowCreate(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !title}>
              {loading ? "Creating..." : "Create"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
