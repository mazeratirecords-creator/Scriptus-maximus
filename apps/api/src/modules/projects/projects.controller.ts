import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ProjectsService } from "./projects.service";
import type { CreateProjectDto } from "./dto/create-project.dto";
import type { UpdateProjectDto } from "./dto/update-project.dto";

@Controller("projects")
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  findAll() {
    return this.projects.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.projects.findOne(id);
  }

  @Post()
  create(@Body() body: CreateProjectDto) {
    return this.projects.create(body);
  }

  @Get(":id/export")
  export(@Param("id") id: string) {
    return this.projects.exportProject(id);
  }

  @Post("import")
  import(@Body() body: unknown) {
    return this.projects.importProject(body);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: UpdateProjectDto) {
    return this.projects.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.projects.remove(id);
  }
}
