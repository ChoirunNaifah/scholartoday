export const CardSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
    <div className="h-6 bg-gray-200 rounded w-full mb-3"></div>
    <div className="h-6 bg-gray-200 rounded w-2/3 mb-6"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-100 rounded w-full"></div>
      <div className="h-4 bg-gray-100 rounded w-full"></div>
      <div className="h-4 bg-gray-100 rounded w-5/6"></div>
    </div>
  </div>
);

export const DetailSkeleton = () => (
  <div className="max-w-2xl mx-auto animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-24 mb-8"></div>
    <div className="bg-white p-8 rounded-2xl border border-gray-100">
      <div className="h-4 bg-gray-200 rounded w-20 mb-4"></div>
      <div className="h-10 bg-gray-200 rounded w-full mb-4"></div>
      <div className="h-10 bg-gray-200 rounded w-3/4 mb-8"></div>
      <div className="space-y-4">
        <div className="h-4 bg-gray-100 rounded w-full"></div>
        <div className="h-4 bg-gray-100 rounded w-full"></div>
        <div className="h-4 bg-gray-100 rounded w-2/3"></div>
      </div>
    </div>
  </div>
);