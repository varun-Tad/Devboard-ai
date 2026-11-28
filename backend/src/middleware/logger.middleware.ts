import type { Request, Response, NextFunction } from "express";

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now(); // we record the time at which the request reaches our middleware

  // okays so this callback function is called after the backend finishes sending the response.
  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log(`${req.method} ${req.path} ${res.statusCode} - ${duration}ms`);
  });

  next();
}
