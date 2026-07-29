import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";
import { verifyToken } from "../utils/jwt";

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  try {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith("Bearer ")) {
      throw new AppError("Debe iniciar sesión para acceder", 401);
    }
    const payload = verifyToken(authorization.slice(7));
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch (error) {
    next(error instanceof AppError ? error : new AppError("Sesión inválida o vencida", 401));
  }
}
