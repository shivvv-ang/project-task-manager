import { useMutation, useQuery } from "@tanstack/react-query";
import API from "../api/axios";

export const useExportProject = (projectId: string) => {
  return useMutation({
    mutationFn: async () => {
      const res = await API.post(`/exports/${projectId}/export`);
      return res.data.data;
    },
  });
};

export const useExportStatus = (exportId?: string, stopPolling = false) => {
  return useQuery({
    queryKey: ["export-status", exportId],
    queryFn: async () => {
      const res = await API.get(`/exports/${exportId}`);
      return res.data.data;
    },
    enabled: !!exportId && !stopPolling,

    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data) return false;
      return data.status === "processing" ? 2000 : false;
    },
  });
};