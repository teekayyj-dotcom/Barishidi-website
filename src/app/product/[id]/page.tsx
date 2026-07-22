import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { Header } from "@/components/layout/Header";

// Next.js static export requires generateStaticParams for dynamic routes
export async function generateStaticParams() {
  return [
    { id: "1" },
    { id: "2" },
    { id: "3" },
    { id: "4" }
  ];
}

// Note: Ensure page component signature works with Next.js App Router for dynamic params
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  // Await the params object before accessing its properties (Next.js 15+ requirement)
  const resolvedParams = await params;
  
  // Hardcoded mock data based on existing public images
  const mockProduct = {
    title: "Makore Slim Andy Compact Wallet",
    price: "15,500,000 VND",
    description: "Chiếc ví nhỏ gọn Makore Slim Andy được chế tác từ dòng da Venezia trứ danh, mang đến vẻ đẹp cổ điển và sang trọng vượt thời gian. Thiết kế thông minh tối giản nhưng vẫn đáp ứng đủ nhu cầu lưu trữ thẻ và tiền mặt hằng ngày của các quý ông hiện đại.",
    images: [
      "/images/product-briefcase.png",
      "/images/product-wallet.png",
      "/images/product-messenger.png",
      "/images/product-cardholder.png",
    ]
  };

  return (
    <main className="min-h-screen bg-white pt-[120px]">
      <Header transparentOnTop={false} />
      
      {/* Product Main Section */}
      <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 md:grid-cols-2">
        <ProductGallery images={mockProduct.images} />
        <ProductInfo 
          title={mockProduct.title}
          price={mockProduct.price}
          description={mockProduct.description}
        />
      </div>

      {/* Related Products Section */}
      <section className="py-20 bg-[#F9F9F7] mt-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-gray-900 tracking-wide mb-4">Gợi ý cho bạn</h2>
          <p className="text-gray-500 uppercase tracking-widest text-sm">You may also like</p>
        </div>
        <ProductCarousel />
      </section>
    </main>
  );
}
