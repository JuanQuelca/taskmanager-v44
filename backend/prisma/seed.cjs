const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed...");

  const passwordHash = await bcrypt.hash("Admin12345!", 10);

  const admin = await prisma.user.upsert({
    where: {
      email: "admin@taskmanager.local",
    },

    update: {
      name: "Administrador",
      passwordHash: passwordHash,
    },

    create: {
      name: "Administrador",
      email: "admin@taskmanager.local",
      passwordHash: passwordHash,
    },
  });

  console.log(`Usuario inicial preparado: ${admin.email}`);
  console.log("Seed finalizado correctamente.");
}

main()
  .catch((error) => {
    console.error("Error al ejecutar el seed:");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });