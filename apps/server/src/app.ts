import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { productRoutes } from "./modules/products/product.routes.js";
import { orderRoutes } from "./modules/orders/order.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

// Browsers send origins without a trailing slash; normalize configured values
// so a pasted "https://example.com/" still matches.
function parseOrigins(value: string): string[] {
  return value
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

const app = express();
app.use(helmet());
const clientOrigins = parseOrigins(process.env.CLIENT_URL || "http://localhost:5173");
console.log(`CORS allowed origins: ${clientOrigins.join(", ") || "none"}`);
app.use(cors({ origin: clientOrigins.length ? clientOrigins : "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => res.status(429).json({ success: false, data: null, message: "Too many requests, try again later" })
}));

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, data: { status: "ok" }, message: "DentalBro API is healthy" });
});
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use((_req, res) => {
  res.status(404).json({ success: false, data: null, message: "Route not found" });
});
app.use(errorMiddleware);

export { app };
