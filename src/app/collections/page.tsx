import { ProductCard, Product } from "@/components/product/ProductCard";
import { getProducts } from "@/lib/api";
import Link from "next/link";

export default async function CollectionsPage() {
  // Fetch real products from WordPress API
  const apiProducts = await getProducts();
  

  return (
    <main className="min-h-screen bg-white pt-8">

      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20">
        
        {/* Page Header */}
        <div className="text-center py-12 md:py-20 border-b border-[#e5e5e5]">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 tracking-wide mb-4">
            {"Tất Cả Sản Phẩm".normalize('NFC')}
          </h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm">
            Ready To Wear Collection
          </p>
        </div>

        {/* Toolbar (Filters & Sort) */}
        <div className="flex justify-between items-center py-6 border-b border-[#e5e5e5] mb-12">
          <div className="flex items-center gap-6">
            <button className="text-[13px] uppercase tracking-widest font-medium text-gray-900 hover:text-gray-500 transition-colors flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="4" y1="21" x2="4" y2="14"></line>
                <line x1="4" y1="10" x2="4" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12" y2="3"></line>
                <line x1="20" y1="21" x2="20" y2="16"></line>
                <line x1="20" y1="12" x2="20" y2="3"></line>
                <line x1="1" y1="14" x2="7" y2="14"></line>
                <line x1="9" y1="8" x2="15" y2="8"></line>
                <line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
              Bộ Lọc
            </button>
            <span className="text-gray-400 text-sm hidden md:inline">{apiProducts.length} sản phẩm</span>
          </div>
          
          <button className="text-[13px] uppercase tracking-widest font-medium text-gray-900 hover:text-gray-500 transition-colors flex items-center gap-2">
            Sắp xếp
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>

        {/* Product Grid or Empty State */}
        {apiProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12 pb-24">
            {apiProducts.map((product, index) => (
              <ProductCard key={`${product.id || product.name}-${index}`} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center pb-32">
            <h3 className="text-xl font-serif text-gray-900 mb-4">Hiện tại chưa có sản phẩm nào trong danh mục này.</h3>
            <p className="text-gray-500 mb-8">Vui lòng quay lại sau hoặc liên hệ với chúng tôi để biết thêm chi tiết.</p>
            <Link 
              href="/"
              className="inline-block border border-gray-900 text-gray-900 px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-[#101826] hover:text-white transition-colors"
            >
              Quay lại trang chủ
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}
