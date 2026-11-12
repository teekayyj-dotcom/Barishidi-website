import { ProductCard, Product } from "@/components/product/ProductCard";
import { CollectionProductGrid } from "@/components/collection/CollectionProductGrid";
import { getCategorySlugs, getProductsByCategory, getAllCategories } from "@/lib/api";
import Link from "next/link";
import type { Metadata } from "next";

// Next.js SSR real-time rendering

export async function generateStaticParams() {
  const slugs = await getCategorySlugs();
  if (!slugs || slugs.length === 0) {
    return [{ category: 'empty-placeholder' }];
  }
  return slugs.map((slug) => ({
    category: slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const categorySlug = resolvedParams.category;
  
  const allCategories = await getAllCategories();
  const currentCategory = allCategories.find((c: any) => c.slug === categorySlug);
  
  const rawCatName = currentCategory?.name || categorySlug.replace(/-/g, ' ');
  const catName = rawCatName.normalize('NFC');
  const rawCatDesc = currentCategory?.description || `Khám phá bộ sưu tập ${catName} đẳng cấp từ BARISHIDI PARIS, được chế tác thủ công bằng kỹ thuật truyền thống kết hợp cùng thiết kế hiện đại.`;
  const catDesc = rawCatDesc.normalize('NFC');
  
  const fullTitle = `${catName.toUpperCase()} - BARISHIDI PARIS - KHẲNG ĐỊNH PHONG THÁI, SỞ HỮU THÀNH CÔNG`;

  return {
    title: { absolute: fullTitle },
    description: catDesc,
    alternates: {
      canonical: `https://barishidi.com.vn/collections/${categorySlug}`,
    },
    openGraph: {
      title: fullTitle,
      description: catDesc,
      url: `https://barishidi.com.vn/collections/${categorySlug}`,
      images: currentCategory?.imageUrl ? [{ url: currentCategory.imageUrl }] : undefined,
    },
    twitter: {
      title: fullTitle,
      description: catDesc,
      images: currentCategory?.imageUrl ? [currentCategory.imageUrl] : undefined,
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams.category;
  
  // Fetch real products from WordPress API for this category
  const apiProducts = await getProductsByCategory(categorySlug);
  
  // Fetch all categories to get the current category's image and description
  const allCategories = await getAllCategories();
  const currentCategory = allCategories.find((c: any) => c.slug === categorySlug);
  
  const bgImage = currentCategory?.imageUrl || "/images/banner-phong-cach-phoi-do.webp";
  const mobileBgImage = currentCategory?.mobileImageUrl || bgImage;
  const rawCatName = currentCategory?.name || categorySlug.replace(/-/g, ' ');
  const catName = rawCatName.normalize('NFC');
  const rawCatDesc = currentCategory?.description || `Khám phá bộ sưu tập ${catName} đẳng cấp từ Barishidi Paris, được chế tác thủ công bằng kỹ thuật truyền thống kết hợp cùng thiết kế hiện đại.`;
  const catDesc = rawCatDesc.normalize('NFC');

  return (
    <main className="min-h-screen bg-background pb-20">
      
      {/* Category Hero Banner */}
      <section className="relative w-full h-[60vh] md:h-[70vh] min-h-[400px] overflow-hidden">
        {/* Desktop Image */}
        <img 
          src={bgImage} 
          alt={catName}
          className="absolute inset-0 w-full h-full object-cover object-center hidden md:block"
        />
        {/* Mobile Image */}
        <img 
          src={mobileBgImage} 
          alt={catName}
          className="absolute inset-0 w-full h-full object-cover object-center block md:hidden"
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

      <CollectionProductGrid 
        products={apiProducts} 
        categorySlug={categorySlug} 
        pinnedSlugs={currentCategory?.pinnedSlugs}
      />
    </main>
  );
}
