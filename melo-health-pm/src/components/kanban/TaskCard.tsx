"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, MessageSquare } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { formatDate, PRIORITY_COLORS } from "@/lib/utils";
import type { TaskWithRelations } from "@/types";

interface TaskCardProps {
  task: TaskWithRelations;
  onClick: () => void;
}

export default function TaskCard({ task, onClick }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="bg-white rounded-lg border border-slate-200 p-3 cursor-grab hover:shadow-sm transition-shadow active:cursor-grabbing"
    >
      <p className="text-sm font-medium text-slate-800 mb-2">{task.title}</p>

      <div className="flex items-center gap-2 flex-wrap">
        <Badge className={PRIORITY_COLORS[task.priority]}>
          {task.priority}
        </Badge>

        {task.dueDate && (
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Calendar className="w-3 h-3" />
            {formatDate(task.dueDate)}
          </span>
        )}

        {task._count && task._count.comments > 0 && (
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <MessageSquare className="w-3 h-3" />
            {task._count.comments}
          </span>
        )}
      </div>

      {task.assignee && (
        <div className="mt-2 flex items-center gap-1.5">
          <Avatar name={task.assignee.name} size="sm" />
          <span className="text-xs text-slate-500">{task.assignee.name}</span>
        </div>
      )}
    </div>
  );
}
