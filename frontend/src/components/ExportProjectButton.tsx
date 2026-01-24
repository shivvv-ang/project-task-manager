import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useExportProject, useExportStatus } from "../hooks/useExport";

const ExportProjectButton = ({ projectId }: { projectId: string }) => {
  const [exportId, setExportId] = useState<string | null>(null);
  const downloaded = useRef(false);

  const exportMutation = useExportProject(projectId);

  const { data } = useExportStatus(exportId ?? undefined);

  
  useEffect(() => {
    if (data?.downloadUrl && !downloaded.current) {
      downloaded.current = true;

      const link = document.createElement("a");
      link.href = data.downloadUrl; 
      link.download = `${projectId}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [data?.downloadUrl, projectId]);

  const handleExport = async () => {
    try {
      downloaded.current = false;
      const res = await exportMutation.mutateAsync();
      setExportId(res.exportId);
      toast.success("Export started");
    } catch {
      toast.error("Export failed");
    }
  };

  let label = "Export Project";
  let disabled = false;

  if (exportMutation.isPending) {
    label = "Starting export...";
    disabled = true;
  } else if (data?.status === "processing") {
    label = "Exporting...";
    disabled = true;
  } else if (data?.status === "failed") {
    label = "Export failed. Retry?";
  }

  return (
    <button
      onClick={handleExport}
      disabled={disabled}
      className="px-3 py-1 bg-blue-600 text-white rounded disabled:bg-gray-400"
    >
      {label}
    </button>
  );
};

export default ExportProjectButton;
