import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";
import type { CreateTaskPayload } from "../types/task";

export const useCreateTask = (projectId: string) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateTaskPayload) => {
      const { data } = await API.post("/tasks", payload);
      return data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["project", projectId] });
    },
  });
};
