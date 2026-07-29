export interface TaskValidationData {
  completed: boolean;
}

export function isValidEmail(email: string): boolean {
  const normalizedEmail = email.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(normalizedEmail);
}

export function countPendingTasks(
  tasks: TaskValidationData[],
): number {
  return tasks.filter((task) => !task.completed).length;
}

export function isValidTaskTitle(title: string): boolean {
  return title.trim().length > 0;
}