import type { ProductCategory } from "@dentalbro/shared";

export const categoryFallbacks: Record<ProductCategory, string> = {
  instruments: "/images/fallback-instrument.svg",
  typodonts: "/images/fallback-typodont.svg",
  books: "/images/fallback-book.svg",
  deals: "/images/fallback-deal.svg"
};

type ImageProduct = {
  name: string;
  category: ProductCategory;
  imageUrl?: string | null;
  subCategory?: string | null;
};

/** Instruments share one placeholder in the catalogue data, so pick a closer one from the name. */
export function productFallback(product: ImageProduct): string {
  if (product.category !== "instruments") return categoryFallbacks[product.category];
  const text = `${product.name} ${product.subCategory ?? ""}`.toLowerCase();
  if (text.includes("bur")) return "/images/fallback-bur.svg";
  if (text.includes("handpiece") || text.includes("aerotor") || text.includes("contra")) return categoryFallbacks.instruments;
  return "/images/fallback-material.svg";
}

export function productImage(product: ImageProduct): string {
  const url = product.imageUrl;
  return url && !url.includes("/images/fallback-") ? url : productFallback(product);
}
