import { CollectionProductGrid } from "@/components/collection/CollectionProductGrid";
import { getProducts, getAllCategories } from "@/lib/api";

export default async function CollectionsPage() {
  // Fetch real products from WordPress API
  const apiProducts = await getProducts();
  const allCategories = await getAllCategories();
  const sanPhamMoiCategory = allCategories.find((c) => c.slug === 'san-pham-moi' || c.slug === 'bo-suu-tap-moi');

  return (
    <main className="min-h-screen bg-white pt-8">
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20">
        {/* Page Header */}
        <div className="text-center py-12 md:py-20 border-b border-[#e5e5e5]">
          <h1 className="text-6xl md:text-6xl font-serif text-gray-900 tracking-wide mb-4">
            {"Tất Cả Sản Phẩm".normalize('NFC')}
          </h1>
          <p className="text-gray-500 uppercase tracking-widest text-6xl">
            Ready To Wear Collection
          </p>
        </div>

        {/* Product Grid */}
        <CollectionProductGrid 
          products={apiProducts} 
          categorySlug="san-pham-moi" 
          pinnedSlugs={sanPhamMoiCategory?.pinnedSlugs}
        />
      </div>
    </main>
  );
}

