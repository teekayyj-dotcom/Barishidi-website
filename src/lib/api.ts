import { Product } from "@/components/product/ProductCard";

export interface StoreLocation {
  name: string;
  address: string;
  phoneNumber: string;
}

export function formatVndPrice(priceHtml: string): string {
  if (!priceHtml) return "Liên hệ";
  // Xóa các thẻ HTML và decode các ký tự cơ bản
  let cleaned = priceHtml.replace(/<[^>]*>?/gm, '').replace(/&nbsp;/g, ' ').replace(/&#8363;/g, '₫').trim();
  
  if (cleaned.toLowerCase() === "liên hệ" || cleaned === "") return "Liên hệ";

  // Tìm các định dạng giá có chứa ký hiệu tiền tệ ở trước hoặc sau
  return cleaned.replace(/(?:₫|VND|\$|&#8363;)\s*([\d,\.]+)|([\d,\.]+)\s*(?:₫|VND|\$|&#8363;)/gi, (match, p1, p2) => {
    let numStr = p1 || p2;
    if (!numStr) return match;
    
    // Loại bỏ phần thập phân .00 hoặc ,00
    if (numStr.endsWith('.00')) numStr = numStr.slice(0, -3);
    if (numStr.endsWith(',00')) numStr = numStr.slice(0, -3);
    
    // Chuẩn hóa dấu phẩy thành dấu chấm (VD: 7,950 -> 7.950)
    numStr = numStr.replace(/,/g, '.');
    
    return `${numStr} ₫`;
  });
}

function normalizeData<T>(obj: T): T {
  if (typeof obj === "string") {
    return obj.normalize("NFC") as unknown as T;
  }
  if (Array.isArray(obj)) {
    return obj.map(normalizeData) as unknown as T;
  }
  if (obj !== null && typeof obj === "object") {
    const res: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      res[key] = normalizeData(value);
    }
    return res as unknown as T;
  }
  return obj;
}

// In-memory Promise cache for GraphQL requests to eliminate duplicate fetches during build and SSR
const graphQLMemoryCache = new Map<string, Promise<any>>();

export async function fetchGraphQL(query: string, variables = {}, nextOptions?: RequestInit) {
  const WP_URL = process.env.WORDPRESS_API_URL || process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://cms.barishidi.com.vn/graphql";
  
  const isNoStore = nextOptions?.cache === 'no-store';
  const cacheKey = isNoStore ? null : `${query.trim()}__${JSON.stringify(variables)}`;

  if (cacheKey && graphQLMemoryCache.has(cacheKey)) {
    return graphQLMemoryCache.get(cacheKey)!;
  }

  const fetchPromise = (async () => {
    let fetchUrl = WP_URL;
    const headers: Record<string, string> = { 
      "Content-Type": "application/json",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    };

    try {
      const urlObj = new URL(WP_URL);
      if (urlObj.username && urlObj.password) {
        headers["Authorization"] = "Basic " + Buffer.from(`${urlObj.username}:${urlObj.password}`).toString("base64");
        // Xoá thông tin đăng nhập khỏi URL vì fetch() không hỗ trợ URL chứa credentials
        urlObj.username = '';
        urlObj.password = '';
        fetchUrl = urlObj.toString();
      }
    } catch (e) {
      // Nếu URL parse lỗi, giữ nguyên WP_URL
    }
    
    let res;
    let retries = 5;
    
    // Gentle throttle for real uncached network requests to prevent Hostinger rate-limiting
    await new Promise(resolve => setTimeout(resolve, 150 + Math.random() * 200));

    while (retries > 0) {
      try {
        res = await fetch(fetchUrl, {
          method: "POST",
          headers,
          body: JSON.stringify({ query, variables }),
          signal: AbortSignal.timeout(30000), // Tăng timeout lên 30s
          cache: "force-cache", // BẮT BUỘC ở Next.js 15+ để tránh DDoS Hostinger lúc build
          ...nextOptions,
        });
        break; // Success, exit retry loop
      } catch (error) {
        console.error(`Fetch failed (retries left: ${retries - 1}):`, error);
        retries--;
        if (retries === 0) throw error;
        // Exponential backoff with jitter: 2s, 4s, 8s, 16s + random 1-2s
        const delay = (Math.pow(2, 5 - retries) * 1000) + (Math.random() * 2000);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    if (!res) {
      throw new Error("Failed to fetch after retries");
    }

    try {
      const json = await res.json();
      if (json.errors) {
        console.error("GraphQL Errors:", json.errors);
        return null;
      }
      return normalizeData(json.data);
    } catch (error) {
      console.error("Failed to fetch from WordPress API:", error);
      return null; 
    }
  })();

  if (cacheKey) {
    graphQLMemoryCache.set(cacheKey, fetchPromise);
    // Remove from cache if request returns null or rejects, allowing future retries
    fetchPromise.then((data) => {
      if (!data) {
        graphQLMemoryCache.delete(cacheKey);
      }
    }).catch(() => {
      graphQLMemoryCache.delete(cacheKey);
    });
  }

  return fetchPromise;
}

// 1. Lấy danh sách sản phẩm
const GET_PRODUCTS_QUERY = `
  query GetProducts($after: String) {
    products(first: 100, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        databaseId
        name
        slug
        image {
          sourceUrl
        }
        ... on SimpleProduct {
          stockStatus
          price
        }
        ... on VariableProduct {
          stockStatus
          price
        }
        ... on ProductWithAttributes {
          attributes {
            nodes {
              name
              ... on GlobalProductAttribute {
                terms {
                  nodes {
                    name
                    slug
                    description
                  }
                }
              }
              ... on LocalProductAttribute {
                options
              }
            }
          }
        }
      }
    }
  }
`;

function extractAttributeTerms(node: any, slugs: string[]): string {
  if (!node.attributes?.nodes) return "";
  const attr = node.attributes.nodes.find((a: any) => slugs.includes(a.name) || slugs.includes(a.name.toLowerCase()));
  if (attr?.terms?.nodes?.length > 0) {
    return attr.terms.nodes.map((t: any) => t.name).join(", ");
  }
  if (attr?.options?.length > 0) {
    return attr.options.join(", ");
  }
  return "";
}

let cachedProductsPromise: Promise<Product[]> | null = null;

export async function getProducts(): Promise<Product[]> {
  if (cachedProductsPromise) {
    return cachedProductsPromise;
  }

  cachedProductsPromise = (async () => {
    let allNodes: any[] = [];
    let hasNextPage = true;
    let after: string | null = null;

    while (hasNextPage) {
      const data = await fetchGraphQL(GET_PRODUCTS_QUERY, { after });
      if (!data?.products?.nodes) break;
      
      allNodes = allNodes.concat(data.products.nodes);
      
      if (data.products.pageInfo?.hasNextPage) {
        after = data.products.pageInfo.endCursor;
      } else {
        hasNextPage = false;
      }
    }

    if (allNodes.length === 0) return [];

    return allNodes.map((node: any) => {
      const rawPrice = formatVndPrice(node.price);
      
      const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
      
      const { colors } = extractProductAttributes(node);

      return {
        id: node.databaseId?.toString(),
        name: node.name,
        material: material, 
        price: rawPrice,
        image: node.image?.sourceUrl || "/images/hero-banner.png", 
        href: `/product/${node.slug}`,
        colors,
        stockStatus: node.stockStatus,
      };
    });
  })();

  cachedProductsPromise.catch(() => {
    cachedProductsPromise = null;
  });

  return cachedProductsPromise;
}

// 2. Lấy tất cả ID sản phẩm (cho generateStaticParams)
const GET_ALL_PRODUCT_IDS = `
  query GetAllProductIds($after: String) {
    products(first: 100, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        slug
      }
    }
  }
`;

export async function getAllProductIds(): Promise<string[]> {
  let allSlugs: string[] = [];
  let hasNextPage = true;
  let after: string | null = null;

  while (hasNextPage) {
    const data = await fetchGraphQL(GET_ALL_PRODUCT_IDS, { after });
    if (!data?.products?.nodes) break;
    
    allSlugs = allSlugs.concat(data.products.nodes.map((node: any) => node.slug).filter(Boolean));
    
    if (data.products.pageInfo?.hasNextPage) {
      after = data.products.pageInfo.endCursor;
    } else {
      hasNextPage = false;
    }
  }
  return allSlugs;
}

// Lấy sản phẩm theo danh mục
export async function getProductsByCategorySlug(slug: string, first: number = 3): Promise<any[]> {
  const query = `
    query GetProductsByCategory($slug: [String], $first: Int) {
      products(first: $first, where: { categoryIn: $slug }) {
        nodes {
          databaseId
          name
          slug
          image {
            sourceUrl
          }
        }
      }
    }
  `;
  
  const data = await fetchGraphQL(query, { slug: [slug], first });
  if (!data?.products?.nodes) return [];
  return data.products.nodes;
}

// Lấy sản phẩm cho nhiều danh mục cùng lúc bằng 1 query duy nhất (tối ưu tốc độ cho Mega Menu)
export async function getProductsForMultipleCategories(slugs: string[], first: number = 3): Promise<Record<string, any[]>> {
  if (!slugs || slugs.length === 0) return {};
  
  // Xây dựng GraphQL query với các Alias để lấy từng danh mục trong cùng 1 request
  const aliases = slugs.map((slug, idx) => {
    // Tên alias không được chứa dấu gạch ngang, nên thay bằng dấu gạch dưới
    const aliasName = `cat_${slug.replace(/-/g, '_')}`;
    return `
      ${aliasName}: products(first: ${first}, where: { categoryIn: ["${slug}"] }) {
        nodes {
          databaseId
          name
          slug
          image {
            sourceUrl
          }
        }
      }
    `;
  }).join('\n');

  const query = `
    query GetMultipleCategoryProducts {
      ${aliases}
    }
  `;
  
  const data = await fetchGraphQL(query);
  if (!data) return {};

  const result: Record<string, any[]> = {};
  
  slugs.forEach((slug) => {
    const aliasName = `cat_${slug.replace(/-/g, '_')}`;
    if (data[aliasName]?.nodes) {
      result[slug] = data[aliasName].nodes;
    }
  });

  return result;
}

// Lấy sản phẩm theo mảng slug (cho Cẩm nang phối đồ)
export async function getProductsBySlugs(slugs: string[], first: number = 20): Promise<any[]> {
  const query = `
    query GetProductsBySlugs($slugs: [String], $first: Int) {
      products(first: $first, where: { slugIn: $slugs }) {
        nodes {
          databaseId
          name
          slug
          image {
            sourceUrl
          }
          ... on SimpleProduct {
          stockStatus
          price
          }
          ... on VariableProduct {
          stockStatus
          price
          }
        }
      }
    }
  `;
  
  const data = await fetchGraphQL(query, { slugs, first });
  if (!data?.products?.nodes) return [];
  
  // Format the price field similarly to getProducts()
  return data.products.nodes.map((node: any) => {
    const rawPrice = node.price ? formatVndPrice(node.price) : "Liên hệ";
    return {
      ...node,
      price: rawPrice,
      href: `/product/${node.slug}`
    };
  });
}

// --- Cẩm nang phối đồ (Lookbooks) ---

const GET_HEADER_MENU = `
  # Cache buster 1
  query GetHeaderMenu {
    menus {
      nodes {
        name
        slug
        locations
        menuItems(first: 50) {
          nodes {
            id
            parentId
            label
            url
            path
          }
        }
      }
    }
  }
`;

export async function getHeaderMenu() {
  const data = await fetchGraphQL(GET_HEADER_MENU);
  const menus = data?.menus?.nodes || [];
  
  // Try to find by location PRIMARY / HEADER_MENU, or fallback to slug 'header-menu' or 'menu-chinh'
  let headerMenu = menus.find((m: any) => 
    m.locations?.includes('PRIMARY') || 
    m.locations?.includes('HEADER_MENU') ||
    m.locations?.some((loc: string) => loc.toUpperCase().includes('HEADER'))
  );
  if (!headerMenu) {
    headerMenu = menus.find((m: any) => m.slug === 'header-menu' || m.slug === 'menu-chinh');
  }

  if (!headerMenu) return null;

  const rawItems = headerMenu.menuItems?.nodes || [];
  
  // Create a map to easily find items
  const itemsMap: Record<string, any> = {};
  
  rawItems.forEach((item: any) => {
    let slug = '';
    let href = item.url;
    
    if (item.path) {
       href = item.path.endsWith('/') && item.path !== '/' ? item.path.slice(0, -1) : item.path;
       const parts = href.split('/').filter(Boolean);
       slug = parts[parts.length - 1] || '';
    } else {
       try {
           const urlObj = new URL(item.url);
           href = urlObj.pathname;
           href = href.endsWith('/') && href !== '/' ? href.slice(0, -1) : href;
           const parts = href.split('/').filter(Boolean);
           slug = parts[parts.length - 1] || '';
       } catch (e) {
           href = item.url;
           const parts = href.split('/').filter(Boolean);
           slug = parts[parts.length - 1] || '';
       }
    }

    // Map WP product category paths to Next.js collection paths
    if (href.includes('/product-category/') || href.includes('/danh-muc-san-pham/')) {
      href = `/collections/${slug}`;
    }

    if (href === '/collections' && item.label.toLowerCase().includes('mới')) {
      slug = 'san-pham-moi';
    }

    itemsMap[item.id] = {
      id: item.id,
      parentId: item.parentId,
      label: item.label,
      href: href,
      slug: slug,
      subcategories: []
    };
  });

  // Build tree
  const tree: any[] = [];
  Object.values(itemsMap).forEach((item) => {
    if (item.parentId && itemsMap[item.parentId]) {
      itemsMap[item.parentId].subcategories.push({
        title: item.label,
        href: item.href,
        slug: item.slug
      });
    } else {
      tree.push(item);
    }
  });

  // Ensure 'Dịch vụ' and 'Khám phá' are always present
  const hasDichVu = tree.some(item => item.slug === 'dich-vu' || item.href.includes('/dich-vu'));
  const hasKhamPha = tree.some(item => item.slug === 'kham-pha' || item.href.includes('/kham-pha'));

  if (!hasDichVu) {
    tree.push({ label: 'Dịch vụ', href: '/dich-vu', slug: 'dich-vu', subcategories: [] });
  }
  if (!hasKhamPha) {
    tree.push({ label: 'Khám phá', href: '/kham-pha', slug: 'kham-pha', subcategories: [] });
  }

  // Move "Showroom" to the far right
  const showroomIndex = tree.findIndex(item => item.slug === 'showroom' || item.label.toLowerCase().includes('showroom'));
  if (showroomIndex !== -1) {
    const [showroomItem] = tree.splice(showroomIndex, 1);
    tree.push(showroomItem);
  }

  return tree;
}

const GET_FOOTER_MENUS = `
  query GetFooterMenus {
    menus {
      nodes {
        name
        slug
        locations
        menuItems(first: 20) {
          nodes {
            label
            url
          }
        }
      }
    }
  }
`;

export async function getFooterMenus() {
  const data = await fetchGraphQL(GET_FOOTER_MENUS);
  const menus = data?.menus?.nodes || [];
  
  const footer1 = menus.find((m: any) => m.locations?.includes('FOOTER_1'));
  const footer2 = menus.find((m: any) => m.locations?.includes('FOOTER_2'));
  const footer3 = menus.find((m: any) => m.locations?.includes('FOOTER_3'));
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapMenuToColumn = (menu: any) => {
    if (!menu) return null;
    return {
      title: menu.name,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      items: (menu.menuItems?.nodes || []).map((item: any) => {
        let href = item.url === '#' || item.url === 'http://#' ? undefined : item.url;
        if (href && href.includes('cms.barishidi.com.vn')) {
          href = href.replace(/^https?:\/\/cms\.barishidi\.com\.vn/i, '');
          if (!href.startsWith('/')) href = '/' + href;
        }
        return {
          label: item.label,
          href: href,
        };
      })
    };
  };

  return [
    mapMenuToColumn(footer1),
    mapMenuToColumn(footer2),
    mapMenuToColumn(footer3)
  ];
}

export async function getExclusiveServices() {
  const GET_EXCLUSIVE_MENU = `
    query GetExclusiveMenu {
      menus(where: {slug: "dich-vu-dac-quyen"}) {
        nodes {
          menuItems(first: 3) {
            nodes {
              label
              description
              url
              title
            }
          }
        }
      }
    }
  `;
  try {
    const data = await fetchGraphQL(GET_EXCLUSIVE_MENU);
    const menu = data?.menus?.nodes?.[0];
    if (!menu) return null;
    
    return menu.menuItems?.nodes?.map((item: any) => {
      let href = item.url || "#";
      if (href !== '#' && href.includes('cms.barishidi.com.vn')) {
        href = href.replace(/^https?:\/\/cms\.barishidi\.com\.vn/i, '');
        if (!href.startsWith('/')) href = '/' + href;
      }
      return {
        title: item.label || "",
        description: item.description || "",
        href: href,
        linkText: item.title || undefined // Dùng thuộc tính title của WP Menu để lưu custom linkText nếu muốn
      };
    }) || null;
  } catch (error) {
    console.error("Error fetching exclusive services menu:", error);
    return null;
  }
}


export interface LookbookCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  count?: number;
  imageUrl?: string | null;
}

export async function getLookbooks(): Promise<any[]> {
  const query = `
    query GetLookbooks {
      lookbooks(first: 100) {
        nodes {
          title
          slug
          content
          featuredImage {
            node {
              sourceUrl
            }
          }
          lookbookFields {
            thumbnailImage {
              node {
                sourceUrl
              }
            }
            relatedProducts {
              nodes {
                ... on Product {
                  slug
                }
              }
            }
          }
        }
      }
    }
  `;
  
  const data = await fetchGraphQL(query);
  return data?.lookbooks?.nodes || [];
}

export async function getLookbookCategories(): Promise<LookbookCategory[]> {
  const query = `
    query GetLookbookCategories {
      lookbookCategories(first: 50) {
        nodes {
          databaseId
          name
          slug
          description
          count
          lookbookCategoryFields {
            thumbnail {
              node {
                sourceUrl
              }
            }
          }
        }
      }
    }
  `;
  
  try {
    const data = await fetchGraphQL(query);
    if (data?.lookbookCategories?.nodes && data.lookbookCategories.nodes.length > 0) {
      const allLookbooks = await getLookbooks();
      return data.lookbookCategories.nodes.map((node: any, idx: number) => {
        // Ưu tiên 1: Thumbnail do Admin upload trực tiếp trong ACF của Danh mục
        const acfThumbnail = node.lookbookCategoryFields?.thumbnail?.node?.sourceUrl;

        // Ưu tiên 2: Ảnh của bài Lookbook đầu tiên thuộc danh mục này
        const matchingLookbook = allLookbooks.find((lb: any) => 
          lb.lookbookCategories?.nodes?.some((c: any) => c.slug === node.slug)
        );
        const lookbookImage = matchingLookbook?.featuredImage?.node?.sourceUrl || 
                              matchingLookbook?.lookbookFields?.thumbnailImage?.node?.sourceUrl ||
                              allLookbooks[idx % allLookbooks.length]?.lookbookFields?.thumbnailImage?.node?.sourceUrl ||
                              allLookbooks[idx % allLookbooks.length]?.featuredImage?.node?.sourceUrl;

        return {
          id: node.databaseId?.toString() || node.slug,
          name: node.name,
          slug: node.slug,
          description: node.description || null,
          count: node.count || 0,
          imageUrl: acfThumbnail || lookbookImage || "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=600&h=800&auto=format&fit=crop",
        };
      });
    }
  } catch (err) {
    console.error("Error fetching lookbookCategories:", err);
  }

  // Fallback nếu chưa có danh mục nào trên WP
  return [];
}

export async function getLookbooksByCategorySlug(categorySlug: string): Promise<any[]> {
  const all = await getLookbooks();
  if (!categorySlug) return all;
  
  // Lọc lookbooks theo taxonomy hoặc phân loại tương ứng
  const filtered = all.filter((item: any) => {
    if (item.lookbookCategories?.nodes?.some((c: any) => c.slug === categorySlug)) {
      return true;
    }
    return true; // Fallback hiển thị nếu chưa có tag riêng
  });
  return filtered.length > 0 ? filtered : all;
}

export async function getLookbookBySlug(slug: string): Promise<any> {
  const query = `
    query GetLookbookBySlug($slug: ID!) {
      lookbook(id: $slug, idType: SLUG) {
        title
        slug
        content
        featuredImage {
          node {
            sourceUrl
          }
        }
        lookbookFields {
          thumbnailImage {
            node {
              sourceUrl
            }
          }
          relatedProducts {
            nodes {
              ... on Product {
                slug
              }
            }
          }
        }
      }
    }
  `;
  
  const data = await fetchGraphQL(query, { slug });
  return data?.lookbook;
}


// 2.5. Lấy sản phẩm nổi bật (Featured/Starred)
const GET_FEATURED_PRODUCTS_QUERY = `
  query GetFeaturedProducts {
    products(where: { featured: true }, first: 100) {
      nodes {
        databaseId
        name
        slug
        image {
          sourceUrl
        }
        ... on SimpleProduct {
          stockStatus
          price
        }
        ... on VariableProduct {
          stockStatus
          price
        }
        ... on ProductWithAttributes {
          attributes {
            nodes {
              name
              ... on GlobalProductAttribute {
                terms {
                  nodes {
                    name
                    slug
                    description
                  }
                }
              }
              ... on LocalProductAttribute {
                options
              }
            }
          }
        }
      }
    }
  }
`;

export async function getFeaturedProducts(): Promise<Product[]> {
  const data = await fetchGraphQL(GET_FEATURED_PRODUCTS_QUERY, {});
  if (!data?.products?.nodes) return [];

  return data.products.nodes.map((node: any) => {
    const rawPrice = node.price ? formatVndPrice(node.price) : "Liên hệ";
    const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
    
    const { colors } = extractProductAttributes(node);

    return {
      id: node.databaseId?.toString(),
      name: node.name,
      material: material,
      price: rawPrice,
      image: node.image?.sourceUrl || "/images/hero-banner.png", 
      href: `/product/${node.slug}`,
      colors,
      stockStatus: node.stockStatus,
    };
  });
}

// 3. Lấy chi tiết 1 sản phẩm
const GET_PRODUCT_BY_ID = `
  query GetProductById($id: ID!) {
    product(id: $id, idType: SLUG) {
      databaseId
      name
      sku
      slug
      description
      image {
        sourceUrl
      }
      galleryImages {
        nodes {
          sourceUrl
        }
      }
      ... on SimpleProduct {
          stockStatus
          price
      }
      ... on VariableProduct {
          stockStatus
          price
      }
      ... on ProductWithAttributes {
        attributes {
          nodes {
            name
            ... on GlobalProductAttribute {
                terms {
                  nodes {
                    name
                    slug
                    description
                  }
                }
              }
              ... on LocalProductAttribute {
                options
              }
          }
        }
      }
      productExtraInfo {
        productMaterial
        productCare
        productReturn
        productDetail
      }
    }
  }
`;

export interface ProductColor {
  name: string;
  code: string;
}

export interface ProductDetail extends Product {
  description: string;
  gallery: string[];
  sizes: string[];
  colors: ProductColor[];
  productMaterial?: string;
  productCare?: string;
  productReturn?: string;
  productDetailInfo?: string;
  sku?: string;
}

// Hàm hỗ trợ trích xuất thuộc tính (Màu sắc và Kích thước)
function extractProductAttributes(node: any) {
  let sizes: string[] = [];
  let colors: ProductColor[] = [];

  if (node.attributes?.nodes) {
    node.attributes.nodes.forEach((attr: any) => {
      const name = (attr.name || '').toLowerCase();
      const label = (attr.label || '').toLowerCase();
      if (!name && !label) return;

      const isSizeAttr = [
        'size', 'kích thước', 'kich thuoc', 'kích cỡ', 'kich co', 
        'pa_size', 'pa_kich-thuoc', 'pa_kich-co', 'pa_size-giay', 'pa_co-ao', 'cỡ'
      ].some(k => name.includes(k) || label.includes(k));

      if (isSizeAttr) {
        if (attr.terms?.nodes && attr.terms.nodes.length > 0) {
          sizes = attr.terms.nodes.map((t: any) => t.name);
        } else if (attr.options && attr.options.length > 0) {
          sizes = attr.options;
        }
      }

      const isColorAttr = [
        'màu sắc', 'mau sac', 'màu', 'color', 'pa_color', 'pa_mau-sac', 'pa_mau-sach', 'pa_màu-sắc'
      ].some(k => name.includes(k) || label.includes(k));

      if (isColorAttr) {
        if (attr.terms?.nodes && attr.terms.nodes.length > 0) {
          colors = attr.terms.nodes.map((t: any) => {
            let code = "#000000"; // Default
            // Parse Hex code from description (e.g. "#FF0000") or slug (e.g. "red-ff0000")
            if (t.description && /^#([0-9A-Fa-f]{3}){1,2}$/.test(t.description.trim())) {
              code = t.description.trim();
            } else if (t.slug) {
              const hexMatch = t.slug.match(/-([0-9a-f]{6})$/i);
              if (hexMatch) {
                code = `#${hexMatch[1]}`;
              }
            }
            return { name: t.name, code };
          });
        } else if (attr.options && attr.options.length > 0) {
          colors = attr.options.map((opt: string) => ({ name: opt, code: "#000000" }));
        }
      }
    });
  }
  return { sizes, colors };
}

export async function getProductById(id: string): Promise<ProductDetail | null> {
  const data = await fetchGraphQL(GET_PRODUCT_BY_ID, { id });
  
  const node = data?.product;
  if (!node) return null;

  const rawPrice = node.price ? formatVndPrice(node.price) : "Liên hệ";
  
  const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
  
  const gallery = node.galleryImages?.nodes?.map((img: any) => img.sourceUrl) || [];
  const mainImage = node.image?.sourceUrl || "/images/hero-banner.png";

  const { sizes, colors } = extractProductAttributes(node);

  return {
    id: node.databaseId?.toString(),
    name: node.name,
    sku: node.sku,
    material: material,
    price: rawPrice,
    image: mainImage,
    href: `/product/${node.slug}`,
    description: node.description || "Chưa có mô tả cho sản phẩm này.",
    gallery: [mainImage, ...gallery], 
    sizes,
    colors,
    stockStatus: node.stockStatus,
    productMaterial: node.productExtraInfo?.productMaterial,
    productCare: node.productExtraInfo?.productCare,
    productReturn: node.productExtraInfo?.productReturn,
    productDetailInfo: node.productExtraInfo?.productDetail,
  };
}

// 4. Lấy tất cả Category Slugs (cho generateStaticParams)
const GET_CATEGORY_SLUGS = `
  query GetCategorySlugs {
    productCategories(first: 100) {
      nodes {
        slug
      }
    }
  }
`;

export async function getCategorySlugs(): Promise<string[]> {
  const data = await fetchGraphQL(GET_CATEGORY_SLUGS);
  if (!data?.productCategories?.nodes) return [];
  return data.productCategories.nodes.map((node: any) => node.slug).filter(Boolean);
}

// 5. Lấy sản phẩm theo Category Slug
const GET_PRODUCTS_BY_CATEGORY = `
  query GetProductsByCategory($categoryName: String!, $after: String) {
    products(where: { categoryIn: [$categoryName] }, first: 100, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        databaseId
        name
        slug
        image {
          sourceUrl
        }
        ... on SimpleProduct {
          stockStatus
          price
          featured
        }
        ... on VariableProduct {
          stockStatus
          price
          featured
        }
        ... on ProductWithAttributes {
          attributes {
            nodes {
              name
              ... on GlobalProductAttribute {
                terms {
                  nodes {
                    name
                    slug
                    description
                  }
                }
              }
              ... on LocalProductAttribute {
                options
              }
            }
          }
        }
      }
    }
  }
`;

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  let allNodes: any[] = [];
  let hasNextPage = true;
  let after: string | null = null;

  while (hasNextPage) {
    const data = await fetchGraphQL(GET_PRODUCTS_BY_CATEGORY, { categoryName: categorySlug, after });
    if (!data?.products?.nodes) break;
    
    allNodes = allNodes.concat(data.products.nodes);
    
    if (data.products.pageInfo?.hasNextPage) {
      after = data.products.pageInfo.endCursor;
    } else {
      hasNextPage = false;
    }
  }

  if (allNodes.length === 0) {
    return [];
  }

  return allNodes.map((node: any) => {
    const rawPrice = node.price ? formatVndPrice(node.price) : "Liên hệ";
    
    const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
    
    const { colors } = extractProductAttributes(node);

    return {
      id: node.databaseId?.toString(),
      name: node.name,
      material: material,
      price: rawPrice,
      image: node.image?.sourceUrl || "/images/hero-banner.png", 
      href: `/product/${node.slug}`,
      colors,
      stockStatus: node.stockStatus,
      isFeatured: Boolean(node.featured),
    };
  });
}

// 6. Lấy toàn bộ chi tiết Category (cho Mega Menu)
const GET_ALL_CATEGORIES = `
  # Cache buster 1
  query GetAllCategories {
    productCategories(first: 50, where: { hideEmpty: false }) {
      nodes {
        databaseId
        name
        slug
        description
        image {
          sourceUrl
        }

        parent {
          node {
            slug
          }
        }
      }
    }
  }
`;

export interface CategoryData {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  parentSlug: string | null;
  imageUrl: string | null;
  mobileImageUrl?: string | null;
  pinnedSlugs?: string[];
}

/**
 * Phân tích mô tả danh mục để trích xuất 2 slug ghim được admin cấu hình từ WordPress Admin.
 * Hỗ trợ các cú pháp:
 * 1. [pinned: slug-1, slug-2] hoặc [ghim: slug-1, slug-2]
 * 2. pinned: slug-1, slug-2 hoặc ghim: slug-1, slug-2
 * 3. Điền trực tiếp các slug cách nhau bởi dấu phẩy: slug-1, slug-2
 */
export function parseCategoryDescriptionAndSlugs(rawDesc: string | null): {
  cleanDescription: string | null;
  pinnedSlugs: string[];
} {
  if (!rawDesc) {
    return { cleanDescription: null, pinnedSlugs: [] };
  }

  // Loại bỏ các thẻ HTML nếu có từ trình soạn thảo WordPress
  const textWithoutTags = rawDesc.replace(/<[^>]*>/g, ' ').trim();

  // 1. Kiểm tra cú pháp [pinned: ...] hoặc pinned: ...
  const pinnedRegex = /(?:\[|\b)(?:pinned|ghim):\s*([^\]\n\r]+)(?:\])?/i;
  const match = textWithoutTags.match(pinnedRegex);

  let pinnedSlugs: string[] = [];
  let cleanDescription: string | null = rawDesc;

  if (match) {
    const rawSlugsStr = match[1];
    pinnedSlugs = rawSlugsStr
      .split(/[,\s]+/)
      .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
      .filter(Boolean);
    
    // Xóa hoàn toàn phần [pinned: ...] và thẻ HTML bọc ngoài khỏi description
    cleanDescription = rawDesc
      .replace(/(?:<p>\s*)?(?:\[|\b)(?:pinned|ghim):\s*[^\]\n\r]+(?:\])?(?:\s*<\/p>)?/gi, '')
      .replace(/<p>\s*<\/p>/gi, '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (cleanDescription === '') {
      cleanDescription = null;
    }
  } else {
    // 2. Kiểm tra nếu ô mô tả chỉ chứa danh sách các slug thuần
    const plain = textWithoutTags;
    const potentialSlugs = plain.split(/[,\s]+/).map(s => s.trim()).filter(Boolean);
    const isOnlySlugs = potentialSlugs.length > 0 && potentialSlugs.length <= 4 && potentialSlugs.every(s => /^[a-z0-9-]+$/i.test(s));
    if (isOnlySlugs) {
      pinnedSlugs = potentialSlugs;
      cleanDescription = null;
    } else {
      cleanDescription = plain;
    }
  }

  return {
    cleanDescription,
    pinnedSlugs,
  };
}

let cachedCategoriesPromise: Promise<CategoryData[]> | null = null;

export async function getAllCategories(): Promise<CategoryData[]> {
  if (cachedCategoriesPromise) {
    return cachedCategoriesPromise;
  }

  cachedCategoriesPromise = (async () => {
    const data = await fetchGraphQL(GET_ALL_CATEGORIES);
    if (!data?.productCategories?.nodes) return [];
    
    // Lọc bỏ danh mục mặc định "Uncategorized"
    const validCategories = data.productCategories.nodes.filter(
      (node: any) => node.slug !== 'uncategorized'
    );
    
    return validCategories.map((node: any) => {
      const { cleanDescription, pinnedSlugs } = parseCategoryDescriptionAndSlugs(node.description);

      return {
        id: node.databaseId?.toString(),
        name: node.name,
        slug: node.slug,
        description: cleanDescription,
        parentSlug: node.parent?.node?.slug || null,
        imageUrl: node.image?.sourceUrl || null,
        mobileImageUrl: node.categoryFields?.mobileImage?.node?.sourceUrl || null,
        pinnedSlugs,
      };
    });
  })();

  cachedCategoriesPromise.catch(() => {
    cachedCategoriesPromise = null;
  });

  return cachedCategoriesPromise;
}

// 6.5 Lấy Top 5 Categories (dành cho Search Suggestions)
const GET_TOP_CATEGORIES = `
  query GetTopCategories {
    productCategories(first: 5, where: { hideEmpty: true, orderby: COUNT, order: DESC }) {
      nodes {
        name
        slug
      }
    }
  }
`;

export async function getTopCategories(): Promise<{ label: string, href: string }[]> {
  const data = await fetchGraphQL(GET_TOP_CATEGORIES, {});
  if (!data?.productCategories?.nodes) return [];
  
  // Lọc bỏ danh mục mặc định "Uncategorized"
  const validCategories = data.productCategories.nodes.filter(
    (node: any) => node.slug !== 'uncategorized'
  );
  
  return validCategories.map((node: any) => ({
    label: node.name,
    href: `/collections/${node.slug}`,
  }));
}

// 7. Tìm kiếm sản phẩm theo từ khóa
const SEARCH_PRODUCTS_QUERY = `
  query SearchProducts($search: String!) {
    products(where: { search: $search }, first: 5) {
      nodes {
        databaseId
        name
        slug
        image {
          sourceUrl
        }
        ... on SimpleProduct {
          stockStatus
          price
        }
        ... on VariableProduct {
          stockStatus
          price
        }
        ... on ProductWithAttributes {
          attributes {
            nodes {
              name
              ... on GlobalProductAttribute {
                terms {
                  nodes {
                    name
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export async function searchProducts(search: string): Promise<Product[]> {
  if (!search) return [];
  
  const data = await fetchGraphQL(SEARCH_PRODUCTS_QUERY, { search }, { cache: 'no-store' });
  
  if (!data?.products?.nodes) {
    return [];
  }

  return data.products.nodes.map((node: any) => {
    const rawPrice = node.price ? formatVndPrice(node.price) : "Liên hệ";
    const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
    
    return {
      id: node.databaseId?.toString(),
      name: node.name,
      material: material,
      price: rawPrice,
      image: node.image?.sourceUrl || "/images/hero-banner.png", 
      href: `/product/${node.slug}`,
    };
  });
}

// 7. Lấy bài viết (Posts) cho trang Khám phá
const GET_ALL_POSTS = `
  query GetAllPosts {
    posts(first: 50, where: { orderby: { field: DATE, order: DESC } }) {
      nodes {
        databaseId
        title
        excerpt
        date
        slug
        categories {
          nodes {
            name
            slug
          }
        }
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  }
`;

export interface PostData {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  href: string;
}

export function cleanExcerpt(rawExcerpt?: string | null): string {
  if (!rawExcerpt) return 'Đang cập nhật...';
  return rawExcerpt
    .replace(/<[^>]*>?/gm, '')
    .replace(/\[&hellip;\]/gi, '...')
    .replace(/\[\.\.\.\]/gi, '...')
    .replace(/&hellip;/gi, '...')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&quot;/g, '"')
    .replace(/&#038;/g, '&')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function getAllPosts(): Promise<PostData[]> {
  const data = await fetchGraphQL(GET_ALL_POSTS);
  
  if (!data?.posts?.nodes) {
    return [];
  }

  // Lọc bỏ các bài viết thuộc chuyên mục "Dịch vụ"
  const filteredPosts = data.posts.nodes.filter((node: any) => {
    const categories = node.categories?.nodes || [];
    return !categories.some((cat: any) => cat.slug === 'dich-vu' || cat.name === 'Dịch vụ');
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return filteredPosts.map((node: any) => {
    // Format date from "2026-07-26T12:00:00" to a readable format
    const dateObj = new Date(node.date);
    const formattedDate = dateObj.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    return {
      id: node.databaseId?.toString() || Math.random().toString(),
      title: node.title,
      excerpt: cleanExcerpt(node.excerpt),
      date: formattedDate,
      category: node.categories?.nodes?.[0]?.name || 'Tin Tức',
      image: node.featuredImage?.node?.sourceUrl || "https://images.unsplash.com/photo-1497339100210-9e87df79c218?q=80&w=1600&auto=format&fit=crop",
      href: `/kham-pha/${node.slug}`
    };
  });
}

// Lấy danh sách bài viết theo slug chuyên mục
const GET_POSTS_BY_CATEGORY_SLUG = `
  query GetPostsByCategorySlug($categoryName: String!) {
    posts(where: { categoryName: $categoryName }, first: 20) {
      nodes {
        databaseId
        title
        excerpt
        date
        slug
        categories {
          nodes {
            name
          }
        }
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  }
`;

export async function getPostsByCategorySlug(categorySlug: string): Promise<PostData[]> {
  const data = await fetchGraphQL(GET_POSTS_BY_CATEGORY_SLUG, { categoryName: categorySlug });
  
  if (!data?.posts?.nodes) {
    return [];
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return data.posts.nodes.map((node: any) => {
    return {
      id: node.databaseId?.toString() || Math.random().toString(),
      title: node.title,
      excerpt: cleanExcerpt(node.excerpt),
      date: node.date,
      category: node.categories?.nodes?.[0]?.name || 'Dịch vụ',
      image: node.featuredImage?.node?.sourceUrl || "https://images.unsplash.com/photo-1497339100210-9e87df79c218?q=80&w=1600&auto=format&fit=crop",
      href: `/kham-pha/${node.slug}`
    };
  });
}


// 8. Lấy chi tiết bài viết (Post Detail)
const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      databaseId
      title
      content
      date
      slug
      categories {
        nodes {
          name
        }
      }
      featuredImage {
        node {
          sourceUrl
        }
      }
    }
  }
`;

export interface PostDetail extends PostData {
  content: string;
}

export interface StoreLocation {
  name: string;
  address: string;
  phoneNumber: string;
  imageUrl?: string;
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const data = await fetchGraphQL(GET_POST_BY_SLUG, { slug });
  const node = data?.post;
  
  if (!node) return null;

  const dateObj = new Date(node.date);
  const formattedDate = dateObj.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return {
    id: node.databaseId?.toString() || Math.random().toString(),
    title: node.title,
    excerpt: "", // Not needed for detail view typically, but included for interface
    content: node.content,
    date: formattedDate,
    category: node.categories?.nodes?.[0]?.name || 'Tin Tức',
    image: node.featuredImage?.node?.sourceUrl || "https://images.unsplash.com/photo-1497339100210-9e87df79c218?q=80&w=1600&auto=format&fit=crop",
    href: `/kham-pha/${node.slug}`
  };
}

// 7. Lấy danh sách Showroom
const GET_SHOWROOMS_QUERY = `
  query GetShowrooms {
    showrooms(first: 100, where: {orderby: {field: MENU_ORDER, order: ASC}}) {
      nodes {
        title
        featuredImage {
          node {
            sourceUrl
          }
        }
        showroomInfo {
          listStore
          phoneNumber
        }
      }
    }
  }
`;

export async function getShowrooms(): Promise<StoreLocation[]> {
  const data = await fetchGraphQL(GET_SHOWROOMS_QUERY);
  if (!data?.showrooms?.nodes) return [];
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return data.showrooms.nodes.map((node: any) => ({
    name: node.title,
    address: node.showroomInfo?.listStore || "",
    phoneNumber: node.showroomInfo?.phoneNumber || "",
    imageUrl: node.featuredImage?.node?.sourceUrl || "",
  }));
}

export async function getContactInfo() {
  const query = `
    query {
      page(id: "lien-he-truc-tiep", idType: URI) {
        title
        content
      }
    }
  `;
  const data = await fetchGraphQL(query);
  const page = data?.page;

  const content = page?.content || "";
  
  // Extract all links from content
  const links: any[] = [];
  const regex = /<a\s+([^>]*)>(.*?)<\/a>/gi;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const attrs = match[1];
    let text = match[2].replace(/<[^>]*>?/gm, '').trim();
    
    const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
    let href = hrefMatch ? hrefMatch[1] : '';

    const isEmail = href.includes('mailto:') || href.includes('mail.google.com') || attrs.includes('mailto:');
    const isPhone = href.includes('tel:');
    const isZalo = href.includes('zalo.me');

    // Không ép khôi phục mailto nữa để cho phép link Google Mail hoạt động nếu user cố tình chèn hoặc WP tự tạo
    // (Giữ nguyên href ban đầu)

    if (!text) {
      if (isPhone) text = href.replace('tel:', '');
      if (isEmail) text = href.replace('mailto:', '');
    }

    links.push({ url: href, label: text, isEmail, isPhone, isZalo });
  }

  const phoneLink = links.find(l => l.isPhone && l.url);
  const emailLink = links.find(l => l.isEmail && l.url);
  const zaloLink = links.find(l => l.isZalo && l.url);

  // Get description by removing a tags completely then stripping HTML
  const descriptionHtml = content.replace(/<a\b[^>]*>(.*?)<\/a>/gi, '');
  let description = descriptionHtml.replace(/<[^>]*>?/gm, '').replace(/&nbsp;/g, ' ').trim();
  
  // Dọn dẹp các rác text bị thừa do WP sinh ra (như "tel:", "mailto:") ở cuối đoạn mô tả
  description = description.replace(/(tel:|mailto:)\s*/gi, '').trim();

  return {
    title: page?.title || "Liên hệ trực tiếp",
    description: description || "Đội ngũ chuyên viên của chúng tôi luôn sẵn sàng hỗ trợ bạn một cách nhanh chóng và tận tâm nhất. Vui lòng chọn phương thức liên lạc phù hợp với bạn.",
    phone: phoneLink || { label: "0988 988 988", url: "tel:+84988988988" },
    email: emailLink || { label: "contact@barishidi.com", url: "mailto:contact@barishidi.com" },
    zalo: zaloLink || { label: "Chat ngay", url: "https://zalo.me" },
  };
}

export interface OrderCustomerInfo {
  first_name: string;
  last_name?: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  district: string;
}

export interface OrderItemPayload {
  id?: string | number;
  name: string;
  quantity: number;
  price: number;
  size?: string;
  color?: string;
}

export interface CreateOrderPayload {
  customer: OrderCustomerInfo;
  items: OrderItemPayload[];
  payment_method: 'cod' | 'bacs';
  notes?: string;
}

export async function createWooCommerceOrder(payload: CreateOrderPayload) {
  const WP_URL = process.env.WORDPRESS_API_URL || process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://cms.barishidi.com.vn/graphql";
  const baseUrl = WP_URL.replace(/\/graphql\/?$/, '');
  const endpoint = `${baseUrl}/wp-json/barishidi/v1/create-order`;

  const cleanedPayload = {
    ...payload,
    customer: {
      ...payload.customer,
      email: payload.customer.email || `${payload.customer.phone.replace(/[^0-9]/g, "") || "khachhang"}@barishidi.com.vn`,
    },
  };

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cleanedPayload),
  });

  const data = await res.json();
  if (!res.ok || (data.code && data.message)) {
    throw new Error(data.message || "Không thể tạo đơn hàng, vui lòng thử lại sau.");
  }

  return data;
}

export async function getPromoPopupInfo() {
  const queryWithACF = `
    query GetPromoPopupWithACF {
      page(id: "promo-popup", idType: URI) {
        title
        content
        featuredImage {
          node {
            sourceUrl
          }
        }
        promoPopupFields {
          buttonlink
        }
      }
    }
  `;

  const fallbackQuery = `
    query GetPromoPopupFallback {
      page(id: "promo-popup", idType: URI) {
        title
        content
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  `;

  try {
    let data = await fetchGraphQL(queryWithACF);
    if (!data?.page) {
      data = await fetchGraphQL(fallbackQuery);
    }
    if (!data?.page) return null;

    let link = (data.page.promoPopupFields?.buttonlink || "").trim();

    // Chuẩn hóa link: nếu là URL cùng domain website (vd: https://barishidi.com.vn/collections/...),
    // chuyển về đường dẫn tương đối để Next.js điều hướng mượt mà không phải tải lại toàn bộ trang
    if (link) {
      link = link.replace(/^https?:\/\/(www\.)?barishidi\.com\.vn/i, '');
      if (!link.startsWith('/') && !link.startsWith('http')) {
        link = '/' + link;
      }
    }

    // Nếu không có trong ACF, thử tìm link trong thẻ <a> của content
    if (!link && data.page.content) {
      const match = data.page.content.match(/href=["']([^"']+)["']/i);
      if (match && match[1]) {
        link = match[1];
      }
    }

    return {
      title: data.page.title,
      content: data.page.content,
      image: data.page.featuredImage?.node?.sourceUrl || null,
      link: link || "/collections/sale",
      buttonText: "Khám Phá Ngay",
    };
  } catch (error) {
    console.error('Error fetching promo popup info:', error);
    return null;
  }
}

export async function getSaleBannerInfo() {
  const queryWithButtons = `
    query GetSaleBannerWithButtons {
      page(id: "sale-banner-home", idType: URI) {
        title
        content
        featuredImage {
          node {
            sourceUrl
          }
        }
        saleBannerFields {
          mobileImage {
            node {
              sourceUrl
            }
          }
          buttonText
          buttonLink
        }
      }
    }
  `;

  const fallbackQuery = `
    query GetSaleBannerFallback {
      page(id: "sale-banner-home", idType: URI) {
        title
        content
        featuredImage {
          node {
            sourceUrl
          }
        }
        saleBannerFields {
          mobileImage {
            node {
              sourceUrl
            }
          }
        }
      }
    }
  `;

  const minimalQuery = `
    query GetSaleBannerMinimal {
      page(id: "sale-banner-home", idType: URI) {
        title
        content
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  `;

  try {
    let data = await fetchGraphQL(queryWithButtons);
    if (!data?.page) {
      data = await fetchGraphQL(fallbackQuery);
    }
    if (!data?.page) {
      data = await fetchGraphQL(minimalQuery);
    }
    if (!data?.page) return null;

    const fields = data.page.saleBannerFields;
    let link = (fields?.buttonLink || fields?.button_link || "").trim();

    // Chuẩn hóa link: nếu là URL cùng domain, chuyển thành đường dẫn tương đối
    if (link) {
      link = link.replace(/^https?:\/\/(www\.)?barishidi\.com\.vn/i, '');
      if (!link.startsWith('/') && !link.startsWith('http') && !link.startsWith('#')) {
        link = '/' + link;
      }
    }

    // Nếu không có link trong ACF, thử tìm link trong thẻ <a> của content
    if (!link && data.page.content) {
      const match = data.page.content.match(/href=["']([^"']+)["']/i);
      if (match && match[1]) {
        link = match[1];
      }
    }

    const buttonText = (fields?.buttonText || fields?.button_text || "").trim();

    return {
      title: data.page.title,
      content: data.page.content,
      image: data.page.featuredImage?.node?.sourceUrl || null,
      mobileImage: fields?.mobileImage?.node?.sourceUrl || null,
      buttonText: buttonText || "Khám phá ngay",
      buttonLink: link || "/collections/sale"
    };
  } catch (error) {
    console.error("Failed to fetch sale banner info", error);
    return null;
  }
}

export async function getHomeVideo(): Promise<string | null> {
  const query = `
    query GetHomeVideo {
      mediaItems(where: {search: "home-video"}) {
        nodes {
          mediaItemUrl
          mimeType
          slug
        }
      }
    }
  `;
  try {
    const data = await fetchGraphQL(query);
    const nodes = data?.mediaItems?.nodes || [];
    // Chỉ nhận media có đúng slug "home-video" và MIME type là video/*
    const video = nodes.find(
      (node: { slug?: string; mimeType?: string; mediaItemUrl?: string }) =>
        node.slug === "home-video" &&
        Boolean(node.mimeType && node.mimeType.startsWith("video/")) &&
        Boolean(node.mediaItemUrl)
    );
    return video?.mediaItemUrl || null;
  } catch (error) {
    console.error("Error fetching home video:", error);
    return null;
  }
}

export async function getAllPageSlugs(): Promise<string[]> {
  const query = `
    query GetAllPageSlugs {
      pages(first: 100) {
        nodes {
          slug
        }
      }
    }
  `;
  try {
    const data = await fetchGraphQL(query);
    return data?.pages?.nodes?.map((node: any) => node.slug) || [];
  } catch (error) {
    console.error("Failed to fetch all page slugs", error);
    return [];
  }
}

export async function getPageBySlug(slug: string) {
  const query = `
    query GetPageBySlug($id: ID!) {
      page(id: $id, idType: URI) {
        title
        content
      }
    }
  `;
  try {
    const data = await fetchGraphQL(query, { id: slug });
    return data?.page || null;
  } catch (error) {
    console.error("Failed to fetch page by slug", error);
    return null;
  }
}

