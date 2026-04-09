"use client";

import { FolderKanban, CheckSquare, Clock, AlertTriangle } from "lucide-react";

interface StatsCardsProps {
  stats: {
    totalProjects: number;
    totalTasks: number;
    completedTasks: number;
    overdueTasks: number;
  };
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: "Projects",
      value: stats.totalProjects,
      icon: FolderKanban,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Total Tasks",
      value: stats.totalTasks,
      icon: CheckSquare,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Completed",
      value: stats.completedTasks,
      icon: Clock,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Overdue",
      value: stats.overdueTasks,
      icon: AlertTriangle,
      color: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white rounded-xl border border-slate-200 p-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">
                {card.value}
              </p>
            </div>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color}`}>
              <card.icon className="w-5 h-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
