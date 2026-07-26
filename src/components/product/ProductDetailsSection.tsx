"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PlusIcon, MinusIcon } from "lucide-react";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function AccordionItem({ title, children, defaultOpen = false }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#e5e5e5] py-6">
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
          isOpen ? "max-h-[800px] opacity-100 mt-6" : "max-h-0 opacity-0"
        )}
      >
        <div className="text-[14px] text-gray-600 leading-relaxed pb-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export interface ProductDetailsProps {
  description?: string;
  material?: string;
  care?: string;
  shipping?: string;
}

export function ProductDetailsSection({ description, material, care, shipping }: ProductDetailsProps) {
  return (
    <section className="py-20 bg-background w-full">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0 md:gap-y-8">
        {/* Left Column */}
        <div className="flex flex-col">
          <AccordionItem title="Chi tiết sản phẩm" defaultOpen={true}>
            {description ? (
              <div dangerouslySetInnerHTML={{ __html: description }} className="prose prose-sm max-w-none text-gray-600 prose-p:leading-relaxed" />
            ) : (
              <p>Chưa có mô tả chi tiết sản phẩm.</p>
            )}
          </AccordionItem>
          
          <AccordionItem title="Chất liệu">
            {material ? (
              <div dangerouslySetInnerHTML={{ __html: material }} className="prose prose-sm max-w-none text-gray-600 prose-ul:list-disc prose-ul:pl-4 prose-li:mb-2" />
            ) : (
             <ul className="list-disc pl-4 space-y-2">
              <li>100% Da nguyên bản cao cấp</li>
              <li>Chế tác thủ công bởi nghệ nhân</li>
            </ul>
            )}
          </AccordionItem>
        </div>

        {/* Right Column */}
        <div className="flex flex-col">
          <AccordionItem title="Giao hàng và đổi trả" defaultOpen={true}>
            {shipping ? (
              <div dangerouslySetInnerHTML={{ __html: shipping }} className="prose prose-sm max-w-none text-gray-600" />
            ) : (
             <>
               <div className="mb-4">
                  <h4 className="font-medium mb-2">Thời gian và chi phí giao hàng</h4>
                  <p>Miễn phí vận chuyển hỏa tốc toàn quốc cho mọi đơn hàng. Thời gian nhận hàng dự kiến từ 2-4 ngày làm việc.</p>
               </div>
               <div>
                  <h4 className="font-medium mb-2">Phương thức đổi trả</h4>
                  <p>Hỗ trợ đổi trả trong vòng 14 ngày kể từ ngày nhận hàng với điều kiện sản phẩm còn nguyên tem mác và chưa qua sử dụng. Vui lòng liên hệ dịch vụ chăm sóc khách hàng để được hỗ trợ chi tiết.</p>
               </div>
             </>
            )}
          </AccordionItem>

          <AccordionItem title="Bảo quản">
            {care ? (
              <div dangerouslySetInnerHTML={{ __html: care }} className="prose prose-sm max-w-none text-gray-600 prose-ul:list-disc prose-ul:pl-4 prose-li:mb-2" />
            ) : (
             <ul className="list-disc pl-4 space-y-2">
              <li>Sử dụng vải mềm để lau chùi bụi bẩn</li>
              <li>Tránh tiếp xúc trực tiếp với nước và nhiệt độ cao</li>
              <li>Bảo quản trong túi vải đi kèm khi không sử dụng</li>
            </ul>
            )}
          </AccordionItem>
        </div>
      </div>
    </section>
  );
}
