import { Skeleton } from "@/components/ui/Skeleton";

export default function CategoryLoading() {
  return (
    <main className="min-h-screen bg-background pb-20 animate-in fade-in duration-700">
      {/* Category Hero Banner Skeleton */}
      <section className="relative w-full h-[60vh] md:h-[70vh] min-h-[400px] overflow-hidden bg-gray-100 dark:bg-gray-900">
        <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
        
        {/* Banner Content Skeleton */}
        <div className="absolute inset-0 flex flex-col items-start justify-end pb-16 md:pb-24 px-4 md:px-8 lg:px-12">
          <Skeleton className="h-10 md:h-14 w-64 md:w-96 mb-4 rounded-none bg-white/20" />
          <Skeleton className="h-4 md:h-5 w-[80%] max-w-[600px] rounded-none bg-white/20" />
          <Skeleton className="h-4 md:h-5 w-[60%] max-w-[400px] mt-2 rounded-none bg-white/20" />
        </div>
      </section>

      {/* Product Grid Area Skeleton */}
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20 mt-12">
        {/* Toolbar Skeleton */}
        <div className="flex justify-between items-center py-6 border-b border-[#e5e5e5] mb-6">
          <Skeleton className="h-4 w-32 rounded-none" />
          <Skeleton className="h-4 w-24 rounded-none" />
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-16">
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
