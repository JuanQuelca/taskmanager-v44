import "dotenv/config";

const port = Number(process.env.PORT ?? 3000);
if (Number.isNaN(port)) throw new Error("PORT debe ser un número válido");

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error("JWT_SECRET es obligatorio y debe tener al menos 32 caracteres");
}

export const env = {
  port,
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:5173",
  jwtSecret,
  jwtExpiresInSeconds: 60 * 60 * 8,
};
