import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import type { CreateDriftRuleDto } from "./dto/create-drift-rule.dto";
import type { UpdateDriftRuleDto } from "./dto/update-drift-rule.dto";

@Injectable()
export class DriftRulesService {
  constructor(private readonly prisma: PrismaService) {}

  async findByProject(projectId: string) {
    return this.prisma.driftRule.findMany({
      where: { projectId },
      orderBy: [{ priority: "asc" }, { createdAt: "asc" }],
    });
  }

  async findOne(id: string) {
    const rule = await this.prisma.driftRule.findUnique({ where: { id } });
    if (!rule) throw new NotFoundException("Drift rule not found");
    return rule;
  }

  async create(dto: CreateDriftRuleDto) {
    return this.prisma.driftRule.create({
      data: {
        projectId: dto.projectId,
        scope: dto.scope,
        ruleText: dto.ruleText,
        enabled: dto.enabled ?? true,
        priority: dto.priority ?? 100,
      },
    });
  }

  async update(id: string, dto: UpdateDriftRuleDto) {
    await this.findOne(id);
    return this.prisma.driftRule.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.driftRule.delete({ where: { id } });
  }
}
