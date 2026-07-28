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

  // Tải trước (pre-fetch) sản phẩm của các danh mục chính (top-level) ngay từ server
  const topLevelCategories = categories.filter(c => !c.parentSlug);
  const initialCategoryProducts: Record<string, any[]> = {};
  
  // Dùng import động hoặc lấy từ api.ts để gọi hàm
  const { getProductsByCategorySlug } = await import('@/lib/api');
  
  await Promise.all(
    topLevelCategories.map(async (category) => {
      try {
        const products = await getProductsByCategorySlug(category.slug);
        if (products && products.length > 0) {
          initialCategoryProducts[category.slug] = products;
        }
      } catch (error) {
        // Bỏ qua lỗi để không làm hỏng trang
      }
    })
  );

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
