export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
  assignedTo: string | null;
  due_date: string | null;
  createdAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string | null;
  projectId: string;
  status?: "todo" | "in_progress" | "done";
  priority?: "low" | "medium" | "high";
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string | null;
  status?: "todo" | "in_progress" | "done";
  priority?: "low" | "medium" | "high";
}