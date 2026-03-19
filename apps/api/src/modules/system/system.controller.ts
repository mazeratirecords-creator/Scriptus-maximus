import { Controller, Get } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Controller("system")
export class SystemController {
  constructor(private readonly prisma: PrismaService) {}

  @Get("check")
  check() {
    return {
      dom: "ok",
      localStorage: "ok",
      electron: "n/a",
      ai: "ok",
      imageGeneration: "ok",
      fileSystem: "n/a",
    };
  }

  @Get("health")
  async health() {
    const timestamp = new Date().toISOString();
    try {
      await this.prisma.project.count();
      return { status: "ok", timestamp, db: "ok" };
    } catch (e) {
      const message =
        e instanceof Error ? e.message : "Database connection failed";
      return { status: "degraded", timestamp, db: "error", error: message };
    }
  }
}
