import type { Task } from "../types/task";

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const TaskCard = ({ task, onEdit, onDelete }: Props) => {
  return (
    <div className="border rounded p-4">
      <div className="flex justify-between">
        <h3 className="font-semibold">{task.title}</h3>
        <span>{task.status.replace("_", " ")}</span>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600">{task.description}</p>
      )}

      <div className="flex gap-2 mt-2">
        <button onClick={() => onEdit(task)} className="text-blue-500 text-xs">
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 text-xs"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
