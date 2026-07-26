"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PlusIcon, Share2Icon, PackageIcon } from "lucide-react";
import { ProductDetail } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { HeartIcon, ChevronRightIcon, MapPinIcon, MailIcon } from "@/components/common/icons";

interface ProductInfoProps {
  product: ProductDetail;
  title: string;
  price: string;
  description: string;
}

export function ProductInfo({ product, title, price, description }: ProductInfoProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id || product.name);

  // Parse colors & sizes from product if available
  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ["Free size"];
  const colors = product.colors && product.colors.length > 0 ? product.colors : [];

  const [selectedSize, setSelectedSize] = useState<string | null>(sizes.length === 1 ? sizes[0] : null);
  const [selectedColor, setSelectedColor] = useState<string | null>(colors.length > 0 ? colors[0].name : null);
  const defaultImage = product.gallery && product.gallery.length > 0 ? product.gallery[0] : "/images/placeholder.png";

  return (
    <div className="flex flex-col h-full px-4 md:px-0 py-8 md:py-12 w-full lg:w-[500px] xl:w-[600px] shrink-0">
      <div className="md:sticky md:top-[120px] pb-12 w-full">
        
        {/* Top Header: SKU & Actions */}
        <div className="flex items-center justify-between mb-6 text-gray-500">
          <span className="text-[12px] uppercase tracking-widest font-normal">
            SKU: {product.sku || "262M038PF3010"}
          </span>
          <div className="flex items-center gap-4">
            <button className="hover:text-gray-900 transition-colors" aria-label="Share">
              <Share2Icon className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button 
              onClick={() => toggleWishlist(product)}
              className={cn("transition-colors", isWishlisted ? "text-red-500" : "hover:text-gray-900")}
              aria-label="Wishlist"
            >
              <HeartIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Title & Price */}
        <h1 className="text-2xl md:text-[28px] font-sans font-medium text-gray-900 mb-6 leading-snug">
          {title}
        </h1>
        <p className="text-xl md:text-[22px] text-gray-600 mb-8 font-medium">
          {price}
        </p>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Color Section */}
        {colors.length > 0 && (
          <div className="mb-8 flex items-start gap-12">
            <span className="text-[12px] font-medium uppercase tracking-[0.2em] mt-10">Color</span>
            <div className="flex flex-col items-center">
              <div className="border-2 border-gray-900 p-0.5 mb-3">
                <div className="relative w-[70px] h-[90px] bg-[#f5f5f5] overflow-hidden cursor-pointer">
                  <Image 
                    src={defaultImage} 
                    alt={selectedColor || "Color"} 
                    fill 
                    className="object-contain p-1" 
                    sizes="70px" 
                  />
                </div>
              </div>
              <span className="text-[13px] font-medium text-gray-900 tracking-wide">{selectedColor}</span>
            </div>
          </div>
        )}

        <hr className="border-t border-gray-200 mb-0" />

        {/* Size Selection */}
        <button className="w-full flex items-center justify-between py-7 group">
           <span className="text-[13px] font-medium uppercase tracking-[0.2em] text-gray-900">Select your size</span>
           <ChevronRightIcon className="w-6 h-6 text-gray-500 group-hover:text-gray-900 transition-colors" />
        </button>

        <hr className="border-t border-gray-200 mb-8" />

        {/* View Details */}
        <button className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.15em] mb-10 group">
          <PlusIcon className="w-4 h-4 text-gray-900" strokeWidth={2} />
          <span className="border-b-[1.5px] border-gray-900 pb-0.5 group-hover:border-transparent transition-colors">View details</span>
        </button>

        {/* Add to Cart */}
        <button 
          onClick={() => addToCart(product)}
          className="w-full h-16 bg-[#222] text-white uppercase tracking-[0.2em] font-medium text-[13px] hover:bg-black transition-colors mb-5"
        >
          Add to Cart
        </button>

        {/* Shipping info */}
        <div className="flex items-center gap-3 text-[13px] font-medium text-gray-900 mb-12">
          <PackageIcon className="w-5 h-5" strokeWidth={1.5} />
          <span>*Free shipping and 30 days to return</span>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-start gap-8">
          <button className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-widest group">
            <MapPinIcon className="w-4 h-4 text-gray-600" />
            <span className="border-b border-gray-900 pb-0.5 group-hover:border-transparent transition-colors text-gray-600">Find in boutique</span>
          </button>
          
          <div className="w-px h-4 bg-gray-300" />

          <button className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-widest group">
            <MailIcon className="w-4 h-4 text-gray-600" />
            <span className="border-b border-gray-900 pb-0.5 group-hover:border-transparent transition-colors text-gray-600">May we help you?</span>
          </button>
        </div>

      </div>
    </div>
  );
}
