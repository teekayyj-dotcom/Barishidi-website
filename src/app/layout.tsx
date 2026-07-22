import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

export const metadata: Metadata = {
  title: "Barishidi Paris",
  description:
    "Discover Barishidi's luxury collection of men's shoes, ready-to-wear, leather goods, and accessories. Master of Elegance, Artisans of Allure since 1895.",
  keywords: [
    "Barishidi",
    "luxury shoes",
    "men's fashion",
    "leather goods",
    "ready-to-wear",
    "Venezia leather",
    "patina",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="antialiased font-sans"
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <SmoothScroll>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
