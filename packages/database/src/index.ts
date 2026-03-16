import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var __canonLockPrisma__: PrismaClient | undefined;
}

export class DatabaseClient extends PrismaClient {}

export const prisma =
  globalThis.__canonLockPrisma__ ??
  new DatabaseClient({
    log:
      process.env.NODE_ENV === "development"
        ? (["warn", "error"] as const)
        : (["error"] as const),
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__canonLockPrisma__ = prisma;
}

// Lifecycle hooks for Nest: same singleton can be used as PrismaService
(prisma as unknown as { onModuleInit?: () => Promise<void> }).onModuleInit =
  async () => {
    await prisma.$connect();
  };
(prisma as unknown as { onModuleDestroy?: () => Promise<void> }).onModuleDestroy =
  async () => {
    await prisma.$disconnect();
  };

export type { Prisma, PrismaClient } from "@prisma/client";
