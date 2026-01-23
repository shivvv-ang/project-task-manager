import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().nullable().optional(),
  projectId: z.string().uuid(),
  assignedTo: z.string().uuid().nullable().optional(),
});

export const updateTaskSchema = z
  .object({
    title: z.string().min(1).optional(),
    description: z.string().nullable().optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
    assignedToId: z.string().nullable().optional(), 
  })
  .strict()
  .transform((data) =>
    Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)),
  );

