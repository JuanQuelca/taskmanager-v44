import type { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service";
import { AppError } from "../utils/appError";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(value: unknown): string {
  const email = typeof value === "string" ? value.trim() : "";
  if (!emailPattern.test(email)) throw new AppError("Ingrese un correo electrónico válido");
  return email;
}

function validatePassword(value: unknown): string {
  const password = typeof value === "string" ? value : "";
  if (password.length < 8) throw new AppError("La contraseña debe tener al menos 8 caracteres");
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    throw new AppError("La contraseña debe incluir letras y números");
  }
  return password;
}

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
      if (name.length < 2 || name.length > 100) {
        throw new AppError("El nombre debe tener entre 2 y 100 caracteres");
      }
      const result = await authService.register({
        name,
        email: validateEmail(req.body.email),
        password: validatePassword(req.body.password),
      });
      res.status(201).json(result);
    } catch (error) { next(error); }
  },

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.login({
        email: validateEmail(req.body.email),
        password: typeof req.body.password === "string" ? req.body.password : "",
      });
      res.json(result);
    } catch (error) { next(error); }
  },

  async profile(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) throw new AppError("No autorizado", 401);
      res.json(await authService.profile(req.user.id));
    } catch (error) { next(error); }
  },
};
