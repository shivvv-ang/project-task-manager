import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import {
  listProjects,
  createNewProject,
  getProjectDetails,
} from "../controllers/project.controller.js";
import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";

const router = Router();

router.use(requireAuth);

router.get("/",asyncHandler(listProjects));
router.post("/", asyncHandler(createNewProject));
router.get("/:id", asyncHandler(getProjectDetails));
    
export default router;
