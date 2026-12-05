import type { Request, Response, NextFunction } from "express";
import type { IApiResponse, IOrder, IOrderInput } from "@dentalbro/shared";
import { OrderInputError, createGuestOrder } from "./order.service.js";

export async function postOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      res.status(400).json({ success: false, data: null, message: "Request body must be a JSON object" });
      return;
    }
    const order = await createGuestOrder(req.body as IOrderInput);
    const data: IOrder = {
      _id: order._id.toString(),
      items: order.items.map((item) => ({ product: item.product.toString(), quantity: item.quantity })),
      studentName: order.studentName,
      phone: order.phone,
      college: order.college,
      academicYear: order.academicYear,
      deliveryNotes: order.deliveryNotes,
      totalAmount: order.totalAmount,
      status: order.status,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString()
    };
    const response: IApiResponse<IOrder> = { success: true, data, message: "Order placed successfully" };
    res.status(201).json(response);
  } catch (error) {
    if (error instanceof OrderInputError) {
      res.status(400).json({ success: false, data: null, message: error.message });
      return;
    }
    next(error);
  }
}
