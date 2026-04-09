"use client";

import Link from "next/link";
import type { ProjectWithRelations } from "@/types";

interface ProjectsOverviewProps {
  projects: ProjectWithRelations[];
}

export default function ProjectsOverview({ projects }: ProjectsOverviewProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">Your Projects</h3>
        <Link
          href="/projects"
          className="text-sm text-primary hover:underline"
        >
          View all
        </Link>
      </div>
      <div className="divide-y divide-slate-50">
        {projects.length === 0 && (
          <p className="p-5 text-sm text-slate-400">
            No projects yet. Create your first one!
          </p>
        )}
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors block"
          >
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: project.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {project.name}
              </p>
              {project.description && (
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {project.description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span>{project._count.tasks} tasks</span>
              <span>{project.members.length} members</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
