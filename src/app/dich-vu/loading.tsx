import { Skeleton } from "@/components/ui/Skeleton";

export default function ServicesLoading() {
  return (
    <main className="min-h-screen bg-background animate-in fade-in duration-700">
      {/* Hero Section Skeleton */}
      <div className="relative w-full h-[100vh] overflow-hidden bg-[#f5f5f5] flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-12 lg:px-20">
        <Skeleton className="h-10 md:h-12 lg:h-14 w-64 md:w-96 rounded-none mb-6" />
        <div className="space-y-3 w-full max-w-2xl">
          <Skeleton className="h-4 w-full rounded-none" />
          <Skeleton className="h-4 w-5/6 rounded-none" />
          <Skeleton className="h-4 w-4/6 rounded-none" />
        </div>
      </div>

      {/* Map Section Skeleton */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32 border-t border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Map */}
          <div className="order-2 lg:order-1 lg:col-span-7 relative h-[500px] lg:h-[600px] bg-[#f8f8f8] flex items-center justify-center overflow-hidden">
            <Skeleton className="w-full h-full rounded-none" />
            {/* Floating Info Card Skeleton */}
            <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-fit md:min-w-[400px] bg-white p-8 shadow-xl flex flex-col space-y-4 z-10">
              <Skeleton className="h-4 w-32 rounded-none" />
              <Skeleton className="h-4 w-64 rounded-none" />
              <Skeleton className="h-5 w-40 rounded-none" />
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="order-1 lg:order-2 flex flex-col justify-center lg:col-span-5">
            <Skeleton className="h-4 w-24 rounded-none mb-6" />
            <Skeleton className="h-10 w-64 rounded-none mb-8" />

            <div className="space-y-8 mt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Skeleton className="h-10 w-full rounded-none" />
                <Skeleton className="h-10 w-full rounded-none" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Skeleton className="h-10 w-full rounded-none md:col-span-2" />
                <Skeleton className="h-10 w-full rounded-none" />
                <Skeleton className="h-10 w-full rounded-none" />
              </div>
              <div className="space-y-4 pt-4">
                <Skeleton className="h-4 w-48 rounded-none" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Skeleton className="h-12 w-full rounded-none" />
                  <Skeleton className="h-12 w-full rounded-none" />
                </div>
              </div>
              <Skeleton className="h-14 w-full rounded-none mt-8" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
