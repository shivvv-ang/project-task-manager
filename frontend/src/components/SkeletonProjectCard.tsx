
import { memo } from "react";

const SkeletonProjectCard = () => {
  return (
    <div className="p-6 rounded-xl bg-white border border-gray-100 animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="h-5 w-40 bg-gray-200 rounded" />
        <div className="h-5 w-5 bg-gray-200 rounded" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-4 w-full bg-gray-100 rounded" />
        <div className="h-4 w-2/3 bg-gray-100 rounded" />
      </div>
      <div className="h-3 w-32 bg-gray-100 rounded" />
    </div>
  );
};

export default memo(SkeletonProjectCard);
