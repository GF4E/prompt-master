"use client";

import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import type { ProjectWithRelations } from "@/types";

interface ProjectCardProps {
  project: ProjectWithRelations;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow block"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: project.color }}
          />
          <h3 className="font-semibold text-slate-900">{project.name}</h3>
        </div>
      </div>

      {project.description && (
        <p className="text-sm text-slate-500 mt-2 line-clamp-2">
          {project.description}
        </p>
      )}

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>{project._count.tasks} tasks</span>
          <span>{project._count.milestones} milestones</span>
        </div>
        <div className="flex -space-x-1">
          {project.members.slice(0, 3).map((m) => (
            <Avatar key={m.id} name={m.user.name} size="sm" />
          ))}
          {project.members.length > 3 && (
            <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-[10px] font-medium flex items-center justify-center">
              +{project.members.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
