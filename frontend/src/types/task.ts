export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export interface CreateTaskInput {
  text: string;
}

export interface UpdateTaskInput {
  text?: string;
  completed?: boolean;
}
