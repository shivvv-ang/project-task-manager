
import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";

interface CreateProjectPayload {
  name: string;
  description?: string | null;
}

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateProjectPayload) => {
      const { data } = await API.post("/projects", payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
