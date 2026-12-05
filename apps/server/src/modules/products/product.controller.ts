import type { Request, Response, NextFunction } from "express";
import { ACADEMIC_YEARS, PRODUCT_CATEGORIES, type IApiResponse, type IProduct, type IProductQuery } from "@dentalbro/shared";
import { getProduct, listProducts } from "./product.service.js";

export async function getProducts(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const query: IProductQuery = {};
    if (typeof req.query.year === "string" && ACADEMIC_YEARS.includes(req.query.year as (typeof ACADEMIC_YEARS)[number])) {
      query.year = req.query.year as IProductQuery["year"];
    }
    if (typeof req.query.category === "string" && PRODUCT_CATEGORIES.includes(req.query.category as (typeof PRODUCT_CATEGORIES)[number])) {
      query.category = req.query.category as IProductQuery["category"];
    }
    if (typeof req.query.subCategory === "string") query.subCategory = req.query.subCategory;
    if (typeof req.query.search === "string") query.search = req.query.search;

    const products = await listProducts(query);
    const data: IProduct[] = products.map((product) => ({
      _id: product._id.toString(),
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      year: product.year,
      subCategory: product.subCategory,
      imageUrl: product.imageUrl,
      inStock: product.inStock,
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString()
    }));
    const response: IApiResponse<IProduct[]> = { success: true, data, message: "Products retrieved" };
    res.status(200).json(response);
  } catch (error) { next(error); }
}

export async function getProductById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = req.params.id;
    if (typeof id !== "string") {
      res.status(400).json({ success: false, data: null, message: "Invalid product ID" });
      return;
    }
    const product = await getProduct(id);
    if (!product) {
      res.status(404).json({ success: false, data: null, message: "Product not found" });
      return;
    }
    res.status(200).json({
      success: true,
      data: {
        _id: product._id.toString(),
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        year: product.year,
        subCategory: product.subCategory,
        imageUrl: product.imageUrl,
        inStock: product.inStock
      },
      message: "Product retrieved"
    });
  } catch (error) { next(error); }
}
