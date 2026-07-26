"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PlusIcon, MinusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function AccordionItem({ title, children, defaultOpen = false }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#e5e5e5] py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left text-[13px] font-medium uppercase tracking-widest"
      >
        {title}
        <span className="ml-4 flex-shrink-0 text-gray-500">
          {isOpen ? <MinusIcon className="w-4 h-4" /> : <PlusIcon className="w-4 h-4" />}
        </span>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isOpen ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0"
        )}
      >
        <div className="text-[14px] text-gray-600 leading-relaxed pb-2">
          {children}
        </div>
      </div>
    </div>
  );
}

import { ProductDetail } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { HeartIcon } from "@/components/common/icons";

interface ProductInfoProps {
  product: ProductDetail;
  title: string;
  price: string;
  description: string;
}

export function ProductInfo({ product, title, price, description }: ProductInfoProps) {
  const { addToCart, openCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id || product.name);

  // Parse colors & sizes from product if available
  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ["Free size"];
  const colors = product.colors && product.colors.length > 0 ? product.colors : [];

  const [selectedSize, setSelectedSize] = useState<string | null>(sizes.length === 1 ? sizes[0] : null);
  const [selectedColor, setSelectedColor] = useState<string | null>(colors.length > 0 ? colors[0].name : null);

  return (
    <div className="flex flex-col h-full px-4 md:px-8 lg:px-12 py-8 md:py-12">
      {/* Sticky container */}
      <div className="md:sticky md:top-[120px] pb-12">
        <h1 className="text-3xl md:text-4xl font-serif font-medium text-gray-900 mb-3">{title}</h1>
        <p className="text-xl text-gray-600 mb-8">{price}</p>

        {/* Color Selection */}
        {colors.length > 0 && (
          <div className="mb-8">
            <p className="text-[12px] font-medium uppercase tracking-widest mb-4">
              Màu sắc: <span className="text-gray-500 ml-1">{selectedColor}</span>
            </p>
            <div className="flex gap-4 flex-wrap">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={cn(
                    "w-8 h-8 rounded-full border border-gray-200 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ring-offset-4",
                    selectedColor === color.name ? "ring-1 ring-gray-900 scale-110" : "hover:scale-110"
                  )}
                  style={{ backgroundColor: color.code }}
                  aria-label={`Select ${color.name}`}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        {sizes.length > 0 && sizes[0] !== "Free size" && (
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <p className="text-[12px] font-medium uppercase tracking-widest">Kích thước</p>
              <button className="text-[12px] underline text-gray-500 hover:text-gray-900 transition-colors">
                Hướng dẫn chọn size
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "py-3 text-[13px] border transition-colors duration-300",
                    selectedSize === size
                      ? "border-gray-900 bg-gray-900 text-white"
                      : "border-gray-300 hover:border-gray-900 text-gray-900 bg-white"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart & Wishlist */}
        <div className="flex gap-4 mb-12">
          <Button 
            onClick={() => addToCart(product)}
            className="flex-1 h-14 bg-gray-900 text-white uppercase tracking-widest font-medium text-[13px] hover:bg-gray-800 transition-colors rounded-none"
          >
            Thêm vào giỏ hàng
          </Button>
          <button
            onClick={() => toggleWishlist(product)}
            className={cn(
              "w-14 h-14 flex items-center justify-center border transition-colors",
              isWishlisted ? "border-red-500 text-red-500 bg-red-50" : "border-gray-300 text-gray-500 hover:border-gray-900 hover:text-gray-900"
            )}
            aria-label="Toggle Wishlist"
          >
            <HeartIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Accordions */}
        <div className="border-t border-[#e5e5e5]">
          <AccordionItem title="Chi tiết sản phẩm" defaultOpen={true}>
            <p>{description}</p>
          </AccordionItem>
          <AccordionItem title="Chất liệu & Bảo quản">
            <ul className="list-disc pl-4 space-y-2">
              <li>100% Da nguyên bản cao cấp</li>
              <li>Chế tác thủ công bởi nghệ nhân</li>
              <li>Sử dụng vải mềm để lau chùi bụi bẩn</li>
              <li>Tránh tiếp xúc trực tiếp với nước và nhiệt độ cao</li>
              <li>Bảo quản trong túi vải đi kèm khi không sử dụng</li>
            </ul>
          </AccordionItem>
          <AccordionItem title="Giao hàng & Đổi trả">
            <p className="mb-3">
              <strong>Giao hàng:</strong> Miễn phí vận chuyển hỏa tốc toàn quốc cho mọi đơn hàng. Thời gian nhận hàng dự kiến từ 2-4 ngày làm việc.
            </p>
            <p>
              <strong>Đổi trả:</strong> Hỗ trợ đổi trả trong vòng 14 ngày kể từ ngày nhận hàng với điều kiện sản phẩm còn nguyên tem mác và chưa qua sử dụng. Vui lòng liên hệ dịch vụ chăm sóc khách hàng để được hỗ trợ chi tiết.
            </p>
          </AccordionItem>
        </div>
      </div>
    </div>
  );
}
