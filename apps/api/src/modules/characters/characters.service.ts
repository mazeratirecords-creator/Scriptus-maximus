import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import type { CreateCharacterDto } from "./dto/create-character.dto";
import type { UpdateCharacterDto } from "./dto/update-character.dto";

@Injectable()
export class CharactersService {
  constructor(private readonly prisma: PrismaService) {}

  async findByProject(projectId: string) {
    return this.prisma.character.findMany({
      where: { projectId },
      orderBy: { updatedAt: "desc" },
    });
  }

  async findOne(id: string) {
    const character = await this.prisma.character.findUnique({
      where: { id },
    });
    if (!character) throw new NotFoundException("Character not found");
    return character;
  }

  async create(dto: CreateCharacterDto) {
    return this.prisma.character.create({
      data: {
        projectId: dto.projectId,
        name: dto.name,
        fullName: dto.fullName,
        roleType: dto.roleType,
        cinematicDescription: dto.cinematicDescription,
        promptSource: dto.promptSource,
        speechTone: dto.speechTone,
        primaryMotivation: dto.primaryMotivation,
        internalConflict: dto.internalConflict,
        externalConflict: dto.externalConflict,
        nonNegotiableCanonRules: dto.nonNegotiableCanonRules,
        aliases: dto.aliases ?? [],
      },
    });
  }

  async update(id: string, dto: UpdateCharacterDto) {
    await this.findOne(id);
    return this.prisma.character.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.character.delete({ where: { id } });
  }
}
