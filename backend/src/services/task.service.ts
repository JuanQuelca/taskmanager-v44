import { prisma } from "../config/prisma";
import { AppError } from "../utils/appError";

interface UpdateTaskInput {
  text?: string;
  completed?: boolean;
}

export const taskService = {
  list() {
    return prisma.task.findMany({ orderBy: { id: "desc" } });
  },

  create(text: string) {
    return prisma.task.create({ data: { text: text.trim() } });
  },

  async update(id: number, input: UpdateTaskInput) {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) throw new AppError("La tarea no existe", 404);

    return prisma.task.update({
      where: { id },
      data: {
        ...(input.text !== undefined && { text: input.text.trim() }),
        ...(input.completed !== undefined && { completed: input.completed }),
      },
    });
  },

  async remove(id: number) {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) throw new AppError("La tarea no existe", 404);
    await prisma.task.delete({ where: { id } });
  },
};
