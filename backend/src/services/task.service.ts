import { prisma } from "../config/prisma.js";
import { Prisma } from "../generated/prisma/client.js";

export const createTask = async (data: {
  title: string;
  description?: string | null;
  projectId: string;
  assignedTo?: string | null;
}) => {
  return prisma.task.create({
    data,
  });
};

export const updateTaskById = async (taskId: string, data: Prisma.TaskUpdateInput) => {
  return prisma.task.update({
    where: { id: taskId },
    data,
  });
};

export const deleteTaskById = async (taskId: string) => {
  return prisma.task.delete({
    where: { id: taskId },
  });
};
