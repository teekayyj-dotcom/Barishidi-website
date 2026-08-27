import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { getAllCategories, getAllPosts, getPostsByCategorySlug } from "@/lib/api";
import { AppProviders } from "@/components/providers/AppProviders";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-serif",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://barishidi.com.vn"),
  title: {
    default: "BARISHIDI PARIS - KHẲNG ĐỊNH PHONG THÁI, SỞ HỮU THÀNH CÔNG",
    template: "%s | BARISHIDI PARIS"
  },
  description:
    "Khám phá bộ sưu tập thời trang nam cao cấp từ Barishidi: giày tây, trang phục, đồ da và phụ kiện. Bậc thầy của sự thanh lịch, nghệ nhân của sức hút từ năm 1895.",
  keywords: [
    "Barishidi",
    "luxury shoes",
    "men's fashion",
    "leather goods",
    "ready-to-wear",
    "Venezia leather",
    "patina",
  ],
  openGraph: {
    title: "BARISHIDI PARIS - KHẲNG ĐỊNH PHONG THÁI, SỞ HỮU THÀNH CÔNG",
    description: "Khám phá bộ sưu tập thời trang nam cao cấp từ Barishidi: giày tây, trang phục, đồ da và phụ kiện. Bậc thầy của sự thanh lịch, nghệ nhân của sức hút từ năm 1895.",
    siteName: "BARISHIDI PARIS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BARISHIDI PARIS - KHẲNG ĐỊNH PHONG THÁI, SỞ HỮU THÀNH CÔNG",
    description: "Khám phá bộ sưu tập thời trang nam cao cấp từ Barishidi: giày tây, trang phục, đồ da và phụ kiện. Bậc thầy của sự thanh lịch, nghệ nhân của sức hút từ năm 1895.",
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getAllCategories();
  const posts = await getAllPosts();
  const services = await getPostsByCategorySlug('dich-vu');

  // Tải trước (pre-fetch) sản phẩm của TẤT CẢ danh mục ngay từ server (tối ưu tốc độ 0s delay cho Mega Menu)
  let initialCategoryProducts: Record<string, any[]> = {};
  let menuBanners = { sale: null as string | null, lookbook: null as string | null, sanPhamMoi: null as string | null };
  let searchData = { featuredProducts: [] as any[], topCategories: [] as any[] };
  let footerMenus: any[] = [];
  let headerMenu: any[] | null = null;
  let showroomsList: any[] = [];
  
  try {
    // Dùng import động hoặc lấy từ api.ts để gọi hàm
    const { getProductsForMultipleCategories, getProducts, getLookbooks, getFeaturedProducts, getTopCategories, getFooterMenus, getHeaderMenu, getShowrooms } = await import('@/lib/api');
    
    const [fetchedFeatured, fetchedTop, fetchedFooterMenus, fetchedHeaderMenu, fetchedShowrooms] = await Promise.all([
      getFeaturedProducts(),
      getTopCategories(),
      getFooterMenus(),
      getHeaderMenu(),
      getShowrooms()
    ]);
    searchData.featuredProducts = fetchedFeatured;
    searchData.topCategories = fetchedTop;
    footerMenus = fetchedFooterMenus;
    headerMenu = fetchedHeaderMenu;
    showroomsList = fetchedShowrooms;
    
    // Lấy tất cả slug của danh mục
    const allSlugs = categories.map(c => c.slug);
    
    // Gửi 1 request duy nhất tới GraphQL để lấy 3 sản phẩm mới nhất của mỗi danh mục
    initialCategoryProducts = await getProductsForMultipleCategories(allSlugs, 3);
    
    // Thêm danh sách sản phẩm mới nhất toàn hệ thống cho mục "Sản phẩm mới"
    const latestProducts = await getProducts();
    initialCategoryProducts['san-pham-moi'] = latestProducts.slice(0, 3).map((p: any) => ({
      databaseId: p.id,
      name: p.name,
      slug: p.href.replace('/product/', ''),
      image: { sourceUrl: p.image }
    }));

    // Lấy ảnh banner cho MegaMenu
    const saleCat = categories.find(c => c.slug === 'sale');
    const sanPhamMoiCat = categories.find(c => c.slug === 'san-pham-moi');
    const lookbooks = await getLookbooks();
    const latestLookbook = lookbooks[0];
    
    menuBanners.sale = saleCat?.imageUrl || null;
    menuBanners.sanPhamMoi = sanPhamMoiCat?.imageUrl || null;
    menuBanners.lookbook = latestLookbook?.featuredImage?.node?.sourceUrl 
      || latestLookbook?.lookbookFields?.thumbnailImage?.node?.sourceUrl 
      || "/images/banner-phong-cach-phoi-do.webp";

  } catch (error) {
    // Bỏ qua lỗi để không làm hỏng trang
    console.error("Failed to prefetch data for layout:", error);
  }

  return (
    <html
      lang="vi"
      className={`${dmSans.variable} ${playfairDisplay.variable} antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <AppProviders>
          <SmoothScroll>
            <Header 
              categories={categories} 
              posts={posts.slice(0, 4)} 
              services={services}
              initialCategoryProducts={initialCategoryProducts} 
              menuBanners={menuBanners} 
              searchData={searchData} 
              mainMenu={headerMenu}
              showrooms={showroomsList}
            />
            <main className="flex-1">{children}</main>
            <Footer menus={footerMenus} />
          </SmoothScroll>
        </AppProviders>
      </body>
    </html>
  );
}
