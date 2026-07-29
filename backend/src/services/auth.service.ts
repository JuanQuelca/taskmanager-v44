import { prisma } from "../config/prisma";
import { AppError } from "../utils/appError";
import { createToken } from "../utils/jwt";
import { hashPassword, verifyPassword } from "../utils/password";

interface RegisterInput { name: string; email: string; password: string; }
interface LoginInput { email: string; password: string; }

function publicUser(user: { id: number; name: string; email: string; createdAt: Date }) {
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
}

export const authService = {
  async register(input: RegisterInput) {
    const email = input.email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new AppError("El correo electrónico ya está registrado", 409);

    const user = await prisma.user.create({
      data: {
        name: input.name.trim(),
        email,
        passwordHash: await hashPassword(input.password),
      },
    });

    return { user: publicUser(user), token: createToken(user) };
  },

  async login(input: LoginInput) {
    const email = input.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(input.password, user.passwordHash))) {
      throw new AppError("Correo electrónico o contraseña incorrectos", 401);
    }
    return { user: publicUser(user), token: createToken(user) };
  },

  async profile(userId: number) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new AppError("Usuario no encontrado", 404);
    return publicUser(user);
  },
};
