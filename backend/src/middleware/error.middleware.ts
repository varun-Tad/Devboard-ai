import type { Request, Response, NextFunction } from "express";

import { AppError } from "../utils/AppError.js";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  if (err instanceof Error && "type" in err) {
    if (err.type === "entity.too.large") {
      return res.status(413).json({
        status: "error",
        message: "Request body is too large",
      });
    }

    if (err.type === "entity.parse.failed") {
      return res.status(400).json({
        status: "error",
        message: "Invalid JSON request body",
      });
    }
  }

  console.error("Unexpected server error:", {
    name: err instanceof Error ? err.name : "UnknownError",
    method: req.method,
  });

  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}
