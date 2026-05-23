// If @prisma/client is not installed in some environments (e.g., during type-checking
// in editors), suppress the import error. The runtime should have prisma available
// when the app runs with the package installed.
// @ts-expect-error: Allow missing @prisma/client in some environments
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}