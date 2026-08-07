// TODO: реализовать страницу CatalogPage

import { FilterBlock } from "@/components/FilterBlock/FilterBlock";
import { NotificationBanner } from "@/components/NotificationsBanner";

export default function CatalogPage() {
  return (
    <main className="flex gap-8 p-8">
      <div className="flex flex-col">
        <FilterBlock />
        <NotificationBanner />
      </div>

      <div className="flex-1">
        {/* Здесь позже будет каталог навыков */}
      </div>
    </main>
  );
}
