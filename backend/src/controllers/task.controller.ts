import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../validation/task.schema.js";
import {
  createTask,
  updateTaskById,
  deleteTaskById,
} from "../services/task.service.js";
import { deleteCache } from "../utils/cache.js";
import { AppError } from "../utils/AppError.js";
import { idParamSchema } from "../validation/common.schema.js";
import { Prisma } from "../generated/prisma/client.js";
import { logger } from "../utils/logger.js";

export const createNewTask = async (req: AuthRequest, res: Response) => {
  const data = createTaskSchema.parse(req.body);

  logger.info("[TASK] Creating task", {
    projectId: data.projectId,
    title: data.title,
  });

  const task = await createTask(data);

  // invalidate project cache
  await deleteCache(`project:${data.projectId}`);

  res.status(201).json({
    success: true,
    data: task,
  });
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const { id: taskId } = idParamSchema.parse(req.params);

  const parsedData = updateTaskSchema.parse(req.body);

  logger.info("[TASK] Updating task", {
    taskId,
    fields: Object.keys(parsedData),
  });

  if (Object.keys(parsedData).length === 0) {
    throw new AppError("VALIDATION_ERROR", "Nothing to update", 400);
  }

  const task = await updateTaskById(taskId, parsedData);

  // invalidate  project cache
  await deleteCache(`project:${task.projectId}`);

  res.json({
    success: true,
    data: task,
  });
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const { id: taskId } = idParamSchema.parse(req.params);

  logger.info("[TASK] Deleting task", {
    taskId,
  });

  const task = await deleteTaskById(taskId);

  await deleteCache(`project:${task.projectId}`);

  res.json({
    success: true,
    message: "Task deleted successfully",
  });
};
