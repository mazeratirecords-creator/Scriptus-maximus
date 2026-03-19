import { PrismaClient } from "@prisma/client";
declare global {
    var __canonLockPrisma__: PrismaClient | undefined;
}
export declare class DatabaseClient extends PrismaClient {
}
export declare const prisma: PrismaClient<import(".prisma/client").Prisma.PrismaClientOptions, never, import("@prisma/client/runtime/library").DefaultArgs>;
export type { Prisma, PrismaClient } from "@prisma/client";
//# sourceMappingURL=index.d.ts.map