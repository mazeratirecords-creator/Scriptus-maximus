"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = exports.DatabaseClient = void 0;
const client_1 = require("@prisma/client");
class DatabaseClient extends client_1.PrismaClient {
}
exports.DatabaseClient = DatabaseClient;
exports.prisma = globalThis.__canonLockPrisma__ ??
    new DatabaseClient({
        log: process.env.NODE_ENV === "development"
            ? ["warn", "error"]
            : ["error"],
    });
if (process.env.NODE_ENV !== "production") {
    globalThis.__canonLockPrisma__ = exports.prisma;
}
// Lifecycle hooks for Nest: same singleton can be used as PrismaService
exports.prisma.onModuleInit =
    async () => {
        await exports.prisma.$connect();
    };
exports.prisma.onModuleDestroy =
    async () => {
        await exports.prisma.$disconnect();
    };
