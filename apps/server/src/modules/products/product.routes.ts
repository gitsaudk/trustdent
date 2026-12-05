import { Router } from "express";
import { getProductById, getProducts } from "./product.controller.js";

const productRoutes = Router();
productRoutes.get("/", getProducts);
productRoutes.get("/:id", getProductById);

export { productRoutes };
