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
  const { title, description, projectId, dueDate } = await request.json();

  if (!title || !projectId) {
    return NextResponse.json(
      { error: "Title and projectId are required" },
      { status: 400 }
    );
  }

  const milestone = await prisma.milestone.create({
    data: {
      title,
      description,
      projectId,
      dueDate: dueDate ? new Date(dueDate) : null,
    },
    include: { tasks: { select: { id: true, status: true } } },
  });

  await prisma.activity.create({
    data: {
      action: "created_milestone",
      details: `Created milestone "${title}"`,
      userId,
      projectId,
    },
  });

  return NextResponse.json(milestone, { status: 201 });
}
