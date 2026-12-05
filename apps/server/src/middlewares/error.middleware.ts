import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";

export const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof SyntaxError) {
    res.status(400).json({ success: false, data: null, message: "Request body contains invalid JSON" });
    return;
  }
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    res.status(400).json({ success: false, data: null, message: error.message });
    return;
  }
  console.error(error);
  res.status(500).json({ success: false, data: null, message: "Internal server error" });
};
