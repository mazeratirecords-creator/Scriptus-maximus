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
import { DriftRulesService } from "./drift-rules.service";
import type { CreateDriftRuleDto } from "./dto/create-drift-rule.dto";
import type { UpdateDriftRuleDto } from "./dto/update-drift-rule.dto";

@Controller("drift-rules")
export class DriftRulesController {
  constructor(private readonly service: DriftRulesService) {}

  @Get()
  list(@Query("projectId") projectId: string) {
    return this.service.findByProject(projectId);
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateDriftRuleDto) {
    return this.service.create(dto);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateDriftRuleDto) {
    return this.service.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.service.remove(id);
  }
}
