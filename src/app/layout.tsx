import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { getAllCategories, getAllPosts } from "@/lib/api";
import { AppProviders } from "@/components/providers/AppProviders";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Barishidi Paris",
  description:
    "Discover Barishidi's luxury collection of men's shoes, ready-to-wear, leather goods, and accessories. Master of Elegance, Artisans of Allure since 1895.",
  keywords: [
    "Barishidi",
    "luxury shoes",
    "men's fashion",
    "leather goods",
    "ready-to-wear",
    "Venezia leather",
    "patina",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getAllCategories();
  const posts = await getAllPosts();

  // Tải trước (pre-fetch) sản phẩm của TẤT CẢ danh mục ngay từ server (tối ưu tốc độ 0s delay cho Mega Menu)
  let initialCategoryProducts: Record<string, any[]> = {};
  
  try {
    // Dùng import động hoặc lấy từ api.ts để gọi hàm
    const { getProductsForMultipleCategories, getProducts } = await import('@/lib/api');
    
    // Lấy tất cả slug của danh mục
    const allSlugs = categories.map(c => c.slug);
    
    // Gửi 1 request duy nhất tới GraphQL để lấy 3 sản phẩm mới nhất của mỗi danh mục
    initialCategoryProducts = await getProductsForMultipleCategories(allSlugs, 3);
    
    // Thêm danh sách sản phẩm mới nhất toàn hệ thống cho mục "Sản phẩm mới"
    const latestProducts = await getProducts();
    initialCategoryProducts['san-pham-moi'] = latestProducts.slice(0, 3).map(p => ({
      databaseId: p.id,
      name: p.name,
      slug: p.href.replace('/product/', ''),
      image: { sourceUrl: p.image }
    }));
  } catch (error) {
    // Bỏ qua lỗi để không làm hỏng trang
    console.error("Failed to prefetch multiple categories:", error);
  }

  return (
    <html
      lang="en"
      className="antialiased font-sans"
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <AppProviders>
          <SmoothScroll>
            <Header categories={categories} posts={posts.slice(0, 4)} initialCategoryProducts={initialCategoryProducts} />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScroll>
        </AppProviders>
      </body>
    </html>
  );
}
