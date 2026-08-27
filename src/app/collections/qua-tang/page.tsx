import { ProductCard } from "@/components/product/ProductCard";
import { getProductsByCategory, getAllCategories } from "@/lib/api";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const fullTitle = "QUÀ TẶNG - BARISHIDI PARIS - KHẲNG ĐỊNH PHONG THÁI, SỞ HỮU THÀNH CÔNG";
  const catDesc = "Khám phá tuyển tập những món quà hoàn mỹ từ Barishidi Paris, nơi sự tinh tế hòa quyện cùng kỹ nghệ thủ công bậc thầy.";

  return {
    title: { absolute: fullTitle },
    description: catDesc,
    openGraph: {
      title: fullTitle,
      description: catDesc,
    },
    twitter: {
      title: fullTitle,
      description: catDesc,
    },
  };
}

export default async function GiftsPage() {
  const products = await getProductsByCategory("qua-tang");
  const categories = await getAllCategories();
  const giftCategory = categories.find(c => c.slug === "qua-tang");
  const heroImage = giftCategory?.imageUrl || "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2000&auto=format&fit=crop";

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Hero Banner for Gifts */}
      <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src={heroImage}
          alt="Barishidi Gifts"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-6 tracking-wide drop-shadow-md">
            Nghệ Thuật Tặng Quà
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
            Khám phá tuyển tập những món quà hoàn mỹ từ Barishidi Paris, 
            nơi sự tinh tế hòa quyện cùng kỹ nghệ thủ công bậc thầy.
          </p>
        </div>
      </section>

      {/* Intro text */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Dấu Ấn Của Sự Đẳng Cấp
        </h2>
        <p className="text-muted-foreground leading-relaxed text-[15px]">
          Một món quà từ Barishidi không chỉ là vật phẩm, mà còn là lời gửi gắm trân trọng nhất. 
          Từ những phụ kiện da thuộc tinh xảo đến các thiết kế trang phục đẳng cấp, mỗi lựa chọn đều 
          thể hiện gu thẩm mỹ vượt thời gian.
        </p>
      </section>

      {/* Product Grid */}
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20 mt-8">
        <div className="flex justify-between items-center py-6 border-b border-border mb-12">
          <div className="text-[13px] uppercase tracking-widest font-medium text-primary">
            Bộ sưu tập Quà Tặng
          </div>
          <span className="text-muted-foreground text-lg">{products.length} gợi ý</span>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12 pb-24">
            {products.map((product, index) => (
              <ProductCard key={`${product.id || product.name}-${index}`} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center pb-32">
            <h3 className="text-3xl font-serif text-primary mb-4">Danh mục quà tặng đang được cập nhật.</h3>
            <p className="text-muted-foreground mb-8">Vui lòng quay lại sau hoặc liên hệ với chuyên viên tư vấn của chúng tôi.</p>
            <Link 
              href="/collections"
              className="inline-block border border-primary text-primary px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Xem tất cả sản phẩm
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
