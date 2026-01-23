
import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";
import ProjectCard from "../components/ProjectCard";
import SkeletonProjectCard from "../components/SkeletonProjectCard";
import NewProjectModal from "../components/NewProjectModal";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useProjects();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + New Project
        </button>
      </div>

      <div className="grid gap-4">
        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <SkeletonProjectCard key={i} />
          ))}

        {!isLoading &&
          data?.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => navigate(`/projects/${project.id}`)}
            />
          ))}
      </div>

      {showModal && <NewProjectModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default memo(DashboardPage);
