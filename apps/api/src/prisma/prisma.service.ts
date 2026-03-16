import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { DatabaseClient, prisma } from "@canon-lock/database";

@Injectable()
export class PrismaService extends DatabaseClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super();
    return prisma as unknown as PrismaService;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
