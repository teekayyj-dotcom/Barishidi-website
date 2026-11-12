import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import {
  getAllProductIds,
  getCategorySlugs,
  getLookbooks,
  getAllPageSlugs,
  getPostsByCategorySlug,
  type PostData,
} from "@/lib/api";

const BASE_URL = "https://barishidi.com.vn";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();

  // ——— Static routes (luôn tồn tại) ———
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/collections`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/collections/qua-tang`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/kham-pha`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/kham-pha/cam-nang`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/dich-vu`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/showroom`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // ——— Dynamic: Danh mục sản phẩm (/collections/[category]) ———
  let categoryRoutes: MetadataRoute.Sitemap = [];
  try {
    const categorySlugs = await getCategorySlugs();
    categoryRoutes = (categorySlugs || []).map((slug) => ({
      url: `${BASE_URL}/collections/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));
  } catch (e) {
    console.error("[sitemap] Failed to fetch category slugs:", e);
  }

  // ——— Dynamic: Sản phẩm (/product/[id]) ———
  let productRoutes: MetadataRoute.Sitemap = [];
  try {
    const productIds = await getAllProductIds();
    productRoutes = (productIds || []).map((id) => ({
      url: `${BASE_URL}/product/${id}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  } catch (e) {
    console.error("[sitemap] Failed to fetch product IDs:", e);
  }

  // ——— Dynamic: Cẩm nang / Lookbook (/kham-pha/cam-nang/[id]) ———
  let lookbookRoutes: MetadataRoute.Sitemap = [];
  try {
    const lookbooks = await getLookbooks();
    lookbookRoutes = (lookbooks || []).map((guide) => ({
      url: `${BASE_URL}/kham-pha/cam-nang/${guide.slug}`,
      lastModified: guide.date ? new Date(guide.date).toISOString() : now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));
  } catch (e) {
    console.error("[sitemap] Failed to fetch lookbooks:", e);
  }

  // ——— Dynamic: Trang Khám Phá con (/kham-pha/[slug]) ———
  let khamPhaRoutes: MetadataRoute.Sitemap = [];
  try {
    const khamPhaPosts = await getPostsByCategorySlug("kham-pha");
    khamPhaRoutes = (khamPhaPosts || []).map((post: PostData) => ({
      url: `${BASE_URL}${post.href}`,
      lastModified: post.date ? new Date(post.date).toISOString() : now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));
  } catch (e) {
    console.error("[sitemap] Failed to fetch kham-pha posts:", e);
  }

  // ——— Dynamic: WordPress Pages (/[slug]) ———
  let pageRoutes: MetadataRoute.Sitemap = [];
  try {
    const pageSlugs = await getAllPageSlugs();
    // Lọc bỏ các slug trùng với routes đã có
    const excludedSlugs = new Set([
      "collections", "kham-pha", "dich-vu", "showroom",
      "cart", "checkout", "wishlist",
    ]);
    pageRoutes = (pageSlugs || [])
      .filter((slug) => !excludedSlugs.has(slug))
      .map((slug) => ({
        url: `${BASE_URL}/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }));
  } catch (e) {
    console.error("[sitemap] Failed to fetch page slugs:", e);
  }

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...lookbookRoutes,
    ...khamPhaRoutes,
    ...pageRoutes,
  ];
}
