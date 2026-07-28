import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main className="min-h-screen bg-white">
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        
        {/* Cột trái: Thông tin và Sản phẩm */}
        <div className="w-full lg:w-1/2 flex flex-col justify-start px-6 md:px-16 lg:px-24 pt-12 lg:pt-16 pb-16 lg:pb-24 order-2 lg:order-1 border-r border-gray-100 bg-[#fafafa] lg:bg-white">
          <Skeleton className="h-4 w-32 mb-6 rounded-none" />

          <Skeleton className="h-3 w-32 mb-6 rounded-none" />
          <Skeleton className="h-10 md:h-12 w-3/4 mb-6 rounded-none" />
          
          <div className="space-y-2 mb-12">
            <Skeleton className="h-4 w-full rounded-none" />
            <Skeleton className="h-4 w-5/6 rounded-none" />
            <Skeleton className="h-4 w-4/6 rounded-none" />
          </div>

          <div className="w-full h-[1px] bg-gray-200 mb-12"></div>

          <Skeleton className="h-3 w-48 mb-8 rounded-none" />
          
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-6 p-4 -ml-4">
                <div className="w-24 h-32 relative flex-shrink-0">
                  <Skeleton className="w-full h-full rounded-none" />
                </div>
                <div className="flex flex-col flex-1 space-y-3">
                  <Skeleton className="h-5 w-3/4 rounded-none" />
                  <Skeleton className="h-4 w-1/3 rounded-none" />
                  <Skeleton className="h-3 w-20 mt-4 rounded-none" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cột phải: Hình ảnh mẫu */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <div className="relative w-full h-[60vh] lg:h-screen lg:sticky lg:top-0">
            <Skeleton className="w-full h-full rounded-none" />
          </div>
        </div>
      </div>
    </main>
  );
}
