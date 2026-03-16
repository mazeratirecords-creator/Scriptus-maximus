import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import type { CreateSceneDto } from "./dto/create-scene.dto";
import type { UpdateSceneDto } from "./dto/update-scene.dto";

@Injectable()
export class ScenesService {
  constructor(private readonly prisma: PrismaService) {}

  async findByProject(projectId: string) {
    return this.prisma.scene.findMany({
      where: { projectId },
      orderBy: { sceneNumber: "asc" },
    });
  }

  async findOne(id: string) {
    const scene = await this.prisma.scene.findUnique({ where: { id } });
    if (!scene) throw new NotFoundException("Scene not found");
    return scene;
  }

  async create(dto: CreateSceneDto) {
    return this.prisma.scene.create({
      data: {
        projectId: dto.projectId,
        sceneNumber: dto.sceneNumber,
        title: dto.title,
        purpose: dto.purpose,
        notes: dto.notes,
        coreBeats: dto.coreBeats,
        locationId: dto.locationId,
      },
    });
  }

  async update(id: string, dto: UpdateSceneDto) {
    await this.findOne(id);
    return this.prisma.scene.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.scene.delete({ where: { id } });
  }
}
