import { Worker } from "bullmq";
import fs from "fs/promises";
import path from "path";
import { prisma } from "../config/prisma.js";
import { logger } from "../utils/logger.js";

export const exportWorker = new Worker(
  "exportQueue",
  async (job) => {
    const { exportId } = job.data;

    logger.info("[EXPORT] Job started", {
      jobId: job.id,
      exportId,
    });

    try {
      logger.info("[EXPORT] Marking export as processing", { exportId });

      //  mark processing
      await prisma.export.update({
        where: { id: exportId },
        data: { status: "processing" },
      });

      logger.info("[EXPORT] Fetching export record", { exportId });

      // fetch export + project + tasks
      const exportRecord = await prisma.export.findUnique({
        where: { id: exportId },
        include: {
          project: {
            include: { tasks: true },
          },
        },
      });

      if (!exportRecord) throw new Error("Export record not found");

      const { project } = exportRecord;

      logger.info("[EXPORT] Project loaded", {
        projectId: project.id,
        taskCount: project.tasks.length,
      });

      // summary stats
      const summary = {
        totalTasks: project.tasks.length,
        byStatus: {
          TODO: project.tasks.filter((t) => t.status === "todo").length,
          IN_PROGRESS: project.tasks.filter((t) => t.status === "in_progress")
            .length,
          DONE: project.tasks.filter((t) => t.status === "done").length,
        },
        byPriority: {
          TODO: project.tasks.filter((t) => t.priority === "low").length,
          IN_PROGRESS: project.tasks.filter((t) => t.priority === "medium")
            .length,
          DONE: project.tasks.filter((t) => t.priority === "high").length,
        },
      };

      logger.info("[EXPORT] Summary computed", summary);

      const payload = {
        project: {
          name: project.name,
          description: project.description,
          createdAt: project.createdAt,
        },
        tasks: project.tasks,
        summary,
      };

      //  write file
      const exportsDir = path.join(process.cwd(), "exports");
      await fs.mkdir(exportsDir, { recursive: true });

      const filePath = path.join(exportsDir, `${exportId}.json`);

      logger.info("[EXPORT] Writing file", { filePath });

      await fs.writeFile(filePath, JSON.stringify(payload, null, 2));

      logger.info("[EXPORT] Marking export as completed", {
        exportId,
        filePath,
      });

      //  mark completed
      await prisma.export.update({
        where: { id: exportId },
        data: {
          status: "completed",
          filePath,
          completedAt: new Date(),
        },
      });

      logger.info("[EXPORT] Job completed successfully", {
        exportId,
        jobId: job.id,
      });
    } catch (err: any) {
      logger.error("[EXPORT] Job failed", {
        exportId,
        jobId: job.id,
        error: err,
      });
      //  failed
      await prisma.export.update({
        where: { id: exportId },
        data: {
          status: "failed",
        },
      });

      throw err;
    }
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379,
    },
  },
);
