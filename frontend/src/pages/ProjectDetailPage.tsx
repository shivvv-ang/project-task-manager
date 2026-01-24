import { useNavigate, useParams } from "react-router-dom";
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
  const [statusFilter, setStatusFilter] = useState<
    "all" | "todo" | "in_progress" | "done"
  >("all");

  const navigate = useNavigate();

  const { data: project, isPending } = useProject(id!);
  const { mutate: createTask, isPending: creating } = useCreateTask(id!);
  const { mutate: updateTask, isPending: updating } = useUpdateTask(id!);
  const { mutate: deleteTask } = useDeleteTask(id!);

  if (isPending) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <TaskSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!project) return null;

  // Derived filtered tasks
  const filteredTasks =
    statusFilter === "all"
      ? project.tasks
      : project.tasks.filter(
          (task: { status: string }) =>
            task.status === (statusFilter as Task["status"]),
        );

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
            <div>
              <button
                onClick={() => navigate("/dashboard")}
                className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-3 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Projects
              </button>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                {project.name}
              </h1>
              {project.description && (
                <p className="text-gray-600 mt-2">{project.description}</p>
              )}
            </div>
            <ExportProjectButton projectId={project.id} />
          </div>
        </div>

        {/* Task Form */}
        <div className="mb-8">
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
        </div>

        {/* Task List */}
        <div>
          {/* Filter Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Tasks ({filteredTasks.length})
            </h2>

            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg text-sm">
              {[
                { label: "All", value: "all" },
                { label: "To Do", value: "todo" },
                { label: "In Progress", value: "in_progress" },
                { label: "Done", value: "done" },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setStatusFilter(tab.value as Task["status"])}
                  className={`px-3 py-1.5 rounded-md transition font-medium ${
                    statusFilter === tab.value
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="space-y-4">
            {filteredTasks.map((task: Task) => (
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

          {/* Empty State */}
          {filteredTasks.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No tasks found
              </h3>
              <p className="text-gray-600">No tasks found for this status</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
