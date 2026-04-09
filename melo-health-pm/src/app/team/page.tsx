"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Mail, Shield } from "lucide-react";
import AuthLayout from "@/components/layout/AuthLayout";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  createdAt: string;
}

export default function TeamPage() {
  const { data: session } = useSession();
  const [members, setMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    if (session) {
      fetch("/api/users")
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data)) setMembers(data);
        });
    }
  }, [session]);

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Team</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your team members
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200">
          <div className="grid grid-cols-[1fr_200px_100px] gap-4 p-4 border-b border-slate-100 text-xs font-medium text-slate-500 uppercase tracking-wide">
            <span>Member</span>
            <span>Email</span>
            <span>Role</span>
          </div>
          <div className="divide-y divide-slate-50">
            {members.map((member) => (
              <div
                key={member.id}
                className="grid grid-cols-[1fr_200px_100px] gap-4 p-4 items-center"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} image={member.image} />
                  <span className="text-sm font-medium text-slate-800">
                    {member.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                  <Mail className="w-3.5 h-3.5" />
                  {member.email}
                </div>
                <Badge
                  className={
                    member.role === "admin"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-slate-100 text-slate-600"
                  }
                >
                  <Shield className="w-3 h-3 mr-1" />
                  {member.role}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
