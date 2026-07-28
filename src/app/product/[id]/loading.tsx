import { Skeleton } from "@/components/ui/Skeleton";

export default function ProductLoading() {
  return (
    <main className="min-h-screen bg-background pt-24 animate-in fade-in duration-700">
      
      {/* Product Main Section Skeleton */}
      <div className="max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-16 xl:gap-24 px-4 md:px-8">
        
        {/* Gallery Skeleton */}
        <div className="w-full lg:w-[60%] flex gap-4">
          {/* Thumbnails (desktop only) */}
          <div className="hidden lg:flex flex-col gap-4 w-[100px]">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="w-full aspect-[3/4] rounded-none" />
            ))}
          </div>
          {/* Main Image */}
          <Skeleton className="w-full flex-1 aspect-[3/4] md:aspect-auto md:h-[80vh] rounded-none" />
        </div>

        {/* Product Info Skeleton */}
        <div className="w-full lg:w-[40%] flex flex-col pt-4 lg:pt-10">
          <Skeleton className="h-4 w-24 mb-6 rounded-none" />
          <Skeleton className="h-8 md:h-10 w-3/4 mb-6 rounded-none" />
          <Skeleton className="h-6 w-32 mb-10 rounded-none" />
          
          <Skeleton className="h-14 w-full mb-8 rounded-none" />
          
          <div className="space-y-4 mb-10">
            <Skeleton className="h-4 w-full rounded-none" />
            <Skeleton className="h-4 w-full rounded-none" />
            <Skeleton className="h-4 w-3/4 rounded-none" />
          </div>
          
          <Skeleton className="h-16 w-full rounded-none" />
        </div>
      </div>
      
    </main>
  );
}
