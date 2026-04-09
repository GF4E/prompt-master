"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import type { UserSummary, MilestoneWithRelations } from "@/types";
import toast from "react-hot-toast";

interface CreateTaskModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
  projectId: string;
  defaultStatus: string;
  members: UserSummary[];
  milestones: MilestoneWithRelations[];
}

export default function CreateTaskModal({
  open,
  onClose,
  onCreated,
  projectId,
  defaultStatus,
  members,
  milestones,
}: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [assigneeId, setAssigneeId] = useState("");
  const [milestoneId, setMilestoneId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        status: defaultStatus,
        priority,
        projectId,
        assigneeId: assigneeId || null,
        milestoneId: milestoneId || null,
        dueDate: dueDate || null,
      }),
    });

    if (res.ok) {
      toast.success("Task created!");
      setTitle("");
      setDescription("");
      setPriority("MEDIUM");
      setAssigneeId("");
      setMilestoneId("");
      setDueDate("");
      onCreated();
      onClose();
    } else {
      toast.error("Failed to create task");
    }
    setLoading(false);
  };

  return (
    <Modal open={open} onClose={onClose} title="Create Task">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Design patient intake form"
          required
        />
        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add details..."
          rows={3}
        />
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            options={[
              { value: "LOW", label: "Low" },
              { value: "MEDIUM", label: "Medium" },
              { value: "HIGH", label: "High" },
              { value: "URGENT", label: "Urgent" },
            ]}
          />
          <Select
            label="Assignee"
            value={assigneeId}
            onChange={(e) => setAssigneeId(e.target.value)}
            options={[
              { value: "", label: "Unassigned" },
              ...members.map((m) => ({ value: m.id, label: m.name })),
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Milestone"
            value={milestoneId}
            onChange={(e) => setMilestoneId(e.target.value)}
            options={[
              { value: "", label: "None" },
              ...milestones.map((ms) => ({ value: ms.id, label: ms.title })),
            ]}
          />
          <Input
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading || !title}>
            {loading ? "Creating..." : "Create Task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
