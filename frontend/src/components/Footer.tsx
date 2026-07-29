import type { Task } from "../types/task";

interface Props {
  tasks: Task[];
}

export default function Footer({ tasks }: Props) {
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <div className="footer">
      {completed} de {tasks.length}  tareas completadas
    </div>
  );
}