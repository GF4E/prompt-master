"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import AuthLayout from "@/components/layout/AuthLayout";
import StatsCards from "@/components/dashboard/StatsCards";
import RecentActivity from "@/components/dashboard/RecentActivity";
import ProjectsOverview from "@/components/dashboard/ProjectsOverview";
import type { ProjectWithRelations, ActivityWithUser } from "@/types";

export default function DashboardPage() {
  const { data: session } = useSession();
  const [projects, setProjects] = useState<ProjectWithRelations[]>([]);
  const [activities, setActivities] = useState<ActivityWithUser[]>([]);
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    overdueTasks: 0,
  });

  useEffect(() => {
    if (!session) return;

    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data);
          const totalTasks = data.reduce(
            (acc: number, p: ProjectWithRelations) => acc + p._count.tasks,
            0
          );
          setStats((s) => ({ ...s, totalProjects: data.length, totalTasks }));
        }
      });

    fetch("/api/activities?limit=10")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setActivities(data);
      });
  }, [session]);

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Welcome back
            {session?.user?.name
              ? `, ${session.user.name.split(" ")[0]}`
              : ""}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Here&apos;s what&apos;s happening across your projects
          </p>
        </div>

        <StatsCards stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProjectsOverview projects={projects} />
          <RecentActivity activities={activities} />
        </div>
      </div>
    </AuthLayout>
  );
}
