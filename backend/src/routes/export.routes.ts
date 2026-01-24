import { Router } from "express";
import {
  triggerProjectExport,
  getExportStatus,
  listExports,
  downloadExport,
} from "../controllers/export.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";

const router = Router();

router.use(requireAuth);

router.post("/:id/export", asyncHandler(triggerProjectExport));

router.get("/:id", asyncHandler(getExportStatus));

router.get("/:id/download", downloadExport);

router.get("/", asyncHandler(listExports));

export default router;
