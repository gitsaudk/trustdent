import mongoose, { Schema, type Document } from "mongoose";
import { ACADEMIC_YEARS, type AcademicYear } from "@dentalbro/shared";

interface OrderItem {
  product: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderDocument extends Document {
  items: OrderItem[];
  studentName: string;
  phone: string;
  college: string;
  academicYear: AcademicYear;
  deliveryNotes?: string;
  totalAmount: number;
  status: "pending" | "confirmed" | "dispatched" | "delivered" | "cancelled";
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<OrderDocument>(
  {
    items: [{
      product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
      name: { type: String, required: true },
      price: { type: Number, required: true, min: 0 },
      quantity: { type: Number, required: true, min: 1 }
    }],
    studentName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    college: { type: String, required: true, trim: true },
    academicYear: { type: String, enum: ACADEMIC_YEARS, required: true },
    deliveryNotes: { type: String, trim: true, default: "" },
    totalAmount: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["pending", "confirmed", "dispatched", "delivered", "cancelled"], default: "pending" }
  },
  { timestamps: true }
);

export const OrderModel = mongoose.model<OrderDocument>("Order", orderSchema);
