"use client";

import { useSession } from "next-auth/react";
import AuthLayout from "@/components/layout/AuthLayout";
import Avatar from "@/components/ui/Avatar";
import { Heart } from "lucide-react";

export default function SettingsPage() {
  const { data: session } = useSession();

  return (
    <AuthLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your account and preferences
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Profile</h2>
          {session?.user && (
            <div className="flex items-center gap-4">
              <Avatar
                name={session.user.name || "User"}
                image={session.user.image}
                size="lg"
              />
              <div>
                <p className="font-medium text-slate-800">
                  {session.user.name}
                </p>
                <p className="text-sm text-slate-500">{session.user.email}</p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">About</h2>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium text-slate-800">Melo Health PM</p>
              <p className="text-sm text-slate-500">
                Version 1.0.0 &middot; Project Management for Healthcare
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
