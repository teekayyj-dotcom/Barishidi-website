# Barishidi Paris — Component & Design System Guidelines

Tài liệu hướng dẫn chi tiết về Ngôn ngữ thiết kế (Design System), Thông số giao diện (Tokens: Font, Color, Spacing) và Quy chuẩn xây dựng từng Component trong dự án Website **Barishidi Paris**.

---

## 1. Triết lý Thiết kế (Design Philosophy)

Giao diện Barishidi Paris được định hình theo chuẩn mực **Haute Couture & Luxury Fashion của Pháp**:
- **Tinh tế, tối giản và cổ điển (Timeless Elegance):** Tập trung vào giá trị thủ công, chất liệu cao cấp và chi tiết hoàn thiện tỉ mỉ.
- **Tương phản thanh lịch (High Contrast & Clean Lines):** Sử dụng các đường viền mảnh (1px), góc vuông dứt khoát (`border-radius: 0rem`), loại bỏ các hiệu ứng bóng đổ lòe loẹt.
- **Khoảng trắng thở (Generous Whitespace):** Tạo cảm giác sang trọng, thoáng đãng qua khoảng cách section lớn (`py-20` đến `py-28`).
- **Hình ảnh nghệ thuật (Editorial Visuals):** Ảnh chụp người mẫu, sản phẩm và video đóng vai trò chủ đạo, truyền tải câu chuyện thương hiệu.

---

## 2. Hệ Thống Design Tokens

### 2.1. Bảng Màu Thương Hiệu (Color Palette)

| Tên biến CSS | Mã màu HEX / OKLCH | Ý nghĩa & Vị trí ứng dụng |
| :--- | :--- | :--- |
| `--barishidi-header-bg` / `--secondary` | `#101826` | Xanh đêm đậm (Midnight Navy) – Nền Header, Footer, Banner dịch vụ độc quyền |
| `--foreground` / `--primary` | `#171717` | Đen than cao cấp (Luxury Charcoal) – Màu chữ chính, tiêu đề, nút nhấn chính |
| `--background` / `--card` | `#ffffff` | Trắng tinh khôi – Nền toàn trang, nền thẻ sản phẩm, popup |
| `--barishidi-header-fg` / `--primary-foreground` | `#fffaf2` | Trắng kem (Warm Cream) – Màu chữ và chi tiết tương phản trên nền tối |
| `--muted` / `--border` / `--input` | `#D8D2C8` | Be cát (Warm Sand/Beige) – Đường kẻ viền, separator, border input |
| `--muted-foreground` / `--barishidi-text-secondary` | `#6F6A64` | Xám ấm (Warm Taupe) – Phụ đề, chất liệu sản phẩm, breadcrumbs, mô tả |
| `--accent` / `--ring` | `#9B7A3D` | Vàng đồng kim loại (Antique Gold) – Hover link cao cấp, outline focus, điểm nhấn |

---

### 2.2. Hệ Thống Phông Chữ (Typography System)

Dự án tích hợp 2 font chữ chuẩn từ Google Fonts thông qua `next/font/google`:

1. **Serif Font (`--font-serif` / `--font-heading`):** `Playfair Display`
   - *Ứng dụng:* Tiêu đề trang, Hero banner, tên bộ sưu tập, tiêu đề bài viết Khám phá, popup khuyến mãi.
   - *Đặc điểm:* Đường nét thanh mảnh, uốn lượn cổ điển, mang lại khí chất hoàng gia Pháp.
   - *Fallback:* `"Times New Roman", Times, serif`.

2. **Sans-serif Font (`--font-sans`):** `DM Sans`
   - *Ứng dụng:* Toàn bộ nội dung body, menu điều hướng, thông tin sản phẩm, nhãn nút bấm, giá tiền, form nhập liệu.
   - *Đặc điểm:* Rõ ràng, hiện đại, hình học cân đối, độ đọc (readability) xuất sắc trên mọi kích cỡ màn hình.
   - *Fallback:* `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.

#### Lớp Utility Typography Đặc Trưng:
- `.berluti-heading`: `font-family: var(--font-heading); font-weight: 300; letter-spacing: 0.03em; line-height: 1.2;`
- `.berluti-subheading`: `font-family: var(--font-sans); font-weight: 400; letter-spacing: 0.15em; text-transform: uppercase; font-size: 0.75rem;`
- `.berluti-link`: `font-family: var(--font-sans); font-weight: 400; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 4px;`

#### Cơ chế Tối Ưu Font Di Động (Mobile Typography Enhancement):
- Tại màn hình di động (`max-width: 767.98px`), font chữ gốc `html` được nâng từ `16px` lên **`18px`** (`+2px`).
- Toàn bộ các class font-size pixel tùy biến (`.text-[11px]`, `.text-[13px]`, `.text-[16px]`,...) đều tự động cộng thêm **`+2px`** thông qua CSS override trong `globals.css` để bảo đảm trải nghiệm đọc sắc nét, không bị quá bé trên màn hình điện thoại.

---

### 2.3. Quy Chuẩn Kích Thước & Tỷ Lệ Ảnh (Aspect Ratio & Radii)

- **Border Radius:** Mặc định bằng `0rem` (Góc vuông sắc sảo chuẩn Luxury). Nút bấm của form phụ có thể dùng bán kính rất nhẹ (`rounded-sm` hoặc `rounded-[2px]`).
- **Tỷ lệ khung ảnh chuẩn:**
  - Thẻ sản phẩm (Product Card): **`aspect-[2/3]`**
  - Banner ngang / Lookbook / Popup: **`aspect-[3/2]`** hoặc **`aspect-[16/9]`**
  - Section Dịch vụ / Khám phá: **`aspect-[4/5]`** hoặc **`aspect-square (1/1)`**
  - Hero & Full Video: **`100vh`** toàn màn hình với hiệu ứng Parallax Layer.

---

## 3. Chi Tiết Thiết Kế Từng Component

### 3.1. Nhóm Điều Hướng & Bố Cục (Layout Components)

#### 1. Header (`src/components/layout/Header.tsx`)
- **Trạng thái hiển thị thông minh:**
  - `top`: Nằm cố định trên cùng, trong suốt trên Hero Section (trang chủ, danh mục, dịch vụ) hoặc có nền `#101826`.
  - `hidden-animated`: Tự động trượt ẩn lên khi người dùng cuộn chuột xuống (downscroll).
  - `visible`: Tự động hiện trở lại với nền `#101826` khi người dùng cuộn chuột lên (upscroll).
- **Phần tử:** Logo Barishidi Paris nằm giữa (hoặc bên trái trên mobile), thanh điều hướng ngang (`Sản phẩm mới`, `Quần Áo`, `Giày`, `Đồ da`, `Phụ kiện`, `Dịch vụ`, `Khám phá`), cụm icon bên phải (Tìm kiếm, Yêu thích có badge số lượng, Giỏ hàng có badge số lượng).
- **Chiều cao tiêu chuẩn:** `120px` (desktop) và `64px - 80px` (mobile).

#### 2. MegaMenu (`src/components/layout/MegaMenu.tsx`)
- **Tương tác:** Kích hoạt mượt mà khi di chuột (hover) vào từng mục menu chính trên Header.
- **Bố cục:** Bảng dropdown trải rộng (Full-width dropdown), chia thành 2 khu vực:
  - Cột trái: Danh sách các danh mục con (Sub-categories) với chữ hoa thanh mảnh (`text-[13px]`, tracking rộng).
  - Cột phải: 1 - 2 ảnh banner quảng bá bộ sưu tập đại diện với hiệu ứng zoom nhẹ (`group-hover:scale-105`).

#### 3. MobileMenu (`src/components/layout/MobileMenu.tsx`)
- **Bố cục:** Toàn màn hình trượt ngang (Fullscreen sliding drawer) với màu nền đồng bộ `#101826` hoặc trắng tùy cấu hình.
- **Tính năng an toàn:** Tự động kích hoạt lớp khóa cuộn `body.mobile-menu-open` để tránh hiện tượng cuộn kép (rubber-banding) trên iOS Safari.
- **Hỗ trợ đa cấp:** Cho phép xem cây danh mục sản phẩm lồng nhau mượt mà bằng hoạt ảnh trượt.

#### 4. Footer (`src/components/layout/Footer.tsx`)
- **Màu nền:** `#101826` tương phản với màu chữ trắng kem `#fffaf2`.
- **Cấu trúc:**
  - Khung đăng ký nhận bản tin VIP (Newsletter Subscription).
  - 3 cột thông tin chính: Về chúng tôi (Địa chỉ, Hotline, Email, ĐKKD), Khám phá Barishidi Paris, Dịch vụ & Chăm sóc khách hàng. Trên thiết bị di động, các cột này chuyển thành dạng Accordion đóng/mở mượt mà.
  - Hàng mạng xã hội (Instagram, Facebook, Youtube, Zalo) và dải bản quyền cuối trang.

---

### 3.2. Nhóm Giao Diện Trang Chủ (Home Sections)

#### 1. HeroSection (`src/components/home/HeroSection.tsx`)
- **Kỹ thuật:** 2 tầng Parallax:
  - Tầng nền (`sticky top-0 h-screen w-full z-0`): Ảnh banner chất lượng cao lấy tự động từ danh mục `hero-banner` của WooCommerce, phủ lớp gradient tối chuyển từ dưới lên (`bg-gradient-to-t from-black/50 via-black/10 to-transparent`).
  - Tầng chữ cuộn (`relative z-10 -mt-[100vh]`): Tiêu đề font Serif lớn và đường dẫn CTA `.berluti-link` gạch chân tinh tế ("Khám phá ngay").

#### 2. HomeVideo (`src/components/home/HomeVideo.tsx`)
- **Kỹ thuật:** Video toàn màn hình tràn cạnh (`w-full h-[100vh] object-cover`).
- **Tương tác:** Tự động phát (`autoPlay`, `muted`, `loop`, `playsInline`) kèm hiệu ứng cuộn mượt GSAP `ScrollTrigger`.
- **Tích hợp WordPress:** Tự động truy vấn file video từ WordPress Media Library có tên hoặc tiêu đề chứa `home-video`. Tự ẩn an toàn khi chưa có video.

#### 3. CollectionSlider (`src/components/home/CollectionSlider.tsx`)
- **Bố cục:** Băng chuyền cuộn ngang các danh mục sản phẩm chủ lực.
- **Đồng bộ tự động:** Kết nối trực tiếp với Header Menu và Product Categories của WooCommerce, đảm bảo danh mục nào hiển thị trên menu có ảnh sẽ tự động hiện lên slider.

#### 4. SaleBannerSection (`src/components/home/SaleBannerSection.tsx`)
- **Bố cục:** Banner giới thiệu chương trình ưu đãi đặc biệt với cơ chế hỗ trợ ảnh kép:
  - Ảnh Desktop ngang hiển thị trên máy tính.
  - Ảnh Mobile dọc hiển thị riêng trên điện thoại.
- **Tích hợp CMS:** Lấy dữ liệu tự động từ WordPress Page có slug `sale-banner-home` và nhóm trường ACF `saleBannerFields` (hỗ trợ ảnh kép desktop/mobile, tùy biến button text và link điều hướng).

#### 5. ProductCarousel (`src/components/home/ProductCarousel.tsx`)
- **Chức năng:** Trình chiếu danh sách sản phẩm nổi bật (Featured Products) từ WooCommerce.
- **Bộ lọc thông minh:** Tự động ẩn các sản phẩm có trạng thái `OUT_OF_STOCK` để giữ giao diện luôn hấp dẫn.
- **Điều hướng:** Hỗ trợ vuốt chạm cảm ứng trên mobile và nút mũi tên tối giản ở 2 đầu trên desktop.

#### 6. ServicesSection (`src/components/home/ServicesSection.tsx`)
- **Bố cục:** Grid 4 cột giới thiệu 4 dịch vụ độc quyền của Barishidi: Đặt may đo thủ công, Chăm sóc & phục chế đồ da, Tư vấn phong cách VIP, Trải nghiệm tại Showroom.
- **Phong cách:** Nền xám nhạt hoặc đen huyền, viền mỏng 1px, typography Serif quý phái.

#### 7. PromoPopup (`src/components/home/PromoPopup.tsx`)
- **Bố cục:** Modal căn giữa màn hình với lớp backdrop mờ (`backdrop-blur-sm`).
- **Cơ chế lưu phiên:** Sử dụng `sessionStorage` (`hasSeenPromoPopup`) để chỉ hiển thị 1 lần duy nhất trong mỗi phiên duyệt web của khách hàng.
- **Tích hợp linh hoạt:** Lấy nội dung từ trang WP `promo-popup`. Đường link chuyển hướng được đồng bộ trực tiếp từ trường ACF **`buttonlink`** (tự động chuẩn hóa link nội bộ cho Next.js SPA navigation). Cả ảnh và nút bấm đều có thể click để chuyển hướng.

---

### 3.3. Nhóm Sản Phẩm & Thương Mại Điện Tử (Product Components)

#### 1. ProductCard (`src/components/product/ProductCard.tsx`)
- **Khung ảnh:** Tỷ lệ `aspect-[2/3]` với nền xám nhạt cao cấp `#f8f8f8`, ảnh zoom 105% khi hover.
- **Huy hiệu hết hàng (Out of Stock Badge):** Khung chữ nhật góc trên bên trái, nền trắng ngà mờ `bg-white/90`, viền `border-gray-100`, chữ `text-[10px]` uppercase tracking rộng.
- **Nút Yêu thích (Wishlist Button):** Nút tròn mờ góc trên bên phải, đổi màu đỏ rực khi được thêm vào yêu thích.
- **Nút Thêm vào giỏ hàng:** Nằm ẩn ở mép dưới ảnh, trượt êm ái lên (`translate-y-full group-hover:translate-y-0`) khi người dùng hover thẻ sản phẩm.
- **Khung thông tin:**
  - Tên sản phẩm: `text-[13px] font-medium leading-tight`.
  - Chất liệu: `text-[11px] text-[#666] tracking-[0.05em]`.
  - Giá tiền: Định dạng tiền tệ VND tiêu chuẩn.
  - Bảng màu (Color Swatches): Vòng tròn màu nhỏ 12px (tối đa 3 màu kèm nhãn `+N` nếu có nhiều hơn).

#### 2. ProductGallery (`src/components/product/ProductGallery.tsx`)
- Trưng bày thư viện ảnh chi tiết nhiều góc cạnh của sản phẩm.
- Hỗ trợ đổi ảnh xem trước mượt mà, thumbnail đồng bộ và hỗ trợ cảm ứng lướt trên thiết bị di động.

#### 3. ProductInfo (`src/components/product/ProductInfo.tsx`)
- Hiển thị tên sản phẩm, mã SKU, trạng thái còn/hết hàng, bảng kích thước chọn size, nút "Thêm vào giỏ" và "Mua ngay" với viền đen dứt khoát.

#### 4. Cart & Checkout (`src/context/CartContext.tsx` & `src/app/checkout`)
- Giỏ hàng chạy hoàn toàn trên Client qua **React Context** và lưu trữ bền vững trong **`localStorage`**.
- Khi đặt hàng, dữ liệu giỏ hàng được đóng gói thành JSON và gửi đến REST API Endpoint `/wp-json/barishidi/v1/create-order` trên WordPress.

---

## 4. Nguyên Tắc Mở Rộng & Viết Code Mới (Guidelines for Agents & Developers)

1. **Tuân thủ bảng màu CSS Variables:** Tuyệt đối không dùng mã màu tự chế nếu đã có biến tương đương trong `globals.css` (`var(--primary)`, `var(--secondary)`, `var(--border)`,...).
2. **Tuân thủ triết lý góc vuông:** Không thêm class bo tròn lớn như `rounded-xl`, `rounded-2xl` cho các khối chính của thương hiệu (giữ nguyên tinh thần vuông vức sắc sảo của thời trang xa xỉ).
3. **Responsive Mobile-First:** Luôn kiểm tra giao diện cả trên điện thoại di động (chiều rộng 375px - 414px) và màn hình lớn desktop.
4. **Tối ưu hình ảnh:** Sử dụng `next/image` với thuộc tính `sizes` và thẻ cha có `aspect-ratio` phù hợp để tránh hiện tượng vỡ layout (CLS - Cumulative Layout Shift).
5. **Tự động Commit:** Tuân thủ quy định tại `AGENTS.md`, luôn chạy `npm run typecheck` và tạo commit chi tiết ngay sau mỗi lần hoàn thành thay đổi.

