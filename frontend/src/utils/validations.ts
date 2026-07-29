export interface TaskValidationData {
  completed: boolean;
}

/**
 * Comprueba que un correo tenga un formato básico válido.
 */
export function isValidEmail(email: string): boolean {
  const normalizedEmail = email.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(normalizedEmail);
}

/**
 * Cuenta las tareas que todavía no fueron completadas.
 */
export function countPendingTasks(tasks: TaskValidationData[]): number {
  return tasks.filter((task) => !task.completed).length;
}

/**
 * Comprueba que el título de una tarea tenga contenido real.
 */
export function isValidTaskTitle(title: string): boolean {
  return title.trim().length > 0;
}