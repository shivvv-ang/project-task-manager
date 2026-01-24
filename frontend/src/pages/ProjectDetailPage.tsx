import { useParams } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import type { Task } from "../types/task";

import { useProject } from "../hooks/useProject";
import { useCreateTask } from "../hooks/useCreateTask";
import { useUpdateTask } from "../hooks/useUpdateTask";
import { useDeleteTask } from "../hooks/useDeleteTask";

import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import TaskSkeleton from "../components/TaskSkeleton";
import ExportProjectButton from "../components/ExportProjectButton";

const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const projectId = id!;
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const { data: project, isPending } = useProject(id!);
  const { mutate: createTask, isPending: creating } = useCreateTask(id!);
  const { mutate: updateTask, isPending: updating } = useUpdateTask(id!);
  const { mutate: deleteTask } = useDeleteTask(id!);

  if (isPending) {
    return (
      <div className="p-6 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <TaskSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{project.name}</h1>
        <ExportProjectButton projectId={id!} />
      </div>

      <TaskForm
        initialTask={selectedTask}
        isLoading={creating || updating}
        onSubmit={(data) => {
          if (selectedTask) {
            updateTask(
              { id: selectedTask.id, payload: data },
              {
                onSuccess: () => {
                  toast.success("Task updated");
                  setSelectedTask(null);
                },
              },
            );
          } else {
            createTask(
              { ...data, projectId },
              { onSuccess: () => toast.success("Task created") },
            );
          }
        }}
      />

      <div className="space-y-3">
        {project.tasks.map((task: Task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={setSelectedTask}
            onDelete={(taskId) =>
              deleteTask(taskId, {
                onSuccess: () => toast.success("Task deleted"),
              })
            }
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectDetailPage;
