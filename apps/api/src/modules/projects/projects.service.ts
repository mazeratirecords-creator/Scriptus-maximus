import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import type { CreateProjectDto } from "./dto/create-project.dto";
import type { UpdateProjectDto } from "./dto/update-project.dto";

export interface ProjectExportPayloadV1 {
  version: 1;
  exportedAt: string; // ISO timestamp
  project: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isExportPayloadV1(payload: unknown): payload is ProjectExportPayloadV1 {
  if (!isRecord(payload)) return false;
  if (payload["version"] !== 1) return false;
  if (typeof payload["exportedAt"] !== "string") return false;
  if (!("project" in payload)) return false;
  if (!isRecord(payload["project"])) return false;
  return true;
}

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
        artworkAsset: true,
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

  /**
   * Export a project and all related entities as a single JSON payload.
   */
  async exportProject(id: string) {
    const project = await this.findOne(id);
    const payload: ProjectExportPayloadV1 = {
      version: 1,
      exportedAt: new Date().toISOString(),
      project,
    };
    return payload;
  }

  /**
   * Import a project payload previously produced by `exportProject`.
   * This is intentionally conservative; if the shape is not recognised,
   * it will throw rather than attempting a partial import.
   */
  async importProject(payload: unknown) {
    if (!isRecord(payload)) {
      throw new BadRequestException("Invalid payload structure: expected JSON object.");
    }

    const version = payload["version"];
    if (version !== 1) {
      throw new BadRequestException(
        `Unsupported export version: ${String(version)} (expected 1).`
      );
    }

    if (!isExportPayloadV1(payload)) {
      // At this point we know version===1, so this is a shape/field issue.
      const hasProject = "project" in payload;
      if (!hasProject) {
        throw new BadRequestException("Invalid payload structure: missing project object.");
      }
      throw new BadRequestException("Invalid payload structure for export version 1.");
    }

    const rawProject = payload.project;
    if (!isRecord(rawProject)) {
      throw new BadRequestException("Invalid payload structure: project must be an object.");
    }

    const name = rawProject["name"];
    if (typeof name !== "string" || !name.trim()) {
      throw new BadRequestException("Invalid payload: missing or empty project.name.");
    }

    const description =
      typeof rawProject["description"] === "string" ? rawProject["description"] : "";

    const created = await this.prisma.project.create({
      data: {
        name: name.trim(),
        description,
        genre: typeof rawProject["genre"] === "string" ? rawProject["genre"] : null,
        formatType:
          typeof rawProject["formatType"] === "string" ? rawProject["formatType"] : null,
        tonePreset:
          typeof rawProject["tonePreset"] === "string" ? rawProject["tonePreset"] : null,
        driftStrictness:
          typeof rawProject["driftStrictness"] === "string"
            ? rawProject["driftStrictness"]
            : "medium",
        constitutionText:
          typeof rawProject["constitutionText"] === "string"
            ? rawProject["constitutionText"]
            : null,
      },
    });

    return {
      project: created,
      importedChildren: false,
      message:
        "Import currently creates a new project from top-level fields only. Related entities (characters/scenes/etc.) are not imported yet.",
    };
  }
}
