import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";
import type { UpdateTaskPayload } from "../types/task";

export const useUpdateTask = (projectId: string) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateTaskPayload;
    }) => {
      const { data } = await API.patch(`/tasks/${id}`, payload);
      return data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["project", projectId] });
    },
  });
};
