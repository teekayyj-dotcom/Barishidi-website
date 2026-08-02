/**
 * Cấu hình 2 sản phẩm nổi bật (ghim ở hàng đầu tiên) cho từng danh mục sản phẩm.
 * Admin có thể chỉnh sửa mảng slug của 2 sản phẩm mong muốn cho từng danh mục.
 * Nếu để trống mảng [], hệ thống sẽ tự động lấy 2 sản phẩm mới nhất của danh mục đó để hiển thị.
 */
export const PINNED_CATEGORY_PRODUCTS: Record<string, string[]> = {
  // 1. Quần Áo (do-may-san)
  'do-may-san': [],
  
  // 2. Giày (giay)
  'giay': [],
  
  // 3. Đồ da (do-da)
  'do-da': [],
  
  // 4. Phụ kiện (phu-kien)
  'phu-kien': [],
  
  // 5. Sản phẩm mới (san-pham-moi hoặc all collections)
  'san-pham-moi': [],
  'all': [],
};

/**
 * Lấy danh sách slug sản phẩm ghim cho một danh mục
 */
export function getPinnedSlugs(categorySlug?: string): string[] {
  if (!categorySlug) return PINNED_CATEGORY_PRODUCTS['all'] || [];
  return PINNED_CATEGORY_PRODUCTS[categorySlug] || [];
}
