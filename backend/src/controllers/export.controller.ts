import { prisma } from "../config/prisma.js";
import { exportQueue } from "../config/queue.js";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import { Response } from "express";
import { AppError } from "../utils/AppError.js";
import { idParamSchema } from "../validation/common.schema.js";
import fs from "fs/promises";
import { constants as fsConstants } from "fs";
import { logger } from "../utils/logger.js";

export const triggerProjectExport = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const { id: projectId } = idParamSchema.parse(req.params);

  logger.info("[EXPORT] Trigger requested", {
    userId,
    projectId,
  });

  // verify project belongs to user
  const project = await prisma.project.findFirst({
    where: { id: projectId, ownerId: userId },
  });

  if (!project) {
    throw new AppError("NOT_FOUND", "Project not found", 404);
  }

  const exportRecord = await prisma.export.create({
    data: {
      userId,
      projectId,
      status: "pending",
    },
  });

  logger.info("[EXPORT] Export record created", {
    exportId: exportRecord.id,
  });

  await exportQueue.add(
    "export-project",
    {
      exportId: exportRecord.id,
    },
    {
      attempts: 3,
      backoff: { type: "exponential", delay: 5000 },
    },
  );

  logger.info("[EXPORT] Job queued", {
    exportId: exportRecord.id,
    queue: "exportQueue",
  });

  res.status(202).json({
    success: true,
    data: {
      exportId: exportRecord.id,
      status: exportRecord.status,
    },
  });
};

export const getExportStatus = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;
  const { id } = idParamSchema.parse(req.params);

  logger.info("[EXPORT] Status check", {
    userId,
    exportId: id,
  });

  const exportRecord = await prisma.export.findFirst({
    where: { id, userId },
  });

  if (!exportRecord) {
    throw new AppError("NOT_FOUND", "Export not found", 404);
  }

  if (exportRecord.status === "completed" && exportRecord.filePath) {
    logger.info("[EXPORT] Download requested", {
      exportId: id,
      filePath: exportRecord.filePath,
    });

    // check if file exists
    try {
      await fs.access(exportRecord.filePath, fsConstants.F_OK);
    } catch {
      throw new AppError("FILE_NOT_FOUND", "Export file missing", 500);
    }

    // send file directly as download
    return res.download(
      exportRecord.filePath,
      `${exportRecord.projectId}.json`,
    );
  }

  res.json({
    success: true,
    data: exportRecord,
  });
};

export const listExports = async (req: AuthRequest, res: Response) => {
  const userId = req.user!.userId;

  logger.info("[EXPORT] Listing exports", {
    userId,
  });

  const exports = await prisma.export.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  res.json({
    success: true,
    data: exports,
  });
};
