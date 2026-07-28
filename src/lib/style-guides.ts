export interface StyleGuide {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  thumbnailUrl: string;
  productSlugs: string[];
}

export const STYLE_GUIDES: StyleGuide[] = [
  {
    id: "summer-breeze-2026",
    title: "Summer Breeze Collection",
    description: "Bộ sưu tập mùa hè với phong cách năng động, kết hợp giữa áo phông họa tiết và quần short thời trang. Hoàn hảo cho những chuyến đi chơi hay dạo phố cuối tuần.",
    imageUrl: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1200&h=1600&auto=format&fit=crop",
    thumbnailUrl: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=600&h=800&auto=format&fit=crop",
    productSlugs: ["ao-phong-slogan-mixigaming", "a-bathing-ape"],
  },
  {
    id: "urban-elegance",
    title: "Urban Elegance",
    description: "Phong cách thành thị lịch lãm với sự kết hợp tinh tế giữa áo sơ mi lụa và quần âu cao cấp. Lựa chọn tuyệt vời cho các buổi gặp gỡ đối tác hay sự kiện quan trọng.",
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&h=1600&auto=format&fit=crop",
    thumbnailUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&h=800&auto=format&fit=crop",
    productSlugs: ["ao-phong-slogan-mixigaming", "a-bathing-ape"], // Reusing slugs for demo
  },
  {
    id: "weekend-getaway",
    title: "Weekend Getaway",
    description: "Thoải mái tận hưởng những ngày nghỉ cuối tuần với trang phục nhẹ nhàng, phóng khoáng nhưng vẫn giữ được nét thanh lịch đặc trưng của Barishidi.",
    imageUrl: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1200&h=1600&auto=format&fit=crop",
    thumbnailUrl: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=600&h=800&auto=format&fit=crop",
    productSlugs: ["ao-phong-slogan-mixigaming", "a-bathing-ape"], // Reusing slugs for demo
  },
  {
    id: "classic-monochrome",
    title: "Classic Monochrome",
    description: "Đơn giản mà quyền lực. Sự kết hợp giữa các tông màu đơn sắc không bao giờ lỗi mốt, mang lại vẻ ngoài nam tính và đầy tự tin.",
    imageUrl: "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=1200&h=1600&auto=format&fit=crop",
    thumbnailUrl: "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=600&h=800&auto=format&fit=crop",
    productSlugs: ["ao-phong-slogan-mixigaming"], // Reusing slugs for demo
  },
  {
    id: "business-casual",
    title: "Business Casual",
    description: "Chuyên nghiệp nơi công sở nhưng không quá cứng nhắc. Một chút biến tấu nhẹ nhàng giúp bạn luôn nổi bật và thoải mái trong suốt ngày dài làm việc.",
    imageUrl: "https://images.unsplash.com/photo-1550614000-4b95d461cd18?q=80&w=1200&h=1600&auto=format&fit=crop",
    thumbnailUrl: "https://images.unsplash.com/photo-1550614000-4b95d461cd18?q=80&w=600&h=800&auto=format&fit=crop",
    productSlugs: ["a-bathing-ape"], // Reusing slugs for demo
  },
  {
    id: "resort-collection",
    title: "Resort Collection",
    description: "Mang hơi thở của những kỳ nghỉ dưỡng xa hoa. Chất liệu mỏng nhẹ, thoáng mát kết hợp cùng những tông màu tươi sáng rực rỡ.",
    imageUrl: "https://images.unsplash.com/photo-1512413914594-55416035048d?q=80&w=1200&h=1600&auto=format&fit=crop",
    thumbnailUrl: "https://images.unsplash.com/photo-1512413914594-55416035048d?q=80&w=600&h=800&auto=format&fit=crop",
    productSlugs: ["ao-phong-slogan-mixigaming", "a-bathing-ape"], // Reusing slugs for demo
  }
];

export function getStyleGuideById(id: string): StyleGuide | undefined {
  return STYLE_GUIDES.find(guide => guide.id === id);
}

export function getAllStyleGuides(): StyleGuide[] {
  return STYLE_GUIDES;
}
