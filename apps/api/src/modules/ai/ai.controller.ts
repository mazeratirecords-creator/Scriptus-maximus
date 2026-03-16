import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { AiService } from "./ai.service";

@Controller("ai")
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post("suggest")
  async suggest(
    @Body() body: { prompt: string; projectContext?: string }
  ) {
    return this.ai.suggest(body);
  }

  @Post("jobs")
  async createJob(
    @Body()
    body: {
      projectId: string;
      kind: string;
      payload: Record<string, unknown>;
    }
  ) {
    return this.ai.createJob(body);
  }

  @Get("jobs/:id")
  getJob(@Param("id") id: string) {
    return this.ai.getJob(id);
  }

  @Get("jobs")
  listJobs(@Query("projectId") projectId: string) {
    return this.ai.listJobs(projectId);
  }

  @Get("status")
  status() {
    return { ok: true, message: "AI module loaded" };
  }
}
