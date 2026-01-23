import { memo } from "react";
import type { Project } from "../types/project";

interface Props {
  project: Project;
  onClick: () => void;
}

const ProjectCard = ({ project, onClick }: Props) => {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer p-4 bg-white rounded shadow hover:shadow-md transition"
    >
      <h3 className="text-lg font-semibold">{project.name}</h3>
      <p className="text-sm text-gray-600">
        {project.description ?? "No description"}
      </p>
      <p className="text-xs text-gray-400 mt-2">
        Created: {new Date(project.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
};

export default memo(ProjectCard);
