import { Router } from "express";
import {
  createNewTask,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";
import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(requireAuth);

router.post("/", asyncHandler(createNewTask));
router.patch("/:id", asyncHandler(updateTask));
router.delete("/:id", asyncHandler(deleteTask));

export default router;
