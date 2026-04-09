"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import TaskCard from "./TaskCard";
import { STATUS_LABELS, STATUS_COLORS } from "@/lib/utils";
import type { TaskWithRelations } from "@/types";

interface KanbanColumnProps {
  status: string;
  tasks: TaskWithRelations[];
  onCreateTask: (status: string) => void;
  onOpenTask: (task: TaskWithRelations) => void;
}

export default function KanbanColumn({
  status,
  tasks,
  onCreateTask,
  onOpenTask,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={`flex-1 min-w-[280px] max-w-[340px] rounded-xl transition-colors ${
        isOver ? "bg-primary/5" : "bg-slate-100/80"
      }`}
    >
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${STATUS_COLORS[status]}`}
          >
            {STATUS_LABELS[status]}
          </span>
          <span className="text-xs text-slate-400">{tasks.length}</span>
        </div>
        <button
          onClick={() => onCreateTask(status)}
          className="text-slate-400 hover:text-slate-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <SortableContext
        items={tasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="px-3 pb-3 space-y-2 min-h-[100px]">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={() => onOpenTask(task)}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
