import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { ScenesService } from "./scenes.service";
import type { CreateSceneDto } from "./dto/create-scene.dto";
import type { UpdateSceneDto } from "./dto/update-scene.dto";

@Controller("scenes")
export class ScenesController {
  constructor(private readonly scenes: ScenesService) {}

  @Get()
  list(@Query("projectId") projectId: string) {
    return this.scenes.findByProject(projectId);
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.scenes.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateSceneDto) {
    return this.scenes.create(dto);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateSceneDto) {
    return this.scenes.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.scenes.remove(id);
  }
}
