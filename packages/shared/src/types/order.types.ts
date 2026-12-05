import type { AcademicYear, ICartItem } from "./product.types.js";

export interface IOrderInput {
  items: ICartItem[];
  studentName: string;
  phone: string;
  college: string;
  academicYear: AcademicYear;
  deliveryNotes?: string;
}

export interface IOrder extends IOrderInput {
  _id: string;
  totalAmount: number;
  status: "pending" | "confirmed" | "dispatched" | "delivered" | "cancelled";
  createdAt: string;
  updatedAt: string;
}

export interface IApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}
