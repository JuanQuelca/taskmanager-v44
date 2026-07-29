import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "../config/env";

export interface JwtPayload {
  sub: number;
  email: string;
  iat: number;
  exp: number;
}

function base64Url(value: string): string {
  return Buffer.from(value).toString("base64url");
}

function signPart(value: string): string {
  return createHmac("sha256", env.jwtSecret).update(value).digest("base64url");
}

export function createToken(user: { id: number; email: string }): string {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64Url(JSON.stringify({
    sub: user.id,
    email: user.email,
    iat: now,
    exp: now + env.jwtExpiresInSeconds,
  } satisfies JwtPayload));
  const unsigned = `${header}.${payload}`;
  return `${unsigned}.${signPart(unsigned)}`;
}

export function verifyToken(token: string): JwtPayload {
  const [header, payload, signature] = token.split(".");
  if (!header || !payload || !signature) throw new Error("Token inválido");

  const expected = Buffer.from(signPart(`${header}.${payload}`));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    throw new Error("Firma inválida");
  }

  const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as JwtPayload;
  if (!parsed.sub || !parsed.email || !parsed.exp || parsed.exp <= Math.floor(Date.now() / 1000)) {
    throw new Error("Token vencido o inválido");
  }
  return parsed;
}
