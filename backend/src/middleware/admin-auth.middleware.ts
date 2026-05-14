import { NextFunction, Request, Response } from "express";
import { adminAuthService } from "../services/admin-auth.service";
import { createHttpError } from "../utils/http-error";

export function requireAdminAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
  const session = adminAuthService.verify(token);

  if (!session) {
    next(createHttpError(401, "Admin authentication required."));
    return;
  }

  next();
}
