import { ProductCard, Product } from "@/components/product/ProductCard";
import { getCategorySlugs, getProductsByCategory, getAllCategories } from "@/lib/api";
import Link from "next/link";

export async function generateStaticParams() {
  const slugs = await getCategorySlugs();
  return slugs.map((slug) => ({
    category: slug,
  }));
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams.category;
  
  // Fetch real products from WordPress API for this category
  const apiProducts = await getProductsByCategory(categorySlug);
  
  // Fetch all categories to get the current category's image and description
  const allCategories = await getAllCategories();
  const currentCategory = allCategories.find((c: any) => c.slug === categorySlug);
  
  const bgImage = currentCategory?.imageUrl || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=1600&auto=format&fit=crop";
  const catName = currentCategory?.name || categorySlug.replace(/-/g, ' ');
  const catDesc = currentCategory?.description || `Khám phá bộ sưu tập ${catName} đẳng cấp từ Barishidi Paris, được chế tác thủ công bằng kỹ thuật truyền thống kết hợp cùng thiết kế hiện đại.`;

  return (
    <main className="min-h-screen bg-white pb-20">
      
      {/* Category Hero Banner */}
      <section className="relative w-full h-[60vh] md:h-[70vh] min-h-[400px] overflow-hidden">
        <img 
          src={bgImage} 
          alt={catName}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark overlay gradients */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        
        {/* Banner Content */}
        <div className="absolute inset-0 flex flex-col items-start justify-end pb-16 md:pb-24 px-4 md:px-8 lg:px-12 text-left text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif capitalize tracking-wide text-white drop-shadow-md mb-4">
            {catName}
          </h1>
          {catDesc && (
            <p className="text-white/90 text-sm md:text-base leading-relaxed drop-shadow max-w-[600px]">
              {catDesc}
            </p>
          )}
        </div>
      </section>

      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20 mt-12">
        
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
              className="inline-block border border-gray-900 text-gray-900 px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-colors"
            >
              Quay lại trang chủ
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}
