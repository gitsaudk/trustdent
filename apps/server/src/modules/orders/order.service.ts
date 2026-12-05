import { ACADEMIC_YEARS, type IOrderInput } from "@dentalbro/shared";
import { OrderModel, type OrderDocument } from "./order.model.js";
import { ProductModel } from "../products/product.model.js";

export class OrderInputError extends Error {}

export async function createGuestOrder(input: IOrderInput): Promise<OrderDocument> {
  if (!input || typeof input !== "object" || !Array.isArray(input.items) || input.items.length === 0) {
    throw new OrderInputError("Add at least one product to the order");
  }
  if (
    typeof input.studentName !== "string" || !input.studentName.trim() ||
    typeof input.phone !== "string" || !input.phone.trim() ||
    typeof input.college !== "string" || !input.college.trim() ||
    typeof input.academicYear !== "string"
  ) {
    throw new OrderInputError("Name, phone, college and academic year are required");
  }
  if (!ACADEMIC_YEARS.some((year) => year === input.academicYear)) {
    throw new OrderInputError("Academic year is invalid");
  }
  for (const item of input.items) {
    if (!item || typeof item.product !== "string" || !item.product || !Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new OrderInputError("Each item must have a product ID and positive whole-number quantity");
    }
  }
  if (input.deliveryNotes !== undefined && typeof input.deliveryNotes !== "string") {
    throw new OrderInputError("Delivery notes must be text");
  }

  const ids = [...new Set(input.items.map((item) => item.product))];
  const products = await ProductModel.find({ _id: { $in: ids } }).lean();
  const productById = new Map(products.map((product) => [product._id.toString(), product]));

  const items = input.items.map((item) => {
    const product = productById.get(item.product);
    if (!product) throw new OrderInputError("One or more products no longer exist");
    if (!product.inStock) throw new OrderInputError(`${product.name} is currently out of stock`);
    return { product: product._id, name: product.name, price: product.price, quantity: item.quantity };
  });

  const totalAmount = items.reduce((total, item) => total + item.price * item.quantity, 0);
  return OrderModel.create({
    items,
    studentName: input.studentName.trim(),
    phone: input.phone.trim(),
    college: input.college.trim(),
    academicYear: input.academicYear,
    deliveryNotes: input.deliveryNotes?.trim() ?? "",
    totalAmount
  });
}
