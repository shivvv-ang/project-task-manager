import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";

export const useDeleteTask = (projectId: string) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (taskId: string) => {
      await API.delete(`/tasks/${taskId}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["project", projectId] });
    },
  });
};
