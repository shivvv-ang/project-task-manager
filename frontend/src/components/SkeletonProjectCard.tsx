
import { memo } from "react";

const SkeletonProjectCard = () => {
  return (
    <div className="p-4 rounded bg-white shadow animate-pulse space-y-2">
      <div className="h-5 w-1/3 bg-gray-300 rounded" />
      <div className="h-4 w-1/4 bg-gray-200 rounded" />
      <div className="h-3 w-1/5 bg-gray-200 rounded" />
    </div>
  );
};

export default memo(SkeletonProjectCard);
