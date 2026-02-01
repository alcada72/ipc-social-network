export const TweetItemSkeleton = () => {
  return (
    <div className="flex gap-2 p-6 border-b border-gray-700 animate-pulse">
      <div className="flex flex-col items-center gap-3 justify-between">
        <div className="size-12 rounded-full bg-gray-600"></div>
        <div className="h-[85%] border-[1px] border-gray-700 rounded-full"></div>
      </div>
      <div className="flex-1 space-y-3">
        <div className="flex flex-wrap items-center gap-x-3">
          <div className="h-5 w-32 bg-gray-600 rounded"></div>
          <div className="h-3 w-24 bg-gray-500 rounded"></div>
        </div>
        <div className="py-4">
          <div className="h-5 w-full bg-gray-600 rounded mb-2"></div>
          <div className="h-5 w-3/4 bg-gray-600 rounded"></div>
        </div>
        <div className="w-full">
          <div className="w-full h-52 bg-gray-700 rounded-2xl"></div>
        </div>
        <div className="flex justify-between items-center w-full mt-6 text-gray-500">
          <div className="flex-1">
            <div className="inline-flex items-center gap-1">
              <div className="size-6 bg-gray-500 rounded"></div>
              <div className="h-4 w-6 bg-gray-600 rounded"></div>
            </div>
          </div>
          <div className="flex-1">
            <div className="inline-flex items-center gap-1">
              <div className="size-6 bg-gray-500 rounded"></div>
              <div className="h-4 w-6 bg-gray-600 rounded"></div>
            </div>
          </div>
          <div className="flex-1">
            <div className="inline-flex items-center gap-1">
              <div className="size-6 bg-gray-500 rounded"></div>
              <div className="h-4 w-6 bg-gray-600 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
