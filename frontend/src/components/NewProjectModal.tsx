
import { useState } from "react";
import { createProjectSchema } from "../validation/project";
import { useCreateProject } from "../hooks/useCreateProject";
import toast from "react-hot-toast";

interface Props {
  onClose: () => void;
}

const NewProjectModal = ({ onClose }: Props) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const { mutate, isPending } = useCreateProject();

  const handleSubmit = () => {
    const parsed = createProjectSchema.safeParse({
      name,
      description: description || null,
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    mutate(parsed.data, {
      onSuccess: () => {
        toast.success("Project created");
        onClose();
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : "Failed");
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-full max-w-md space-y-4">
        <h2 className="text-lg font-semibold">New Project</h2>

        <input
          className="w-full border p-2 rounded"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="w-full border p-2 rounded"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isPending}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {isPending ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewProjectModal;
