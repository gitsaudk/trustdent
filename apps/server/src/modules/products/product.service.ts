import type { IProductQuery } from "@dentalbro/shared";
import { ProductModel, type ProductDocument } from "./product.model.js";

export async function listProducts(query: IProductQuery): Promise<ProductDocument[]> {
  const products = ProductModel.find();
  if (query.year && query.year !== "all") products.where("year").in([query.year, "all"]);
  if (query.category) products.where("category").equals(query.category);
  if (query.subCategory) products.where("subCategory").equals(query.subCategory);
  if (query.search?.trim()) {
    const search = new RegExp(query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    products.or([{ name: search }, { description: search }, { subCategory: search }]);
  }
  return products.sort({ createdAt: -1 });
}

export async function getProduct(id: string): Promise<ProductDocument | null> {
  return ProductModel.findById(id);
}
