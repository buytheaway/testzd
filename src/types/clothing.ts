export type ClothingCategory = "top" | "bottom" | "accessory";

export interface ClothingItem {
  id: string;
  title: string;
  imageSrc: string;
  category: ClothingCategory;
}
