import mongoose, { Schema, type Document } from "mongoose";
import { ACADEMIC_YEARS, PRODUCT_CATEGORIES, type AcademicYear, type ProductCategory } from "@dentalbro/shared";

export interface ProductDocument extends Document {
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  year: AcademicYear;
  subCategory?: string;
  imageUrl: string;
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<ProductDocument>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: PRODUCT_CATEGORIES, required: true, index: true },
    year: { type: String, enum: ACADEMIC_YEARS, default: "all", index: true },
    subCategory: { type: String, trim: true },
    imageUrl: { type: String, required: true, trim: true },
    inStock: { type: Boolean, default: true }
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text", subCategory: "text" });

export const ProductModel = mongoose.model<ProductDocument>("Product", productSchema);
