import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import bcrypt from "bcryptjs";

const adapter = new PrismaLibSql({ url: "file:prisma/dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  const password = await bcrypt.hash("password123", 12);

  const alice = await prisma.user.upsert({
    where: { email: "alice@melohealth.com" },
    update: {},
    create: {
      name: "Alice Chen",
      email: "alice@melohealth.com",
      password,
      role: "admin",
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: "bob@melohealth.com" },
    update: {},
    create: {
      name: "Bob Martinez",
      email: "bob@melohealth.com",
      password,
      role: "member",
    },
  });

  const carol = await prisma.user.upsert({
    where: { email: "carol@melohealth.com" },
    update: {},
    create: {
      name: "Carol Davis",
      email: "carol@melohealth.com",
      password,
      role: "member",
    },
  });

  const project = await prisma.project.create({
    data: {
      name: "Patient Portal",
      description:
        "A self-service patient portal for appointment scheduling, medical records, and messaging.",
      color: "#0D9488",
      members: {
        create: [
          { userId: alice.id, role: "owner" },
          { userId: bob.id, role: "member" },
          { userId: carol.id, role: "member" },
        ],
      },
    },
  });

  const milestone = await prisma.milestone.create({
    data: {
      title: "MVP Launch",
      description: "Core features ready for internal testing",
      projectId: project.id,
      dueDate: new Date("2026-05-15"),
    },
  });

  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        title: "Design patient intake form",
        description: "Create wireframes and mockups for the digital intake form",
        status: "DONE",
        priority: "HIGH",
        order: 0,
        projectId: project.id,
        creatorId: alice.id,
        assigneeId: carol.id,
        milestoneId: milestone.id,
      },
    }),
    prisma.task.create({
      data: {
        title: "Implement appointment scheduling API",
        description:
          "Build REST endpoints for creating, reading, updating, and cancelling appointments",
        status: "IN_PROGRESS",
        priority: "HIGH",
        order: 0,
        projectId: project.id,
        creatorId: alice.id,
        assigneeId: bob.id,
        milestoneId: milestone.id,
      },
    }),
    prisma.task.create({
      data: {
        title: "Set up HIPAA-compliant file storage",
        status: "TODO",
        priority: "URGENT",
        order: 0,
        projectId: project.id,
        creatorId: alice.id,
        milestoneId: milestone.id,
      },
    }),
    prisma.task.create({
      data: {
        title: "Build patient messaging UI",
        status: "TODO",
        priority: "MEDIUM",
        order: 1,
        projectId: project.id,
        creatorId: bob.id,
        assigneeId: carol.id,
      },
    }),
    prisma.task.create({
      data: {
        title: "Code review: auth module",
        status: "IN_REVIEW",
        priority: "MEDIUM",
        order: 0,
        projectId: project.id,
        creatorId: carol.id,
        assigneeId: alice.id,
      },
    }),
  ]);

  await prisma.comment.create({
    data: {
      content:
        "I've finished the initial wireframes. Please review and leave feedback!",
      taskId: tasks[0].id,
      userId: carol.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "Looks great! Let's move forward with the teal color scheme.",
      taskId: tasks[0].id,
      userId: alice.id,
    },
  });

  await prisma.activity.createMany({
    data: [
      {
        action: "created_project",
        details: 'Created project "Patient Portal"',
        userId: alice.id,
        projectId: project.id,
      },
      {
        action: "created_task",
        details: 'Created task "Design patient intake form"',
        userId: alice.id,
        projectId: project.id,
        taskId: tasks[0].id,
      },
      {
        action: "moved_task",
        details: 'Moved "Design patient intake form" from IN_PROGRESS to DONE',
        userId: carol.id,
        projectId: project.id,
        taskId: tasks[0].id,
      },
      {
        action: "commented",
        details: 'Commented on "Design patient intake form"',
        userId: carol.id,
        projectId: project.id,
        taskId: tasks[0].id,
      },
      {
        action: "created_milestone",
        details: 'Created milestone "MVP Launch"',
        userId: alice.id,
        projectId: project.id,
      },
    ],
  });

  console.log("Seed data created successfully!");
  console.log("Demo accounts:");
  console.log("  alice@melohealth.com / password123");
  console.log("  bob@melohealth.com / password123");
  console.log("  carol@melohealth.com / password123");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
