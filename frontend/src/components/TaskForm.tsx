import { useCallback, useEffect, useRef, useState } from "react";
import type { Task } from "../types/task";
import Button from "./Button";

interface Props {
  initialTask?: Task | null;
  onSubmit: (data: {
    title: string;
    description?: string | null;
    status: Task["status"];
    priority: Task["priority"];
  }) => void;
  isLoading: boolean;
}

const TaskForm = ({ initialTask, onSubmit, isLoading }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Task["status"]>("todo");
  const [priority, setPriority] = useState<Task["priority"]>("low");

  const lastTaskId = useRef<string | null>(null);

  const syncForm = useCallback((task?: Task | null) => {
    setTimeout(() => {
      if (task) {
        setTitle(task.title);
        setDescription(task.description ?? "");
        setStatus(task.status);
        setPriority(task.priority);
      } else {
        setTitle("");
        setDescription("");
        setStatus("todo");
        setPriority("low");
      }
    }, 0);
  }, []);

  useEffect(() => {
    if (initialTask?.id !== lastTaskId.current) {
      lastTaskId.current = initialTask?.id ?? null;
      syncForm(initialTask); 
    }
  }, [initialTask, syncForm]);
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ title, description, status, priority });
      }}
    >
      <input
        className="w-full border p-2 rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        required
      />

      <textarea
        className="w-full border p-2 rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      />

      <div className="flex gap-2">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Task["status"])}
        >
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Task["priority"])}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <Button type="submit" isLoading={isLoading}>
        {initialTask ? "Update Task" : "Create Task"}
      </Button>
    </form>
  );
};

export default TaskForm;
