import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import type { CreateProjectDto } from "./dto/create-project.dto";
import type { UpdateProjectDto } from "./dto/update-project.dto";

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.project.findMany({
      orderBy: { updatedAt: "desc" },
      include: { storylineSummary: true },
    });
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        characters: true,
        scenes: true,
        locations: true,
        relationships: true,
        tones: true,
        scriptFragments: true,
        assets: { orderBy: { createdAt: "desc" }, take: 50 },
        aiJobs: { orderBy: { createdAt: "desc" }, take: 25 },
        storylineSummary: true,
        driftRules: { orderBy: [{ priority: "asc" }, { createdAt: "asc" }] },
        revisionProposals: { orderBy: { createdAt: "desc" }, take: 25 },
        driftAlerts: { orderBy: { createdAt: "desc" }, take: 25 },
      },
    });
    if (!project) throw new NotFoundException("Project not found");
    return project;
  }

  async create(dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        name: dto.name,
        description: dto.description ?? "",
        genre: dto.genre,
        formatType: dto.formatType,
        tonePreset: dto.tonePreset,
        driftStrictness: dto.driftStrictness ?? "medium",
        constitutionText: dto.constitutionText,
      },
    });
  }

  async update(id: string, dto: UpdateProjectDto) {
    await this.findOne(id);
    return this.prisma.project.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.project.delete({ where: { id } });
  }
}
