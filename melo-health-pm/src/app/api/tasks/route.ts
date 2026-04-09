import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as { id: string }).id;
  const { title, description, status, priority, projectId, assigneeId, milestoneId, dueDate } =
    await request.json();

  if (!title || !projectId) {
    return NextResponse.json(
      { error: "Title and projectId are required" },
      { status: 400 }
    );
  }

  const maxOrder = await prisma.task.aggregate({
    where: { projectId, status: status || "TODO" },
    _max: { order: true },
  });

  const task = await prisma.task.create({
    data: {
      title,
      description,
      status: status || "TODO",
      priority: priority || "MEDIUM",
      order: (maxOrder._max.order ?? -1) + 1,
      projectId,
      creatorId: userId,
      assigneeId,
      milestoneId,
      dueDate: dueDate ? new Date(dueDate) : null,
    },
    include: {
      assignee: { select: { id: true, name: true, email: true, image: true } },
      creator: { select: { id: true, name: true, email: true, image: true } },
      _count: { select: { comments: true } },
    },
  });

  await prisma.activity.create({
    data: {
      action: "created_task",
      details: `Created task "${title}"`,
      userId,
      projectId,
      taskId: task.id,
    },
  });

  return NextResponse.json(task, { status: 201 });
}
