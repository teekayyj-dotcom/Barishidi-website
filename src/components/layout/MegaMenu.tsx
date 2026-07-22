import Link from "next/link";
import { cn } from "@/lib/utils";

interface MegaMenuProps {
  isOpen: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function MegaMenu({ isOpen, onMouseEnter, onMouseLeave }: MegaMenuProps) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        "absolute left-0 top-full w-full bg-[var(--barishidi-header-bg)] shadow-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top grid",
        isOpen 
          ? "opacity-100 grid-rows-[1fr] visible pointer-events-auto border-t border-[#e5e5e5]" 
          : "opacity-0 grid-rows-[0fr] invisible pointer-events-none border-t-0"
      )}
    >
      <div className="overflow-hidden">
        <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16 py-12 grid grid-cols-4 gap-6 lg:gap-10 xl:gap-16">
        
        {/* Column 1 */}
        <div>
          <h3 className="text-[11px] font-sans tracking-[0.15em] text-[var(--barishidi-text-tertiary)] uppercase mb-6">
            Khám phá theo danh mục
          </h3>
          <ul className="space-y-4">
            {[
              "Xem tất cả",
              "Áo khoác & Áo choàng",
              "Áo dệt kim",
              "Âu phục",
              "Áo sơ mi",
              "Quần tây",
              "Quần Jeans",
              "Áo Polo & T-shirts"
            ].map(item => (
              <li key={item}>
                <Link href="#" className="text-[14px] font-sans text-[var(--barishidi-text-secondary)] hover:text-[var(--barishidi-header-fg)] transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-[11px] font-sans tracking-[0.15em] text-[var(--barishidi-text-tertiary)] uppercase mb-6">
            Khám phá theo dòng
          </h3>
          <ul className="space-y-4 mb-10">
            {[
              "Luxury Leisurewear",
              "The Tailoring Edit",
              "Master's Of Travels"
            ].map(item => (
              <li key={item}>
                <Link href="#" className="text-[14px] font-sans text-[var(--barishidi-text-secondary)] hover:text-[var(--barishidi-header-fg)] transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="text-[11px] font-sans tracking-[0.15em] text-[var(--barishidi-text-tertiary)] uppercase mb-6">
            Chất liệu cao cấp
          </h3>
          <ul className="space-y-4">
            {[
              "Vellus Aureum",
              "Câu chuyện chất liệu"
            ].map(item => (
              <li key={item}>
                <Link href="#" className="text-[14px] font-sans text-[var(--barishidi-text-secondary)] hover:text-[var(--barishidi-header-fg)] transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-[11px] font-sans tracking-[0.15em] text-[var(--barishidi-text-tertiary)] uppercase mb-6">
            Bộ sưu tập mới
          </h3>
          <div className="space-y-8">
            {/* Item 1 */}
            <div className="flex gap-4 group">
              <div className="w-[80px] h-[100px] bg-gray-200 overflow-hidden flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1593030761757-71fae4630b14?q=80&w=200&h=250&auto=format&fit=crop" alt="Áo len Cashmere" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-sans text-[var(--barishidi-header-fg)] mb-2">Áo len Cashmere<br/>Mélange</span>
                <Link href="#" className="text-[11px] font-sans text-[var(--barishidi-text-secondary)] uppercase tracking-wider border-b border-[#e5e5e5] hover:border-[var(--barishidi-header-fg)] hover:text-[var(--barishidi-header-fg)] transition-all inline-block w-fit pb-0.5">
                  Khám phá thêm
                </Link>
              </div>
            </div>
            
            {/* Item 2 */}
            <div className="flex gap-4 group">
              <div className="w-[80px] h-[100px] bg-gray-200 overflow-hidden flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1598808503746-f34c53b93f3e?q=80&w=200&h=250&auto=format&fit=crop" alt="Áo sơ mi lụa" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-sans text-[var(--barishidi-header-fg)] mb-2">Áo sơ mi lụa<br/>họa tiết</span>
                <Link href="#" className="text-[11px] font-sans text-[var(--barishidi-text-secondary)] uppercase tracking-wider border-b border-[#e5e5e5] hover:border-[var(--barishidi-header-fg)] hover:text-[var(--barishidi-header-fg)] transition-all inline-block w-fit pb-0.5">
                  Khám phá thêm
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Column 4 */}
        <div className="relative h-full min-h-[350px] bg-gray-200 group overflow-hidden cursor-pointer">
          <img src="https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=600&h=800&auto=format&fit=crop" alt="Sắc thái mùa hè" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
            <h2 className="font-serif text-[26px] md:text-[30px] lg:text-[34px] tracking-[0.05em] uppercase mb-6 drop-shadow-md leading-tight">Sắc thái<br/>mùa hè</h2>
            <Link href="#" className="text-[11px] font-sans uppercase tracking-[0.15em] border border-white/80 px-6 py-3 hover:bg-white hover:text-black transition-colors duration-300">
              Khám phá ngay
            </Link>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
