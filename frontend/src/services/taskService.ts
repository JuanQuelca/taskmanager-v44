import type { CreateTaskInput, Task, UpdateTaskInput } from "../types/task";
import { apiRequest } from "./apiClient";

export const taskService = {
  getAll: () => apiRequest<Task[]>("/tasks"),
  create: (input: CreateTaskInput) =>
    apiRequest<Task>("/tasks", { method: "POST", body: JSON.stringify(input) }),
  update: (id: number, input: UpdateTaskInput) =>
    apiRequest<Task>(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(input) }),
  remove: (id: number) => apiRequest<void>(`/tasks/${id}`, { method: "DELETE" }),
};
