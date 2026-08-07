import { FilterBlock } from "@/components/filter-block/FilterBlock";
import { NotificationBanner } from "@/components/notifications-banner";
import { RecommendedSection } from "@/components/RecommendedSection";

export default function CatalogPage() {
  return (
    <main className="flex gap-8 p-8">
      <div className="flex flex-col">
        <FilterBlock />
        <NotificationBanner />
      </div>

      <div className="flex-1 flex flex-col gap-space-2xl">
        <RecommendedSection />
      </div>
    </main>
  );
}
