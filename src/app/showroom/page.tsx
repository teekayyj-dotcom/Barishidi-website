import { ShowroomListSection } from "@/components/services/ShowroomListSection";
import { getShowrooms } from "@/lib/api";

export const metadata = {
  title: "Hệ Thống Showroom | BARISHIDI PARIS",
  description: "Khám phá không gian mua sắm sang trọng của Barishidi. Tìm showroom gần bạn nhất.",
};

export default async function ShowroomPage() {
  const showrooms = await getShowrooms();

  return (
    <main className="min-h-screen bg-background pt-24">
      <ShowroomListSection showrooms={showrooms} />
    </main>
  );
}
