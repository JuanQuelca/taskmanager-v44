import type { NextFunction, Request, Response } from "express";
import { taskService } from "../services/task.service";
import { AppError } from "../utils/appError";

function parseId(value: string | string[]): number {
  if (Array.isArray(value)) throw new AppError("ID de tarea inválido");
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw new AppError("ID de tarea inválido");
  return id;
}

export const taskController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      res.json(await taskService.list());
    } catch (error) {
      next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const text = typeof req.body.text === "string" ? req.body.text.trim() : "";
      if (!text) throw new AppError("El texto de la tarea es obligatorio");
      if (text.length > 255) throw new AppError("La tarea no puede superar 255 caracteres");

      res.status(201).json(await taskService.create(text));
    } catch (error) {
      next(error);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseId(req.params.id);
      const { text, completed } = req.body;

      if (text === undefined && completed === undefined) {
        throw new AppError("Debe enviar text o completed");
      }
      if (text !== undefined && (typeof text !== "string" || !text.trim())) {
        throw new AppError("El texto de la tarea no puede estar vacío");
      }
      if (text?.length > 255) throw new AppError("La tarea no puede superar 255 caracteres");
      if (completed !== undefined && typeof completed !== "boolean") {
        throw new AppError("completed debe ser booleano");
      }

      res.json(await taskService.update(id, { text, completed }));
    } catch (error) {
      next(error);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await taskService.remove(parseId(req.params.id));
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  },
};
