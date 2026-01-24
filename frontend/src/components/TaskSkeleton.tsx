const TaskSkeleton = () => (
  <div className="p-5 rounded-xl bg-white border border-gray-100 animate-pulse">
    <div className="flex items-start justify-between mb-3">
      <div className="h-5 w-48 bg-gray-200 rounded" />
      <div className="h-6 w-24 bg-gray-100 rounded-full" />
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-4 w-full bg-gray-100 rounded" />
      <div className="h-4 w-2/3 bg-gray-100 rounded" />
    </div>
    <div className="flex gap-2">
      <div className="h-8 w-16 bg-gray-100 rounded-lg" />
      <div className="h-8 w-16 bg-gray-100 rounded-lg" />
    </div>
  </div>
);

export default TaskSkeleton;
