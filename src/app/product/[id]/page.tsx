import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductDetailsSection } from "@/components/product/ProductDetailsSection";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { getAllProductIds, getProductById, getProducts } from "@/lib/api";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// Next.js SSR real-time rendering

// Note: Ensure page component signature works with Next.js App Router for dynamic params
export async function generateStaticParams() {
  const ids = await getAllProductIds();
  if (!ids || ids.length === 0) {
    return [{ id: 'empty-placeholder' }];
  }
  return ids.map((id) => ({
    id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProductById(resolvedParams.id);
  
  if (!product) {
    return {
      title: "Sản phẩm không tồn tại | BARISHIDI PARIS",
    };
  }

  const plainDescription = product.description 
    ? product.description.replace(/<[^>]*>?/gm, '').substring(0, 160) 
    : "Khám phá sản phẩm cao cấp từ BARISHIDI PARIS.";

  return {
    title: product.name,
    description: plainDescription,
    alternates: {
      canonical: `https://barishidi.com.vn/product/${resolvedParams.id}`,
    },
    openGraph: {
      title: product.name,
      description: plainDescription,
      url: `https://barishidi.com.vn/product/${resolvedParams.id}`,
      images: product.image ? [{ url: product.image }] : undefined,
    },
    twitter: {
      title: product.name,
      description: plainDescription,
      images: product.image ? [product.image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  // Await the params object before accessing its properties (Next.js 15+ requirement)
  const resolvedParams = await params;
  
  // Lấy chi tiết sản phẩm từ API
  const product = await getProductById(resolvedParams.id);
  
  if (!product) {
    notFound(); // Trả về trang 404 nếu không tìm thấy
  }

  // Lấy danh sách sản phẩm liên quan
  const allProducts = await getProducts();
  const relatedProducts = allProducts.filter(p => p.href !== `/product/${resolvedParams.id}` && p.stockStatus !== 'OUT_OF_STOCK').slice(0, 8);

  return (
    <main className="min-h-screen bg-background pt-8">
      
      {/* Product Main Section */}
      <div className="max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-16 xl:gap-24 px-4 md:px-8">
        <ProductGallery images={product.gallery} />
        <ProductInfo 
          product={product}
          title={product.name}
          price={product.price}
          description={product.description}
        />
      </div>
      
      {/* Detailed Accordion Section */}
      <ProductDetailsSection 
        description={product.productDetailInfo || product.description}
        material={product.productMaterial}
        care={product.productCare}
        shipping={product.productReturn}
      />

      {/* Related Products Section */}
      <section className="py-20 bg-background mt-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-gray-900 tracking-wide uppercase">CÓ THỂ BẠN SẼ THÍCH</h2>
          <div className="w-12 h-[1px] bg-gray-300 mx-auto mt-6"></div>
        </div>
        {relatedProducts.length > 0 && <ProductCarousel products={relatedProducts} hideDescription={true} />}
      </section>
    </main>
  );
}
