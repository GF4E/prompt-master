"use client";

import { useEffect, useState, useCallback, use } from "react";
import { useSession } from "next-auth/react";
import AuthLayout from "@/components/layout/AuthLayout";
import KanbanBoard from "@/components/kanban/KanbanBoard";
import CreateTaskModal from "@/components/kanban/CreateTaskModal";
import TaskDetailModal from "@/components/tasks/TaskDetailModal";
import MilestoneTracker from "@/components/projects/MilestoneTracker";
import type {
  TaskWithRelations,
  MilestoneWithRelations,
  UserSummary,
} from "@/types";

interface ProjectData {
  id: string;
  name: string;
  description: string | null;
  color: string;
  members: { id: string; role: string; user: UserSummary }[];
  milestones: MilestoneWithRelations[];
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: session } = useSession();
  const [project, setProject] = useState<ProjectData | null>(null);
  const [tasks, setTasks] = useState<TaskWithRelations[]>([]);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [createTaskStatus, setCreateTaskStatus] = useState("TODO");
  const [selectedTask, setSelectedTask] = useState<TaskWithRelations | null>(null);

  const fetchProject = useCallback(() => {
    fetch(`/api/projects/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.id) setProject(data);
      });
  }, [id]);

  const fetchTasks = useCallback(() => {
    fetch(`/api/projects/${id}/tasks`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setTasks(data);
      });
  }, [id]);

  useEffect(() => {
    if (session) {
      fetchProject();
      fetchTasks();
    }
  }, [session, fetchProject, fetchTasks]);

  const handleCreateTask = (status: string) => {
    setCreateTaskStatus(status);
    setShowCreateTask(true);
  };

  if (!project) {
    return (
      <AuthLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: project.color }}
            />
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">
                {project.name}
              </h1>
              {project.description && (
                <p className="text-sm text-slate-500 mt-0.5">
                  {project.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex -space-x-2">
            {project.members.map((m) => (
              <div key={m.id} title={m.user.name}>
                <div className="w-8 h-8 rounded-full bg-primary/15 text-primary text-xs font-medium flex items-center justify-center border-2 border-white">
                  {m.user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <KanbanBoard
              tasks={tasks}
              onTasksChange={fetchTasks}
              onCreateTask={handleCreateTask}
              onOpenTask={setSelectedTask}
            />
          </div>
          <div>
            <MilestoneTracker
              milestones={project.milestones || []}
              projectId={project.id}
              onRefresh={fetchProject}
            />
          </div>
        </div>
      </div>

      <CreateTaskModal
        open={showCreateTask}
        onClose={() => setShowCreateTask(false)}
        onCreated={fetchTasks}
        projectId={project.id}
        defaultStatus={createTaskStatus}
        members={project.members.map((m) => m.user)}
        milestones={project.milestones || []}
      />

      <TaskDetailModal
        task={selectedTask}
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdated={fetchTasks}
      />
    </AuthLayout>
  );
}
