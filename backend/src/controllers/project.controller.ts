import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import {
  getUserProjects,
  createProject,
  getProjectWithTasks,
} from "../services/project.service.js";
import { getCache, setCache, deleteCache } from "../utils/cache.js";
import { AppError } from "../utils/AppError.js";
import { createProjectSchema } from "../validation/project.schema.js";
import { idParamSchema } from "../validation/common.schema.js";
import { logger } from "../utils/logger.js";

export const listProjects = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  logger.info("[PROJECT] List projects", { userId });
  const cacheKey = `projects:user:${userId}`;

  const cached = await getCache(cacheKey);

  if (cached) {
    logger.info("[PROJECT] Cache hit", { cacheKey });
    return res.json({
      success: true,
      source: "cache",
      data: cached,
    });
  }

  const projects = await getUserProjects(userId);

  await setCache(cacheKey, projects, 300);

  res.json({
    success: true,
    source: "db",
    data: projects,
  });
};

export const createNewProject = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;

  const { name, description } = createProjectSchema.parse(req.body);

  logger.info("[PROJECT] Creating project", {
    userId,
    name,
  });

  const project = await createProject(userId, name, description);

  //  Invalidate project list cache
  await deleteCache(`projects:user:${userId}`);

  logger.info("[PROJECT] Cache invalidated", {
    key: `projects:user:${userId}`,
  });

  res.status(201).json({
    success: true,
    data: project,
  });
};

export const getProjectDetails = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const { id: projectId } = idParamSchema.parse(req.params);

  logger.info("[PROJECT] Get details", {
    userId,
    projectId,
  });

  const cacheKey = `project:${projectId}`;

  const cached = await getCache(cacheKey);
  if (cached) {
    logger.info("[PROJECT] Cache hit", { projectId });
    return res.json({
      success: true,
      source: "cache",
      data: cached,
    });
  }

  const project = await getProjectWithTasks(userId, projectId);

  if (!project) {
    throw new AppError("NOT_FOUND", "Project not found", 404);
  }

  await setCache(cacheKey, project, 120);

  res.json({
    success: true,
    source: "db",
    data: project,
  });
};
