import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class ScriptFragmentsService {
  constructor(private readonly prisma: PrismaService) {}

  findByProject(projectId: string) {
    return this.prisma.scriptFragment.findMany({
      where: { projectId },
      orderBy: { updatedAt: "desc" },
    });
  }

  async findOne(id: string) {
    const frag = await this.prisma.scriptFragment.findUnique({ where: { id } });
    if (!frag) throw new NotFoundException("Script fragment not found");
    return frag;
  }

  create(data: {
    projectId: string;
    sceneId?: string;
    fragmentType: string;
    fragmentContent: string;
    source?: string;
  }) {
    return this.prisma.scriptFragment.create({
      data: {
        projectId: data.projectId,
        sceneId: data.sceneId,
        fragmentType: data.fragmentType,
        fragmentContent: data.fragmentContent,
        source: data.source ?? "manual",
      },
    });
  }

  async update(id: string, data: Record<string, unknown>) {
    await this.findOne(id);
    return this.prisma.scriptFragment.update({
      where: { id },
      data: data as Record<string, unknown>,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.scriptFragment.delete({ where: { id } });
  }
}
