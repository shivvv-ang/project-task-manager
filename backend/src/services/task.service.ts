import { prisma } from "../config/prisma.js";

export const createTask = async (data: {
  title: string;
  description?: string | null;
  projectId: string;
  assignedTo?: string | null;
  status?: "todo" | "in_progress" | "done";
  priority?: "low" | "medium" | "high";
  dueDate?: string | null;
}) => {
  return prisma.task.create({
    data,
  });
};

export const updateTaskById = async (
  taskId: string,
  data: {
    title?: string;
    description?: string | null;
    status?: "todo" | "in_progress" | "done";
    priority?: "low" | "medium" | "high";
    assignedTo?: string | null;
    dueDate?: string | null;
  },
) => {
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
