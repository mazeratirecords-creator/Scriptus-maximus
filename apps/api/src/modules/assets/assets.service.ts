import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from "@nestjs/common";
import OpenAI from "openai";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class AssetsService {
  private readonly client?: OpenAI;
  private readonly imageModel: string;

  constructor(private readonly prisma: PrismaService) {
    this.imageModel = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";
    if (process.env.OPENAI_API_KEY) {
      this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
  }

  list(projectId: string) {
    return this.prisma.asset.findMany({
      where: { projectId },
      orderBy: { createdAt: "desc" },
    });
  }

  async generate(body: {
    projectId: string;
    prompt: string;
    linkedType?: string;
    linkedId?: string;
    artStyle?: string;
    realismLevel?: string;
    transparentBackground?: boolean;
    aspectRatio?: string;
  }) {
    if (!this.client) {
      throw new InternalServerErrorException(
        "OPENAI_API_KEY must be configured on the server."
      );
    }

    const composedPrompt = [
      body.prompt,
      body.artStyle ? `Style: ${body.artStyle}.` : "",
      body.realismLevel ? `Realism: ${body.realismLevel}.` : "",
      body.aspectRatio ? `Aspect ratio: ${body.aspectRatio}.` : "",
      body.transparentBackground ? "Transparent background required." : "",
    ]
      .filter(Boolean)
      .join(" ");

    const image = await this.client.images.generate({
      model: this.imageModel,
      prompt: composedPrompt,
      size: body.aspectRatio === "1:1" ? "1024x1024" : "1536x1024",
    });

    const item = image.data?.[0];
    const storageUrl = item?.b64_json
      ? `data:image/png;base64,${item.b64_json}`
      : (item as { url?: string })?.url || "about:blank";

    return this.prisma.asset.create({
      data: {
        projectId: body.projectId,
        linkedType: body.linkedType,
        linkedId: body.linkedId,
        kind: body.linkedType ?? "other",
        prompt: composedPrompt,
        style: body.artStyle,
        realismLevel: body.realismLevel,
        transparentBackground: body.transparentBackground ?? false,
        aspectRatio: body.aspectRatio,
        provider: "openai",
        storageUrl,
        approved: false,
      },
    });
  }

  async upload(body: {
    projectId: string;
    dataUrl: string;
    filename?: string;
  }) {
    if (!body.projectId) {
      throw new BadRequestException("projectId is required.");
    }
    if (typeof body.dataUrl !== "string" || !body.dataUrl.trim()) {
      throw new BadRequestException("dataUrl is required.");
    }
    if (!body.dataUrl.startsWith("data:image/")) {
      throw new BadRequestException("Only data:image/* uploads are supported.");
    }
    // Rough size guard: keep payloads reasonable (base64 overhead included)
    if (body.dataUrl.length > 7_000_000) {
      throw new BadRequestException(
        "Image too large. Please upload a smaller image.",
      );
    }

    const storageUrl = body.dataUrl;
    const asset = await this.prisma.asset.create({
      data: {
        projectId: body.projectId,
        linkedType: "project",
        linkedId: body.projectId,
        kind: "artwork",
        prompt: body.filename ?? "Uploaded artwork",
        style: null,
        realismLevel: null,
        transparentBackground: false,
        aspectRatio: null,
        provider: "upload",
        storageUrl,
        approved: true,
      },
    });

    await this.prisma.project.update({
      where: { id: body.projectId },
      data: { artworkAssetId: asset.id },
    });

    return asset;
  }

  approve(id: string) {
    return this.prisma.asset.update({
      where: { id },
      data: { approved: true },
    });
  }

  reject(id: string) {
    return this.prisma.asset.update({
      where: { id },
      data: { approved: false },
    });
  }

  remove(id: string) {
    return this.prisma.asset.delete({ where: { id } });
  }
}
