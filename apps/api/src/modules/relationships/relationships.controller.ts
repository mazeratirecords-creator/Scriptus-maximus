import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { RelationshipsService } from "./relationships.service";

@Controller("relationships")
export class RelationshipsController {
  constructor(private readonly service: RelationshipsService) {}

  @Get()
  list(@Query("projectId") projectId: string) {
    return this.service.findByProject(projectId);
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.service.create(body as Parameters<RelationshipsService["create"]>[0]);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.service.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.service.remove(id);
  }
}
