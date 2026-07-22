import { Header } from "@/components/layout/Header";
import { ProductCard, Product } from "@/components/product/ProductCard";

// Mock data (we can extract this to a shared constant later)
const MOCK_PRODUCTS: Product[] = [
  {
    name: "Makore Slim Andy Compact Wallet",
    material: "Venezia Calf Leather",
    price: "₫ 37,708,700",
    image: "/images/product-wallet.png",
    href: "/product/1",
    color: "Cacao Intenso",
  },
  {
    name: "Andy Crossbody Messenger",
    material: "Venezia Calf Leather",
    price: "₫ 162,234,700",
    image: "/images/product-messenger.png",
    href: "/product/2",
    color: "Cacao Intenso",
  },
  {
    name: "Imbuia Andy Card Holder",
    material: "Venezia Calf Leather",
    price: "₫ 30,254,600",
    image: "/images/product-cardholder.png",
    href: "/product/3",
    color: "Cacao Intenso",
  },
  {
    name: "Andy Messenger Briefcase",
    material: "Venezia Calf Leather",
    price: "₫ 181,966,000",
    image: "/images/product-briefcase.png",
    href: "/product/4",
    color: "Cacao Intenso",
  },
  {
    name: "Espace Andy Long Wallet",
    material: "Venezia Calf Leather",
    price: "₫ 52,616,700",
    image: "/images/product-wallet.png",
    href: "/product/5",
    color: "Cacao Intenso",
  },
  {
    name: "Andy Flap Pouch",
    material: "Venezia Calf Leather",
    price: "₫ 85,940,600",
    image: "/images/product-messenger.png",
    href: "/product/6",
    color: "Cacao Intenso",
  },
  {
    name: "Tote Bag in Canvas and Leather",
    material: "Signature Canvas & Leather",
    price: "₫ 72,500,000",
    image: "/images/category-bags.png",
    href: "/product/7",
    color: "Navy Blue",
  },
  {
    name: "Classic Leather Oxford",
    material: "Premium Calf Leather",
    price: "₫ 65,000,000",
    image: "/images/category-shoes.png",
    href: "/product/8",
    color: "Black",
  }
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-white pt-[120px]">
      <Header transparentOnTop={false} />

      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-20">
        
        {/* Page Header */}
        <div className="text-center py-12 md:py-20 border-b border-[#e5e5e5]">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 tracking-wide mb-4">
            Tất Cả Sản Phẩm
          </h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm">
            Ready To Wear Collection
          </p>
        </div>

        {/* Toolbar (Filters & Sort) */}
        <div className="flex justify-between items-center py-6 border-b border-[#e5e5e5] mb-12">
          <div className="flex items-center gap-6">
            <button className="text-[13px] uppercase tracking-widest font-medium text-gray-900 hover:text-gray-500 transition-colors flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="4" y1="21" x2="4" y2="14"></line>
                <line x1="4" y1="10" x2="4" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12" y2="3"></line>
                <line x1="20" y1="21" x2="20" y2="16"></line>
                <line x1="20" y1="12" x2="20" y2="3"></line>
                <line x1="1" y1="14" x2="7" y2="14"></line>
                <line x1="9" y1="8" x2="15" y2="8"></line>
                <line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
              Bộ Lọc
            </button>
            <span className="text-gray-400 text-sm hidden md:inline">{MOCK_PRODUCTS.length} sản phẩm</span>
          </div>
          
          <button className="text-[13px] uppercase tracking-widest font-medium text-gray-900 hover:text-gray-500 transition-colors flex items-center gap-2">
            Sắp xếp
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12 pb-24">
          {MOCK_PRODUCTS.map((product, index) => (
            <ProductCard key={`${product.name}-${index}`} product={product} />
          ))}
        </div>

      </div>
    </main>
  );
}
