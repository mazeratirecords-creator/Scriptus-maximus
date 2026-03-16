import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class RelationshipsService {
  constructor(private readonly prisma: PrismaService) {}

  findByProject(projectId: string) {
    return this.prisma.relationship.findMany({
      where: { projectId },
      orderBy: { updatedAt: "desc" },
    });
  }

  async findOne(id: string) {
    const rel = await this.prisma.relationship.findUnique({ where: { id } });
    if (!rel) throw new NotFoundException("Relationship not found");
    return rel;
  }

  create(data: {
    projectId: string;
    fromCharacterId: string;
    toCharacterId: string;
    [k: string]: unknown;
  }) {
    return this.prisma.relationship.create({
      data: {
        projectId: data.projectId,
        fromCharacterId: data.fromCharacterId,
        toCharacterId: data.toCharacterId,
        nature: data.nature as string | undefined,
        hiddenPressure: data.hiddenPressure as string | undefined,
        trust: data.trust as number | undefined,
        conflict: data.conflict as number | undefined,
        loyalty: data.loyalty as number | undefined,
        humorDynamic: data.humorDynamic as number | undefined,
        notes: data.notes as string | undefined,
      },
    });
  }

  async update(id: string, data: Record<string, unknown>) {
    await this.findOne(id);
    return this.prisma.relationship.update({
      where: { id },
      data: data as Record<string, unknown>,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.relationship.delete({ where: { id } });
  }
}
