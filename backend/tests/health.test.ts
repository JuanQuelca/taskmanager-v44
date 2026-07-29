import request from "supertest";
import { describe, expect, it } from "vitest";

import { app } from "../src/app";

describe("GET /", () => {
  it("responde que la API está disponible", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      name: "Administración de Tareas JCQ API",
      status: "ok",
      endpoints: [
        "/api/health",
        "/api/auth/register",
        "/api/auth/login",
        "/api/auth/me",
        "/api/tasks",
      ],
    });
  });
});