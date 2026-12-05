import { Router } from "express";
import { postOrder } from "./order.controller.js";

const orderRoutes = Router();
orderRoutes.post("/", postOrder);

export { orderRoutes };
