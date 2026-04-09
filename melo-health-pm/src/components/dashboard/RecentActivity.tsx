"use client";

import Avatar from "@/components/ui/Avatar";
import { formatRelative } from "@/lib/utils";
import type { ActivityWithUser } from "@/types";

const actionIcons: Record<string, string> = {
  created_task: "Created",
  moved_task: "Moved",
  commented: "Commented on",
  created_project: "Created",
  created_milestone: "Created",
};

interface RecentActivityProps {
  activities: ActivityWithUser[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="p-5 border-b border-slate-100">
        <h3 className="font-semibold text-slate-900">Recent Activity</h3>
      </div>
      <div className="divide-y divide-slate-50">
        {activities.length === 0 && (
          <p className="p-5 text-sm text-slate-400">No activity yet</p>
        )}
        {activities.map((activity) => (
          <div key={activity.id} className="p-4 flex items-start gap-3">
            <Avatar name={activity.user.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-700">
                <span className="font-medium">{activity.user.name}</span>{" "}
                <span className="text-slate-500">
                  {actionIcons[activity.action] || activity.action}
                </span>{" "}
                {activity.details && (
                  <span className="text-slate-600">{activity.details}</span>
                )}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {formatRelative(activity.createdAt)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
