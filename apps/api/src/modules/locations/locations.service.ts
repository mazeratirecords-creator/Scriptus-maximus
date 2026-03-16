import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class LocationsService {
  constructor(private readonly prisma: PrismaService) {}

  findByProject(projectId: string) {
    return this.prisma.location.findMany({
      where: { projectId },
      orderBy: { updatedAt: "desc" },
    });
  }

  async findOne(id: string) {
    const loc = await this.prisma.location.findUnique({ where: { id } });
    if (!loc) throw new NotFoundException("Location not found");
    return loc;
  }

  create(data: { projectId: string; name: string; [k: string]: unknown }) {
    return this.prisma.location.create({
      data: {
        projectId: data.projectId,
        name: data.name,
        addressRegion: data.addressRegion as string | undefined,
        visualDescription: data.visualDescription as string | undefined,
        storyFunction: data.storyFunction as string | undefined,
        atmosphere: data.atmosphere as string | undefined,
        nonNegotiableDetails: data.nonNegotiableDetails as string | undefined,
        notes: data.notes as string | undefined,
      },
    });
  }

  async update(id: string, data: Record<string, unknown>) {
    await this.findOne(id);
    return this.prisma.location.update({
      where: { id },
      data: data as Record<string, unknown>,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.location.delete({ where: { id } });
  }
}
