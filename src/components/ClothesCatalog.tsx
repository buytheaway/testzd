import React from "react";
import type { ClothingItem, ClothingCategory } from "../types/clothing";

interface ClothesCatalogProps {
  selectedItemId: string | null;
  onSelectItem: (item: ClothingItem) => void;
}

const ITEMS: ClothingItem[] = [
  { id: "1", title: "Белая футболка", imageSrc: "/clothes/top-tshirt-white.png", category: "top" },
  { id: "2", title: "Чёрная футболка", imageSrc: "/clothes/top-tshirt-black.png", category: "top" },
  { id: "3", title: "Джинсы", imageSrc: "/clothes/bottom-jeans.png", category: "bottom" },
  { id: "4", title: "Юбка", imageSrc: "/clothes/bottom-skirt.png", category: "bottom" },
  { id: "5", title: "Шарф", imageSrc: "/clothes/accessory-scarf.png", category: "accessory" },
  { id: "6", title: "Сумка", imageSrc: "/clothes/accessory-bag.png", category: "accessory" },
];

const categoryLabels: Record<ClothingCategory | "all", string> = {
  all: "Все",
  top: "Верх",
  bottom: "Низ",
  accessory: "Аксессуары",
};

const ClothesCatalog: React.FC<ClothesCatalogProps> = ({
  selectedItemId,
  onSelectItem,
}) => {
  const [category, setCategory] = React.useState<ClothingCategory | "all">("all");

  const filtered =
    category === "all"
      ? ITEMS
      : ITEMS.filter((item) => item.category === category);

  return (
    <div className="w-full rounded-2xl bg-white shadow-md p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Каталог</h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {(["all", "top", "bottom", "accessory"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat === "all" ? "all" : cat)}
              className={
                "rounded-full border px-3 py-1 transition hover:bg-slate-50 " +
                (category === cat
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 text-slate-700")
              }
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {filtered.map((item) => {
          const isSelected = item.id === selectedItemId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className={
                "group flex flex-col items-center gap-2 rounded-xl border bg-slate-50 p-2 text-center text-xs transition " +
                "hover:-translate-y-1 hover:shadow-md hover:bg-white " +
                (isSelected ? "border-slate-900 shadow-lg" : "border-slate-200")
              }
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-white">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className={
                    "h-full w-full object-contain transition-opacity duration-300 " +
                    (isSelected ? "opacity-100" : "opacity-90 group-hover:opacity-100")
                  }
                />
              </div>
              <span className="line-clamp-2 text-[0.7rem] text-slate-800">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ClothesCatalog;
