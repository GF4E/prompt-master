"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { formatRelative } from "@/lib/utils";
import type { CommentWithUser } from "@/types";

interface CommentThreadProps {
  comments: CommentWithUser[];
  taskId: string;
  onCommentAdded: () => void;
}

export default function CommentThread({
  comments,
  taskId,
  onCommentAdded,
}: CommentThreadProps) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);

    const res = await fetch(`/api/tasks/${taskId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: content.trim() }),
    });

    if (res.ok) {
      setContent("");
      onCommentAdded();
    }
    setLoading(false);
  };

  return (
    <div>
      <h4 className="text-sm font-medium text-slate-700 mb-3">
        Comments ({comments.length})
      </h4>

      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start gap-2">
            <Avatar name={comment.user.name} size="sm" />
            <div className="flex-1 bg-slate-50 rounded-lg px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-700">
                  {comment.user.name}
                </span>
                <span className="text-xs text-slate-400">
                  {formatRelative(comment.createdAt)}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-0.5">
                {comment.content}
              </p>
            </div>
          </div>
        ))}
        {comments.length === 0 && (
          <p className="text-xs text-slate-400">No comments yet</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
        <button
          type="submit"
          disabled={loading || !content.trim()}
          className="px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
