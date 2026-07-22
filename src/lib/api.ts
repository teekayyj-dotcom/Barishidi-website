import { Product } from "@/components/product/ProductCard";

export async function fetchGraphQL(query: string, variables = {}) {
  const WP_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "http://barishidilocal.local/graphql";
  
  try {
    const res = await fetch(WP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
      cache: 'no-store',
    });

    const json = await res.json();
    if (json.errors) {
      console.error("GraphQL Errors:", json.errors);
      return null;
    }
    return json.data;
  } catch (error) {
    console.error("Failed to fetch from WordPress API:", error);
    return null; 
  }
}

// 1. Lấy danh sách sản phẩm
const GET_PRODUCTS_QUERY = `
  query GetProducts {
    products(first: 20) {
      nodes {
        databaseId
        name
        slug
        image {
          sourceUrl
        }
        ... on SimpleProduct {
          price
        }
        ... on VariableProduct {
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

function extractAttributeTerms(node: any, slugs: string[]): string {
  if (!node.attributes?.nodes) return "";
  const attr = node.attributes.nodes.find((a: any) => slugs.includes(a.name));
  if (attr?.terms?.nodes?.length > 0) {
    return attr.terms.nodes.map((t: any) => t.name).join(", ");
  }
  return "";
}

export async function getProducts(): Promise<Product[]> {
  const data = await fetchGraphQL(GET_PRODUCTS_QUERY);
  
  if (!data?.products?.nodes) {
    return []; // Return empty if no products
  }

  return data.products.nodes.map((node: any) => {
    const rawPrice = node.price ? node.price.replace(/&nbsp;/g, ' ') : "Liên hệ";
    
    const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
    
    return {
      id: node.databaseId?.toString(),
      name: node.name,
      material: material, 
      price: rawPrice,
      image: node.image?.sourceUrl || "/images/hero-banner.png", 
      href: `/product/${node.databaseId || node.slug}`,
    };
  });
}

// 2. Lấy tất cả ID sản phẩm (cho generateStaticParams)
const GET_ALL_PRODUCT_IDS = `
  query GetAllProductIds {
    products(first: 100) {
      nodes {
        databaseId
      }
    }
  }
`;

export async function getAllProductIds(): Promise<string[]> {
  const data = await fetchGraphQL(GET_ALL_PRODUCT_IDS);
  if (!data?.products?.nodes) return [];
  return data.products.nodes.map((node: any) => node.databaseId?.toString()).filter(Boolean);
}

// 3. Lấy chi tiết 1 sản phẩm
const GET_PRODUCT_BY_ID = `
  query GetProductById($id: ID!) {
    product(id: $id, idType: DATABASE_ID) {
      databaseId
      name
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
        price
      }
      ... on VariableProduct {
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
`;

export interface ProductDetail extends Product {
  description: string;
  gallery: string[];
}

export async function getProductById(id: string): Promise<ProductDetail | null> {
  const data = await fetchGraphQL(GET_PRODUCT_BY_ID, { id });
  
  const node = data?.product;
  if (!node) return null;

  const rawPrice = node.price ? node.price.replace(/&nbsp;/g, ' ') : "Liên hệ";
  
  const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
  
  const gallery = node.galleryImages?.nodes?.map((img: any) => img.sourceUrl) || [];
  const mainImage = node.image?.sourceUrl || "/images/hero-banner.png";

  return {
    id: node.databaseId?.toString(),
    name: node.name,
    material: material,
    price: rawPrice,
    image: mainImage,
    href: `/product/${node.databaseId || node.slug}`,
    description: node.description || "Chưa có mô tả cho sản phẩm này.",
    gallery: [mainImage, ...gallery], 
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
  query GetProductsByCategory($categoryName: String!) {
    products(where: { category: $categoryName }, first: 20) {
      nodes {
        databaseId
        name
        slug
        image {
          sourceUrl
        }
        ... on SimpleProduct {
          price
        }
        ... on VariableProduct {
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

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const data = await fetchGraphQL(GET_PRODUCTS_BY_CATEGORY, { categoryName: categorySlug });
  
  if (!data?.products?.nodes) {
    return [];
  }

  return data.products.nodes.map((node: any) => {
    const rawPrice = node.price ? node.price.replace(/&nbsp;/g, ' ') : "Liên hệ";
    
    const material = extractAttributeTerms(node, ['pa_chat-lieu', 'chat-lieu', 'pa_material', 'material']) || "Premium Material";
    
    return {
      id: node.databaseId?.toString(),
      name: node.name,
      material: material,
      price: rawPrice,
      image: node.image?.sourceUrl || "/images/hero-banner.png", 
      href: `/product/${node.databaseId || node.slug}`,
    };
  });
}

// 6. Lấy toàn bộ chi tiết Category (cho Mega Menu)
const GET_ALL_CATEGORIES = `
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
}

export async function getAllCategories(): Promise<CategoryData[]> {
  const data = await fetchGraphQL(GET_ALL_CATEGORIES);
  if (!data?.productCategories?.nodes) return [];
  
  // Lọc bỏ danh mục mặc định "Uncategorized"
  const validCategories = data.productCategories.nodes.filter(
    (node: any) => node.slug !== 'uncategorized'
  );
  
  return validCategories.map((node: any) => ({
    id: node.databaseId?.toString(),
    name: node.name,
    slug: node.slug,
    description: node.description || null,
    parentSlug: node.parent?.node?.slug || null,
    imageUrl: node.image?.sourceUrl || null,
  }));
}
