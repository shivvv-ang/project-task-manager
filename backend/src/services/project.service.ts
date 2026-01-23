import { prisma } from "../config/prisma.js";

export const getUserProjects = async (userId: string) => {
  return prisma.project.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
  });
};

export const createProject = async (
  userId: string,
  name: string,
  description?: string | null,
) => {
  return prisma.project.create({
    data: {
      name,
      description,
      ownerId: userId,
    },
  });
};

export const getProjectWithTasks = async (
  userId: string,
  projectId: string,
) => {
  return prisma.project.findFirst({
    where: {
      id: projectId,
      ownerId: userId,
    },
    include: {
      tasks: true,
    },
  });
};
