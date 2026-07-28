import { Skeleton } from "@/components/ui/Skeleton";

export default function HomeLoading() {
  return (
    <main className="relative w-full animate-in fade-in duration-700 bg-white">
      
      {/* Hero Section Skeleton (100vh) */}
      <section className="relative w-full h-screen overflow-hidden bg-gray-100">
        <Skeleton className="absolute inset-0 w-full h-full rounded-none bg-gray-200" />
        
        {/* Dark overlay (lighter for skeleton) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        
        {/* Content Skeleton */}
        <div className="absolute inset-0 flex flex-col items-start justify-end pb-16 md:pb-24 px-4 md:px-8 lg:px-12">
          <Skeleton className="h-8 md:h-12 w-64 md:w-96 mb-6 rounded-none bg-white/60" />
          <Skeleton className="h-6 md:h-8 w-32 rounded-none bg-white/60" />
        </div>
      </section>

      {/* Collection Slider Section Skeleton */}
      <section className="py-20 px-4 md:px-8 lg:px-12 relative z-10 bg-white">
        <div className="flex justify-between items-end mb-10">
          <Skeleton className="h-8 w-48 rounded-none" />
          <Skeleton className="h-4 w-24 rounded-none hidden md:block" />
        </div>
        
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="min-w-[280px] md:min-w-[350px] lg:min-w-[400px] h-[400px] md:h-[500px] rounded-none" />
          ))}
        </div>
      </section>
      
      {/* Product Carousel Section Skeleton */}
      <section className="py-16 px-4 md:px-8 lg:px-12 bg-white relative z-10">
        <div className="flex flex-col items-center mb-12">
          <Skeleton className="h-8 w-64 mb-6 rounded-none" />
          <Skeleton className="h-[1px] w-12 rounded-none" />
        </div>
        
        <div className="flex gap-6 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="min-w-[250px] md:min-w-[300px] flex flex-col space-y-4">
              <Skeleton className="w-full aspect-[3/4] rounded-none" />
              <div className="space-y-2 pt-2 flex flex-col items-center">
                <Skeleton className="h-4 w-3/4 rounded-none" />
                <Skeleton className="h-4 w-1/2 rounded-none" />
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
