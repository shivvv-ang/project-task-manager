import { useQuery } from "@tanstack/react-query";
import API from "../api/axios";

export const useProject = (projectId: string) => {
  return useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => {
      const { data } = await API.get(`/projects/${projectId}`);
      return data.data;
    },
    enabled: !!projectId,
  });
};
