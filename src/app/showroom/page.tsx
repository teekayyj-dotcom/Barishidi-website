import { ShowroomListSection } from "@/components/services/ShowroomListSection";
import { getShowrooms } from "@/lib/api";

import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const showrooms = await getShowrooms();
  const firstShowroom = showrooms.length > 0 ? showrooms[0] : null;

  const title = "Hệ Thống Showroom";
  const description = "Khám phá không gian mua sắm sang trọng của Barishidi. Tìm showroom gần bạn nhất.";

  return {
    title: title,
    description: description,
    alternates: {
      canonical: "https://barishidi.com.vn/showroom",
    },
    openGraph: {
      title: title,
      description: description,
      url: "https://barishidi.com.vn/showroom",
      type: "website",
      images: firstShowroom?.imageUrl ? [{ url: firstShowroom.imageUrl, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: firstShowroom?.imageUrl ? [firstShowroom.imageUrl] : undefined,
    }
  };
}

export default async function ShowroomPage() {
  const showrooms = await getShowrooms();

  return (
    <main className="min-h-screen bg-background pt-24">
      <ShowroomListSection showrooms={showrooms} />
    </main>
  );
}
