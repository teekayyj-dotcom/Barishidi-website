import Image from "next/image";
import Link from "next/link";

const ARTICLES = [
  {
    id: 1,
    title: "Sự Giao Thoa Giữa Kỹ Nghệ Thủ Công Và Hơi Thở Đương Đại",
    category: "Thương Hiệu",
    date: "12 Tháng 8, 2026",
    excerpt: "Khám phá câu chuyện đằng sau những thiết kế làm nên tên tuổi của Barishidi Paris, nơi mỗi sản phẩm là một tác phẩm nghệ thuật tôn vinh kỹ nghệ thủ công hàng trăm năm.",
    image: "https://images.unsplash.com/photo-1594938298596-8809ff8f9a94?q=80&w=800&auto=format&fit=crop",
    href: "#"
  },
  {
    id: 2,
    title: "Bộ Sưu Tập Thu Đông 2026: Dấu Ấn Lịch Lãm",
    category: "Bộ Sưu Tập",
    date: "05 Tháng 8, 2026",
    excerpt: "Một cuộc dạo chơi qua những gam màu trầm ấm và chất liệu thượng hạng, đánh thức chuẩn mực thời trang nam giới mùa thu đông năm nay.",
    image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=800&auto=format&fit=crop",
    href: "#"
  },
  {
    id: 3,
    title: "Nghệ Thuật Xử Lý Da Thuộc: Bí Quyết Độc Quyền",
    category: "Chất Liệu",
    date: "28 Tháng 7, 2026",
    excerpt: "Hành trình biến những mảnh da thô ráp thành chất liệu thượng hạng mềm mại mang dấu ấn độc bản qua bàn tay nghệ nhân.",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
    href: "#"
  },
  {
    id: 4,
    title: "Khai Trương Flagship Store Mới Tại Tràng Tiền",
    category: "Sự Kiện",
    date: "15 Tháng 7, 2026",
    excerpt: "Không gian mua sắm sang trọng mang đậm dấu ấn Paris vừa chính thức ra mắt giới mộ điệu thủ đô với hàng loạt đặc quyền hấp dẫn.",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=800&auto=format&fit=crop",
    href: "#"
  }
];

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-background pb-20 pt-24">
      {/* Page Header */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 text-center mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary tracking-wide mb-6">
          Khám Phá
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed uppercase tracking-widest text-xs font-medium">
          Tin tức, sự kiện & Câu chuyện thương hiệu
        </p>
      </div>

      {/* Featured Article */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 mb-20">
        <Link href="#" className="group flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
          <div className="relative w-full lg:w-3/5 aspect-[16/9] lg:aspect-[4/3] bg-muted overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1497339100210-9e87df79c218?q=80&w=1600&auto=format&fit=crop"
              alt="Featured Article"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="w-full lg:w-2/5 flex flex-col justify-center">
            <div className="text-accent text-[11px] uppercase tracking-widest font-medium mb-4">Bài Viết Nổi Bật</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-primary leading-tight mb-6 group-hover:text-primary/70 transition-colors">
              Di Sản Thời Trang Nam Giới Hơn Nửa Thế Kỷ
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-[15px]">
              Tái hiện hành trình vĩ đại của thương hiệu qua các thời kỳ, bảo tồn kỹ nghệ may mặc thủ công và 
              tiếp tục thiết lập những chuẩn mực mới về sự lịch lãm của quý ông hiện đại. 
              Một câu chuyện dài về sự đam mê, chất liệu và nghệ thuật.
            </p>
            <span className="text-[12px] uppercase tracking-widest font-medium text-primary border-b border-primary pb-1 inline-block w-fit">
              Đọc tiếp
            </span>
          </div>
        </Link>
      </section>

      {/* Latest News Grid */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex justify-between items-center py-6 border-b border-border mb-12">
          <div className="text-[13px] uppercase tracking-widest font-medium text-primary">
            Cập nhật mới nhất
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {ARTICLES.map((article) => (
            <Link key={article.id} href={article.href} className="group flex flex-col">
              <div className="relative w-full aspect-[4/3] mb-6 bg-muted overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-widest font-medium text-muted-foreground mb-3">
                <span className="text-accent">{article.category}</span>
                <span>•</span>
                <span>{article.date}</span>
              </div>
              <h3 className="text-xl font-serif text-primary mb-3 leading-snug group-hover:text-primary/70 transition-colors">
                {article.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-muted-foreground line-clamp-3 mb-6">
                {article.excerpt}
              </p>
              <span className="mt-auto text-[11px] uppercase tracking-widest font-medium text-primary hover:text-accent transition-colors flex items-center gap-2">
                Đọc bài viết
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}
