"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import KanbanColumn from "./KanbanColumn";
import TaskCard from "./TaskCard";
import type { TaskWithRelations } from "@/types";
import toast from "react-hot-toast";

const STATUSES = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];

interface KanbanBoardProps {
  tasks: TaskWithRelations[];
  onTasksChange: () => void;
  onCreateTask: (status: string) => void;
  onOpenTask: (task: TaskWithRelations) => void;
}

export default function KanbanBoard({
  tasks,
  onTasksChange,
  onCreateTask,
  onOpenTask,
}: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<TaskWithRelations | null>(null);
  const [localTasks, setLocalTasks] = useState<TaskWithRelations[]>(tasks);

  // Sync when tasks prop changes
  if (tasks !== localTasks && JSON.stringify(tasks) !== JSON.stringify(localTasks)) {
    setLocalTasks(tasks);
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const getTasksByStatus = useCallback(
    (status: string) =>
      localTasks
        .filter((t) => t.status === status)
        .sort((a, b) => a.order - b.order),
    [localTasks]
  );

  const handleDragStart = (event: DragStartEvent) => {
    const task = localTasks.find((t) => t.id === event.active.id);
    if (task) setActiveTask(task);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTaskItem = localTasks.find((t) => t.id === activeId);
    if (!activeTaskItem) return;

    // Determine the target status
    let newStatus: string;
    if (STATUSES.includes(overId)) {
      newStatus = overId;
    } else {
      const overTask = localTasks.find((t) => t.id === overId);
      if (!overTask) return;
      newStatus = overTask.status;
    }

    if (activeTaskItem.status !== newStatus) {
      setLocalTasks((prev) =>
        prev.map((t) =>
          t.id === activeId ? { ...t, status: newStatus } : t
        )
      );
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active } = event;
    setActiveTask(null);

    const movedTask = localTasks.find((t) => t.id === active.id);
    const originalTask = tasks.find((t) => t.id === active.id);

    if (!movedTask || !originalTask) return;

    if (movedTask.status !== originalTask.status) {
      try {
        const res = await fetch(`/api/tasks/${movedTask.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: movedTask.status }),
        });

        if (res.ok) {
          onTasksChange();
        } else {
          setLocalTasks(tasks);
          toast.error("Failed to move task");
        }
      } catch {
        setLocalTasks(tasks);
        toast.error("Failed to move task");
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={getTasksByStatus(status)}
            onCreateTask={onCreateTask}
            onOpenTask={onOpenTask}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask && (
          <div className="rotate-3 opacity-90">
            <TaskCard task={activeTask} onClick={() => {}} />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
