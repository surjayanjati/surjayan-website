import { NextFunction, Request, Response } from "express";

export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).json({
    message: "Route not found"
  });
}

export function errorHandler(
  error: Error & { statusCode?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const statusCode = error.statusCode ??
    (error.message === "Please enter your name." ||
    error.message === "Please enter a valid email address." ||
    error.message === "Please enter a message with at least 10 characters."
      ? 400
      : 500);

  res.status(statusCode).json({
    message: error.message || "Internal server error"
  });
}
