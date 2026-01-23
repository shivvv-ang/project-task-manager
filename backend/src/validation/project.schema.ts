import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(1, "Project name is required"),

  description: z.string().nullable().optional(),
});


export const projectIdParamSchema = z.object({
  id: z.string().min(1),
});