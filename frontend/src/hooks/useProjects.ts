
import { useQuery } from "@tanstack/react-query";
import API from "../api/axios";
import type { Project } from "../types/project";

interface ProjectsResponse {
  success: boolean;
  data: Project[];
}

export const useProjects = () => {
  return useQuery<Project[], Error>({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data } = await API.get<ProjectsResponse>("/projects");
      return data.data;
    },
  });
};
