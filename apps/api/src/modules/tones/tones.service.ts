import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class TonesService {
  constructor(private readonly prisma: PrismaService) {}

  findByProject(projectId: string) {
    return this.prisma.tone.findMany({
      where: { projectId },
      orderBy: { updatedAt: "desc" },
    });
  }

  async findOne(id: string) {
    const tone = await this.prisma.tone.findUnique({ where: { id } });
    if (!tone) throw new NotFoundException("Tone not found");
    return tone;
  }

  create(data: { projectId: string; toneName: string; [k: string]: unknown }) {
    return this.prisma.tone.create({
      data: {
        projectId: data.projectId,
        toneName: data.toneName,
        toneDescription: data.toneDescription as string | undefined,
        humorWeight: data.humorWeight as number | undefined,
        threatWeight: data.threatWeight as number | undefined,
        emotionalWeight: data.emotionalWeight as number | undefined,
        realismWeight: data.realismWeight as number | undefined,
        languageNotes: data.languageNotes as string | undefined,
        nonNegotiableToneRule: data.nonNegotiableToneRule as string | undefined,
      },
    });
  }

  async update(id: string, data: Record<string, unknown>) {
    await this.findOne(id);
    return this.prisma.tone.update({
      where: { id },
      data: data as Record<string, unknown>,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.tone.delete({ where: { id } });
  }
}
