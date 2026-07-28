import { Skeleton } from "@/components/ui/Skeleton";

export default function CollectionsLoading() {
  return (
    <main className="min-h-screen bg-white pt-8 animate-in fade-in duration-700">
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20">
        
        {/* Page Header Skeleton */}
        <div className="flex flex-col items-center py-12 md:py-20 border-b border-[#e5e5e5]">
          <Skeleton className="h-10 md:h-12 w-64 md:w-96 mb-4 rounded-none" />
          <Skeleton className="h-4 w-48 rounded-none" />
        </div>

        {/* Toolbar Skeleton */}
        <div className="flex justify-between items-center py-6 border-b border-[#e5e5e5] mb-12">
          <Skeleton className="h-4 w-32 rounded-none" />
          <Skeleton className="h-4 w-24 rounded-none" />
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12 pb-24">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-4">
              <Skeleton className="w-full aspect-[3/4] rounded-none" />
              <div className="space-y-2 pt-2">
                <Skeleton className="h-4 w-3/4 rounded-none" />
                <Skeleton className="h-4 w-1/2 rounded-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
