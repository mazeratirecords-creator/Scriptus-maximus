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
import { CharactersService } from "./characters.service";
import type { CreateCharacterDto } from "./dto/create-character.dto";
import type { UpdateCharacterDto } from "./dto/update-character.dto";

@Controller("characters")
export class CharactersController {
  constructor(private readonly characters: CharactersService) {}

  @Get()
  list(@Query("projectId") projectId: string) {
    return this.characters.findByProject(projectId);
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.characters.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateCharacterDto) {
    return this.characters.create(dto);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateCharacterDto) {
    return this.characters.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.characters.remove(id);
  }
}
