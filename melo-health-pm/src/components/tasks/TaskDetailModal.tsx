"use client";

import { useEffect, useState, useCallback } from "react";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import CommentThread from "./CommentThread";
import { formatDate, STATUS_COLORS, STATUS_LABELS, PRIORITY_COLORS } from "@/lib/utils";
import type { CommentWithUser, TaskWithRelations } from "@/types";
import { Calendar, User, Flag, Target } from "lucide-react";

interface TaskDetailModalProps {
  task: TaskWithRelations | null;
  open: boolean;
  onClose: () => void;
  onUpdated: () => void;
}

export default function TaskDetailModal({
  task,
  open,
  onClose,
  onUpdated,
}: TaskDetailModalProps) {
  const [comments, setComments] = useState<CommentWithUser[]>([]);

  const fetchComments = useCallback(() => {
    if (!task) return;
    fetch(`/api/tasks/${task.id}/comments`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setComments(data);
      });
  }, [task]);

  useEffect(() => {
    if (open && task) fetchComments();
  }, [open, task, fetchComments]);

  if (!task) return null;

  return (
    <Modal open={open} onClose={onClose} title={task.title} wide>
      <div className="space-y-5">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={STATUS_COLORS[task.status]}>
            {STATUS_LABELS[task.status]}
          </Badge>
          <Badge className={PRIORITY_COLORS[task.priority]}>
            <Flag className="w-3 h-3 mr-1" />
            {task.priority}
          </Badge>
        </div>

        {task.description && (
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-1">
              Description
            </h4>
            <p className="text-sm text-slate-600 whitespace-pre-wrap">
              {task.description}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 text-sm">
          {task.assignee && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-slate-400" />
              <span className="text-slate-500">Assignee:</span>
              <div className="flex items-center gap-1.5">
                <Avatar name={task.assignee.name} size="sm" />
                <span className="text-slate-700">{task.assignee.name}</span>
              </div>
            </div>
          )}
          {task.dueDate && (
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span className="text-slate-500">Due:</span>
              <span className="text-slate-700">{formatDate(task.dueDate)}</span>
            </div>
          )}
          {task.creator && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-slate-400" />
              <span className="text-slate-500">Created by:</span>
              <span className="text-slate-700">{task.creator.name}</span>
            </div>
          )}
          {task.milestoneId && (
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-slate-400" />
              <span className="text-slate-500">Milestone</span>
            </div>
          )}
        </div>

        <hr className="border-slate-100" />

        <CommentThread
          comments={comments}
          taskId={task.id}
          onCommentAdded={() => {
            fetchComments();
            onUpdated();
          }}
        />
      </div>
    </Modal>
  );
}
