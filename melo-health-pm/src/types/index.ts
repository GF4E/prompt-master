export type TaskStatus = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type MilestoneStatus = "ACTIVE" | "COMPLETED";

export interface UserSummary {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

export interface TaskWithRelations {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  order: number;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  projectId: string;
  assigneeId: string | null;
  creatorId: string;
  milestoneId: string | null;
  assignee: UserSummary | null;
  creator: UserSummary;
  _count?: { comments: number };
}

export interface ProjectWithRelations {
  id: string;
  name: string;
  description: string | null;
  color: string;
  createdAt: string;
  updatedAt: string;
  members: { id: string; role: string; user: UserSummary }[];
  _count: { tasks: number; milestones: number };
}

export interface MilestoneWithRelations {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  status: string;
  projectId: string;
  createdAt: string;
  tasks: { id: string; status: string }[];
}

export interface CommentWithUser {
  id: string;
  content: string;
  createdAt: string;
  userId: string;
  user: UserSummary;
}

export interface ActivityWithUser {
  id: string;
  action: string;
  details: string | null;
  createdAt: string;
  userId: string;
  projectId: string | null;
  taskId: string | null;
  user: UserSummary;
}
