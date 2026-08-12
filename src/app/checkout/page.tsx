"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { getProductsBySlugs, createWooCommerceOrder } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";
import { Loader2, Check, ShieldCheck, Truck, CreditCard } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isClient, setIsClient] = useState(false);
  const [outOfStockItems, setOutOfStockItems] = useState<string[]>([]);
  const [isValidating, setIsValidating] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    district: "",
    city: "",
    notes: "",
    paymentMethod: "cod" as "cod" | "bacs",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
    
    // Tự động điền thông tin khách hàng từ lần mua trước (LocalStorage Autofill)
    try {
      const savedInfo = localStorage.getItem("barishidi_customer_info");
      if (savedInfo) {
        const parsed = JSON.parse(savedInfo);
        setFormData((prev) => ({
          ...prev,
          fullName: parsed.fullName || prev.fullName,
          phone: parsed.phone || prev.phone,
          email: parsed.email || prev.email,
          address: parsed.address || prev.address,
          district: parsed.district || prev.district,
          city: parsed.city || prev.city,
        }));
      }
    } catch (e) {
      console.warn("Could not load saved customer info from localStorage", e);
    }
    
    // Validate stock for items in cart
    const validateStock = async () => {
      if (cart.length === 0) {
        setIsValidating(false);
        return;
      }
      
      const slugs = cart.map(item => {
        if (!item.href) return '';
        const parts = item.href.split('/');
        return parts[parts.length - 1];
      }).filter(Boolean);
      
      if (slugs.length === 0) {
        setIsValidating(false);
        return;
      }
      
      try {
        const latestProducts = await getProductsBySlugs(slugs);
        const outOfStockIds: string[] = [];
        
        cart.forEach(cartItem => {
          if (!cartItem.href) return;
          const parts = cartItem.href.split('/');
          const slug = parts[parts.length - 1];
          const latestData = latestProducts.find(p => p.slug === slug);
          if (latestData && latestData.stockStatus === 'OUT_OF_STOCK') {
            outOfStockIds.push(cartItem.id || cartItem.name);
          }
        });
        
        setOutOfStockItems(outOfStockIds);
      } catch (error) {
        console.error("Failed to validate stock:", error);
      } finally {
        setIsValidating(false);
      }
    };
    
    validateStock();
  }, [cart]);

  if (!isClient) {
    return (
      <main className="min-h-screen bg-[#F9F9F7] pt-24 pb-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex justify-center mb-10">
            <Skeleton className="h-10 w-48 rounded-none" />
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="w-full lg:w-3/5 bg-white p-8 md:p-10 shadow-sm">
              <Skeleton className="h-7 w-48 mb-6 rounded-none" />
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><Skeleton className="h-4 w-24 rounded-none" /><Skeleton className="h-12 w-full rounded-none" /></div>
                  <div className="space-y-2"><Skeleton className="h-4 w-24 rounded-none" /><Skeleton className="h-12 w-full rounded-none" /></div>
                </div>
                <div className="space-y-2"><Skeleton className="h-4 w-20 rounded-none" /><Skeleton className="h-12 w-full rounded-none" /></div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32 rounded-none" />
                  <Skeleton className="h-12 w-full rounded-none mb-4" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Skeleton className="h-12 w-full rounded-none" />
                    <Skeleton className="h-12 w-full rounded-none" />
                  </div>
                </div>
                <div className="space-y-2"><Skeleton className="h-4 w-48 rounded-none" /><Skeleton className="h-32 w-full rounded-none" /></div>
                <div className="pt-6"><Skeleton className="h-14 w-full rounded-none" /></div>
              </div>
            </div>
            <div className="w-full lg:w-2/5 bg-white p-8 shadow-sm">
              <Skeleton className="h-7 w-48 mb-6 rounded-none" />
              <div className="space-y-6 mb-6">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-4">
                    <Skeleton className="w-20 h-24 rounded-none shrink-0" />
                    <div className="flex-1 space-y-2 py-1">
                      <Skeleton className="h-4 w-3/4 rounded-none" />
                      <Skeleton className="h-3 w-1/2 rounded-none" />
                      <div className="flex justify-between pt-2">
                        <Skeleton className="h-4 w-1/3 rounded-none" />
                        <Skeleton className="h-4 w-1/4 rounded-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div className="flex justify-between"><Skeleton className="h-4 w-20 rounded-none" /><Skeleton className="h-4 w-24 rounded-none" /></div>
                <div className="flex justify-between"><Skeleton className="h-4 w-24 rounded-none" /><Skeleton className="h-4 w-20 rounded-none" /></div>
                <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                  <Skeleton className="h-5 w-24 rounded-none" />
                  <Skeleton className="h-7 w-32 rounded-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const hasOutOfStock = outOfStockItems.length > 0;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (hasOutOfStock) {
      alert("Giỏ hàng của bạn chứa sản phẩm đã hết hàng. Vui lòng xoá sản phẩm đó trước khi thanh toán.");
      return;
    }

    if (cart.length === 0) {
      alert("Giỏ hàng của bạn đang trống.");
      return;
    }

    try {
      setIsSubmitting(true);

      // Helper to parse price string to number
      const parsePriceNumber = (priceStr: string) => {
        const numeric = priceStr.replace(/[^0-9]/g, "");
        return numeric ? parseInt(numeric, 10) : 0;
      };

      const payload = {
        customer: {
          first_name: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          address: formData.address.trim(),
          district: formData.district.trim(),
          city: formData.city.trim(),
        },
        items: cart.map((item) => ({
          id: item.id || "",
          name: item.name,
          quantity: item.quantity || 1,
          price: parsePriceNumber(item.price),
          size: item.selectedSize || undefined,
          color: item.selectedColor || undefined,
        })),
        payment_method: formData.paymentMethod,
        notes: formData.notes.trim() || undefined,
      };

      const result = await createWooCommerceOrder(payload);

      // Lưu thông tin khách hàng vào localStorage để tự động điền (autofill) cho các lần mua sau
      try {
        localStorage.setItem(
          "barishidi_customer_info",
          JSON.stringify({
            fullName: formData.fullName.trim(),
            phone: formData.phone.trim(),
            email: formData.email.trim(),
            address: formData.address.trim(),
            district: formData.district.trim(),
            city: formData.city.trim(),
          })
        );
      } catch (e) {
        console.warn("Could not save customer info to localStorage", e);
      }

      // Đặt hàng thành công
      clearCart();
      const orderId = result.order_id || result.order_number || Date.now();
      router.push(`/checkout/success?orderId=${orderId}`);
    } catch (err: any) {
      console.error("Order submission failed:", err);
      setErrorMessage(
        err?.message || "Có lỗi xảy ra trong quá trình đặt hàng. Vui lòng kiểm tra lại kết nối hoặc liên hệ hotline để được hỗ trợ."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-white pt-32 pb-24">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif text-gray-900 mb-6">Thanh Toán</h1>
          <p className="text-gray-500 mb-8">Giỏ hàng của bạn đang trống.</p>
          <Link 
            href="/collections"
            className="inline-block border border-gray-900 text-gray-900 px-8 py-3 text-[13px] uppercase tracking-widest hover:bg-[#101826] hover:text-white hover:border-[#101826] transition-colors"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F9F9F7] pt-24 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#888] font-medium mb-2 block">
            Barishidi Paris
          </span>
          <h1 className="text-5xl md:text-6xl font-serif text-gray-900">
            Thông tin thanh toán
          </h1>
        </div>

        {errorMessage && (
          <div className="max-w-[1200px] mx-auto mb-8 bg-red-50 border border-red-200 text-red-700 px-6 py-4 text-lg">
            <strong>Thông báo:</strong> {errorMessage}
          </div>
        )}
        
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Checkout Form */}
          <div className="w-full lg:w-3/5 bg-white p-8 md:p-10 shadow-sm border border-gray-100">
            <h2 className="text-3xl font-serif text-gray-900 mb-6 pb-3 border-b border-gray-100">
              1. Thông tin người nhận
            </h2>
            <form onSubmit={handleCheckout} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-base uppercase tracking-wider font-medium text-gray-700 mb-2">Họ và tên *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    autoComplete="name"
                    required 
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Nguyễn Văn A"
                    className="w-full border border-gray-300 p-3 text-lg outline-none focus:border-gray-900 transition-colors" 
                  />
                </div>
                <div>
                  <label className="block text-base uppercase tracking-wider font-medium text-gray-700 mb-2">Số điện thoại *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    autoComplete="tel"
                    required 
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="0912 345 678"
                    className="w-full border border-gray-300 p-3 text-lg outline-none focus:border-gray-900 transition-colors" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-base uppercase tracking-wider font-medium text-gray-700 mb-2">Email *</label>
                <input 
                  type="email" 
                  name="email"
                  autoComplete="email"
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="example@gmail.com"
                  className="w-full border border-gray-300 p-3 text-lg outline-none focus:border-gray-900 transition-colors" 
                />
              </div>
              
              <div>
                <label className="block text-base uppercase tracking-wider font-medium text-gray-700 mb-2">Địa chỉ nhận hàng *</label>
                <input 
                  type="text" 
                  name="address"
                  autoComplete="street-address"
                  required 
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 p-3 text-lg outline-none focus:border-gray-900 transition-colors mb-4" 
                  placeholder="Số nhà, tên đường, toà nhà..." 
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-base uppercase tracking-wider font-medium text-gray-700 mb-2">Quận / Huyện *</label>
                    <input 
                      type="text" 
                      name="district"
                      autoComplete="address-level2"
                      required 
                      value={formData.district}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 p-3 text-lg outline-none focus:border-gray-900 transition-colors" 
                      placeholder="Quận Hai Bà Trưng" 
                    />
                  </div>
                  <div>
                    <label className="block text-base uppercase tracking-wider font-medium text-gray-700 mb-2">Tỉnh / Thành phố *</label>
                    <input 
                      type="text" 
                      name="city"
                      autoComplete="address-level1"
                      required 
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 p-3 text-lg outline-none focus:border-gray-900 transition-colors" 
                      placeholder="Hà Nội" 
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-base uppercase tracking-wider font-medium text-gray-700 mb-2">Ghi chú đơn hàng (Tùy chọn)</label>
                <textarea 
                  rows={3} 
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: Giao hàng giờ hành chính..."
                  className="w-full border border-gray-300 p-3 text-lg outline-none focus:border-gray-900 transition-colors"
                ></textarea>
              </div>

              {/* Payment Methods */}
              <div className="pt-4 border-t border-gray-100">
                <h2 className="text-3xl font-serif text-gray-900 mb-4">
                  2. Phương thức thanh toán
                </h2>
                
                <div className="space-y-3">
                  <label 
                    className={cn(
                      "flex items-center gap-4 p-4 border cursor-pointer transition-all",
                      formData.paymentMethod === "cod" ? "border-gray-900 bg-gray-50/50" : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="cod" 
                      checked={formData.paymentMethod === "cod"}
                      onChange={() => setFormData(prev => ({ ...prev, paymentMethod: "cod" }))}
                      className="accent-black w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 font-medium text-lg text-gray-900">
                        <Truck className="w-4 h-4 text-gray-700" />
                        Thanh toán khi nhận hàng (COD)
                      </div>
                      <p className="text-base text-gray-500 mt-1">
                        Quý khách kiểm tra hàng trước khi thanh toán cho nhân viên giao hàng.
                      </p>
                    </div>
                  </label>

                  <label 
                    className={cn(
                      "flex items-center gap-4 p-4 border cursor-pointer transition-all",
                      formData.paymentMethod === "bacs" ? "border-gray-900 bg-gray-50/50" : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="bacs" 
                      checked={formData.paymentMethod === "bacs"}
                      onChange={() => setFormData(prev => ({ ...prev, paymentMethod: "bacs" }))}
                      className="accent-black w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 font-medium text-lg text-gray-900">
                        <CreditCard className="w-4 h-4 text-gray-700" />
                        Chuyển khoản ngân hàng trực tiếp
                      </div>
                      <p className="text-base text-gray-500 mt-1">
                        Chuyên viên CSKH Barishidi sẽ gửi thông tin tài khoản và xác nhận thanh toán sau khi bạn đặt đơn.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={isValidating || hasOutOfStock || isSubmitting}
                  className={cn(
                    "w-full text-white text-[13px] uppercase tracking-widest font-medium py-4 transition-all flex items-center justify-center gap-2",
                    (isValidating || hasOutOfStock || isSubmitting) ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-[#101826]"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Đang xử lý đơn hàng...
                    </>
                  ) : isValidating ? (
                    "Đang kiểm tra tồn kho..."
                  ) : hasOutOfStock ? (
                    "Vui lòng xoá sản phẩm hết hàng"
                  ) : (
                    "Xác nhận đặt hàng"
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-base text-gray-400 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Bảo mật thông tin khách hàng tuyệt đối</span>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-2/5 bg-white p-8 shadow-sm border border-gray-100 lg:sticky lg:top-32">
            <h2 className="text-3xl font-serif text-gray-900 mb-6 pb-3 border-b border-gray-100">
              Đơn hàng của bạn ({cart.reduce((c, i) => c + i.quantity, 0)})
            </h2>
            
            <div className="space-y-6 max-h-[45vh] overflow-y-auto pr-2 mb-6 divide-y divide-gray-100">
              {cart.map((item) => {
                const isOutOfStock = outOfStockItems.includes(item.id || item.name);
                return (
                  <div key={item.cartItemId} className={cn("flex gap-4 pt-4 first:pt-0 relative", isOutOfStock && "opacity-50 grayscale")}>
                    <div className="w-20 h-28 relative bg-[#f8f8f8] flex-shrink-0">
                      <Image 
                        src={item.image} 
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-[13px] font-medium text-gray-900 leading-tight">{item.name}</h3>
                      {item.selectedColor && (
                        <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">
                          Màu sắc: {item.selectedColor}
                        </p>
                      )}
                      {item.selectedSize && (
                        <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">
                          Kích thước: {item.selectedSize}
                        </p>
                      )}
                      <p className="text-[12px] text-gray-600 mt-1 font-medium">
                        {formatPrice(parseInt(item.price.replace(/\D/g, '')) * (item.quantity || 1))}
                      </p>
                      {isOutOfStock && (
                        <p className="text-red-500 text-[11px] font-medium mt-1 uppercase tracking-wider">
                          Đã hết hàng
                        </p>
                      )}
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-gray-200 bg-white">
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="px-2 py-0.5 text-gray-500 hover:text-black pointer-events-auto"
                            disabled={isOutOfStock}
                          >-</button>
                          <span className="px-2 text-base font-medium">{item.quantity}</span>
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="px-2 py-0.5 text-gray-500 hover:text-black pointer-events-auto"
                            disabled={isOutOfStock}
                          >+</button>
                        </div>
                        <button 
                          type="button"
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-[11px] uppercase tracking-widest text-red-500 hover:text-red-700 pointer-events-auto relative z-10"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex justify-between items-center text-[13px] text-gray-600">
                <span>Tạm tính</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between items-center text-[13px] text-gray-600">
                <span>Phí vận chuyển</span>
                <span className="text-emerald-600 font-medium">Miễn phí toàn quốc</span>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-[15px] font-medium text-gray-900">Tổng thanh toán</span>
                  <span className="text-xl font-semibold text-gray-900">{formatPrice(cartTotal)}</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </main>
  );
}
