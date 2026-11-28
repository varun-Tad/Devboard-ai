import type { Request, Response, NextFunction } from "express";

import { AppError } from "../utils/AppError.js";

export function notFound(req: Request, res: Response, next: NextFunction) {
  next(new AppError("Route not found", 404));
}
