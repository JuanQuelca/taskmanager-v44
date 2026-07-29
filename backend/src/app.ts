import cors from "cors";
import express from "express";
import { env } from "./config/env";
import { authMiddleware } from "./middlewares/auth.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";
import { authRouter } from "./routes/auth.routes";
import { taskRouter } from "./routes/task.routes";

export const app = express();
app.use(cors({ origin: env.frontendUrl }));
app.use(express.json());

app.get("/", (_req, res) => res.json({
  name: "Administración de Tareas JCQ API",
  status: "ok",
  endpoints: ["/api/health", "/api/auth/register", "/api/auth/login", "/api/auth/me", "/api/tasks"],
}));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "task-manager-jcq-backend" }));
app.use("/api/auth", authRouter);
app.use("/api/tasks", authMiddleware, taskRouter);
app.use(errorMiddleware);
