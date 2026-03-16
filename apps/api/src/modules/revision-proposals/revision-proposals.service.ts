import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { DriftService } from "../drift/drift.service";
import type { CreateRevisionProposalDto } from "./dto/create-revision-proposal.dto";
import type { UpdateRevisionProposalStatusDto } from "./dto/update-status.dto";

@Injectable()
export class RevisionProposalsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly driftService: DriftService
  ) {}

  async findByProject(projectId: string) {
    return this.prisma.revisionProposal.findMany({
      where: { projectId },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const p = await this.prisma.revisionProposal.findUnique({
      where: { id },
    });
    if (!p) throw new NotFoundException("Revision proposal not found");
    return p;
  }

  async create(dto: CreateRevisionProposalDto) {
    const project = await this.prisma.project.findUnique({
      where: { id: dto.projectId },
      select: { driftStrictness: true },
    });
    if (!project) throw new NotFoundException("Project not found");

    const strictness = (project.driftStrictness ?? "medium") as
      | "low"
      | "medium"
      | "high"
      | "strict";

    const drift = await this.driftService.scanProposal({
      projectId: dto.projectId,
      targetType: dto.targetType,
      targetId: dto.targetId,
      currentValue: dto.currentValue ?? {},
      proposedValue: dto.proposedValue,
      strictness,
    });

    const proposal = await this.prisma.revisionProposal.create({
      data: {
        projectId: dto.projectId,
        targetType: dto.targetType,
        targetId: dto.targetId,
        instruction: dto.instruction,
        proposedValue: dto.proposedValue as object,
        diffSummary: drift.alerts.map((a) => a.message).join(" | "),
        status: drift.status === "blocked" ? "pending" : "pending",
        createdBy: dto.createdBy ?? "system",
      },
    });

    for (const alert of drift.alerts) {
      await this.prisma.driftAlert.create({
        data: {
          projectId: dto.projectId,
          targetType: dto.targetType,
          targetId: dto.targetId,
          severity: alert.severity,
          category: alert.category,
          message: alert.message,
          blocked: alert.blocked,
          resolved: false,
        },
      });
    }

    return { proposal, drift };
  }

  async updateStatus(id: string, dto: UpdateRevisionProposalStatusDto) {
    const proposal = await this.findOne(id);

    const updated = await this.prisma.revisionProposal.update({
      where: { id },
      data: { status: dto.status },
    });

    if (dto.status === "applied") {
      const value = proposal.proposedValue as Record<string, unknown>;
      if (proposal.targetType === "character") {
        await this.prisma.character.update({
          where: { id: proposal.targetId },
          data: {
            name: value.name as string,
            fullName: value.fullName as string | undefined,
            roleType: value.roleType as string | undefined,
            speechTone: value.speechTone as string | undefined,
            primaryMotivation: value.primaryMotivation as string | undefined,
            internalConflict: value.internalConflict as string | undefined,
            externalConflict: value.externalConflict as string | undefined,
            nonNegotiableCanonRules: value.nonNegotiableCanonRules as
              | string
              | undefined,
            cinematicDescription: value.cinematicDescription as
              | string
              | undefined,
            promptSource: value.promptSource as string | undefined,
          },
        });
      }
      if (proposal.targetType === "scene") {
        await this.prisma.scene.update({
          where: { id: proposal.targetId },
          data: {
            sceneNumber: value.sceneNumber as number,
            title: value.title as string,
            purpose: value.purpose as string | undefined,
            notes: value.notes as string | undefined,
            coreBeats: value.coreBeats as string | undefined,
            locationId: value.locationId as string | undefined,
          },
        });
      }
      if (proposal.targetType === "project") {
        await this.prisma.project.update({
          where: { id: proposal.targetId },
          data: {
            name: value.name as string,
            description: value.description as string | undefined,
            genre: value.genre as string | undefined,
            constitutionText: value.constitutionText as string | undefined,
          },
        });
      }
    }

    return updated;
  }
}
