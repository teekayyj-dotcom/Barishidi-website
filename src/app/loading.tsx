import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="w-full min-h-[calc(100vh-200px)] pt-32 pb-16 px-4 md:px-8 lg:px-12 xl:px-16 animate-in fade-in duration-700">
      {/* Khối Banner / Hero Skeleton */}
      <Skeleton className="w-full h-[40vh] md:h-[50vh] mb-12 rounded-none" />

      {/* Tiêu đề trang Skeleton */}
      <div className="flex flex-col items-center mb-16 space-y-6">
        <Skeleton className="h-10 w-64 md:w-96 rounded-none" />
        <Skeleton className="h-4 w-48 md:w-72 rounded-none" />
      </div>

      {/* Lưới sản phẩm Skeleton (4 cột trên desktop, 2 cột mobile) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-10 lg:gap-y-16">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col space-y-6">
            {/* Ảnh sản phẩm */}
            <Skeleton className="w-full aspect-[3/4] rounded-none" />
            {/* Thông tin sản phẩm */}
            <div className="space-y-3 flex flex-col items-center">
              <Skeleton className="h-5 w-3/4 rounded-none" />
              <Skeleton className="h-4 w-1/2 rounded-none" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
