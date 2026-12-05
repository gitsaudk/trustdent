export const PRODUCT_CATEGORIES = ["instruments", "typodonts", "books", "deals"] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const ACADEMIC_YEARS = ["1st-year", "2nd-year", "3rd-year", "4th-year", "all"] as const;
export type AcademicYear = (typeof ACADEMIC_YEARS)[number];

export interface IProduct {
  _id?: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  year: AcademicYear;
  subCategory?: string;
  imageUrl: string;
  inStock: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IProductQuery {
  year?: AcademicYear;
  category?: ProductCategory;
  subCategory?: string;
  search?: string;
}

export interface ICartItem {
  product: string;
  quantity: number;
}
