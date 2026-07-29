import { useCallback, useEffect, useState } from "react";
import AuthForm from "./components/auth/AuthForm";
import EmptyState from "./components/EmptyState";
import Footer from "./components/Footer";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import { authService } from "./services/authService";
import { authStorage } from "./services/authStorage";
import { taskService } from "./services/taskService";
import type { User } from "./types/auth";
import type { Task } from "./types/task";
import "./index.css";

export default function App() {
  const [user, setUser] = useState<User | null>(() => authStorage.getUser());
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const logout = useCallback(() => {
    authStorage.clear(); setUser(null); setTasks([]); setError(""); setLoading(false);
  }, []);

  const loadTasks = useCallback(async () => {
    try { setError(""); setLoading(true); setTasks(await taskService.getAll()); }
    catch (err) {
      setError(err instanceof Error ? err.message : "No se pudieron cargar las tareas");
      if (!authStorage.getToken()) logout();
    } finally { setLoading(false); }
  }, [logout]);

  useEffect(() => {
    if (!authStorage.getToken()) { setUser(null); setLoading(false); return; }
    authService.profile().then(setUser).then(loadTasks).catch(logout);
  }, [loadTasks, logout]);

  async function handleAuth(data: { name: string; email: string; password: string }) {
    try {
      setAuthLoading(true); setAuthError("");
      const result = authMode === "register" ? await authService.register(data) : await authService.login(data);
      authStorage.save(result.token, result.user); setUser(result.user); await loadTasks();
    } catch (err) { setAuthError(err instanceof Error ? err.message : "No se pudo completar la autenticación"); }
    finally { setAuthLoading(false); }
  }

  if (!user) return <AuthForm mode={authMode} loading={authLoading} error={authError} onSubmit={handleAuth} onChangeMode={() => { setAuthError(""); setAuthMode((m) => m === "login" ? "register" : "login"); }} />;

  const addTask = async (text: string) => { try { const created = await taskService.create({ text }); setTasks((c) => [created, ...c]); } catch (err) { setError(err instanceof Error ? err.message : "No se pudo agregar la tarea"); } };
  const deleteTask = async (id: number) => { try { await taskService.remove(id); setTasks((c) => c.filter((t) => t.id !== id)); } catch (err) { setError(err instanceof Error ? err.message : "No se pudo eliminar la tarea"); } };
  const toggleTask = async (id: number) => { const task = tasks.find((t) => t.id === id); if (!task) return; try { const updated = await taskService.update(id, { completed: !task.completed }); setTasks((c) => c.map((t) => t.id === id ? updated : t)); } catch (err) { setError(err instanceof Error ? err.message : "No se pudo actualizar la tarea"); } };
  const editTask = async (id: number, text: string) => { try { const updated = await taskService.update(id, { text }); setTasks((c) => c.map((t) => t.id === id ? updated : t)); } catch (err) { setError(err instanceof Error ? err.message : "No se pudo editar la tarea"); } };

  return <main className="app"><section className="card">
    <div className="session-bar"><span>Hola, <strong>{user.name}</strong></span><button onClick={logout}>Cerrar sesión</button></div>
    <Header /><TaskInput onAdd={addTask} />
    {error && <div className="error-message">{error}</div>}
    {loading ? <div className="EmptyState">Cargando tareas...</div> : tasks.length === 0 ? <EmptyState /> : <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} onEdit={editTask} />}
    <Footer tasks={tasks} />
  </section></main>;
}
