import { useState, type FormEvent } from "react";

type Mode = "login" | "register";
interface Props {
  mode: Mode;
  loading: boolean;
  error: string;
  onSubmit: (data: { name: string; email: string; password: string }) => Promise<void>;
  onChangeMode: () => void;
}

export default function AuthForm({ mode, loading, error, onSubmit, onChangeMode }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    await onSubmit({ name: name.trim(), email: email.trim(), password });
  }

  const registering = mode === "register";
  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Administración de Tareas JCQ</h1>
        <h2>{registering ? "Crear cuenta" : "Iniciar sesión"}</h2>
        <form onSubmit={submit} className="auth-form">
          {registering && (
            <label>Nombre
              <input value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={100} required autoComplete="name" />
            </label>
          )}
          <label>Correo electrónico
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          <label>Contraseña
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required autoComplete={registering ? "new-password" : "current-password"} />
          </label>
          {registering && <small>Debe tener al menos 8 caracteres, incluyendo letras y números.</small>}
          {error && <div className="error-message">{error}</div>}
          <button type="submit" disabled={loading}>{loading ? "Procesando..." : registering ? "Registrarse" : "Ingresar"}</button>
        </form>
        <button type="button" className="link-button" onClick={onChangeMode}>
          {registering ? "Ya tengo una cuenta" : "Crear una cuenta nueva"}
        </button>
      </section>
    </main>
  );
}
