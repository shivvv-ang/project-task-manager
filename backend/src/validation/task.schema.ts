import { z } from "zod";

// Create Task Schema
export const createTaskSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().nullable().optional(),
  projectId: z.string().uuid(),
  assignedTo: z.string().uuid().nullable().optional(),
  status: z.enum(["todo", "in_progress", "done"]).optional().default("todo"),
  priority: z.enum(["low", "medium", "high"]).optional().default("low"),
  dueDate: z.string().datetime().nullable().optional(),
});

// Update Task Schema
export const updateTaskSchema = z
  .object({
    title: z.string().min(1).optional(),
    description: z.string().nullable().optional(),
    status: z.enum(["todo", "in_progress", "done"]).optional(),
    assignedTo: z.string().uuid().nullable().optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
    dueDate: z.string().datetime().nullable().optional(),
  })
  .strict()
  .transform((data) =>
    Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)),
  );
