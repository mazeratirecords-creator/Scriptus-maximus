import { Injectable, InternalServerErrorException } from "@nestjs/common";
import OpenAI from "openai";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class AiService {
  private readonly client?: OpenAI;
  private readonly model: string;

  constructor(private readonly prisma: PrismaService) {
    this.model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
    if (process.env.OPENAI_API_KEY) {
      this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
  }

  private ensureConfigured() {
    if (!this.client) {
      throw new InternalServerErrorException(
        "OPENAI_API_KEY must be configured on the server."
      );
    }
  }

  async suggest(input: { prompt: string; projectContext?: string }) {
    this.ensureConfigured();

    let response: { output_text: string; id: string };
    try {
      response = await this.client!.responses.create({
        model: this.model,
        input: [
          {
            role: "system",
            content:
              "You are Scriptus Maximus, a canon-first screenplay assistant. Prefer safe, canon-preserving proposals and mention drift risks when relevant.",
          },
          {
            role: "user",
            content: `${input.projectContext ? `Project context:\n${input.projectContext}\n\n` : ""}${input.prompt}`,
          },
        ],
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      // Common misconfig: invalid key. Keep message safe and actionable.
      if (/Incorrect API key/i.test(message) || /invalid api key/i.test(message) || /401/i.test(message)) {
        throw new InternalServerErrorException(
          "OPENAI_API_KEY is invalid. Configure a valid server-side API key.",
        );
      }
      throw new InternalServerErrorException(
        `OpenAI request failed: ${message}`.slice(0, 500),
      );
    }

    return {
      status: "ok",
      outputText: response.output_text,
      responseId: response.id,
      model: this.model,
    };
  }

  async createJob(input: {
    projectId: string;
    kind: string;
    payload: Record<string, unknown>;
  }) {
    const job = await this.prisma.aiJob.create({
      data: {
        projectId: input.projectId,
        kind: input.kind,
        status: "queued",
        payload: input.payload as object,
      },
    });

    queueMicrotask(async () => {
      try {
        const result = await this.suggest({
          prompt: String(input.payload["prompt"] ?? ""),
          projectContext: JSON.stringify(input.payload["projectContext"] ?? {}),
        });

        await this.prisma.aiJob.update({
          where: { id: job.id },
          data: {
            status: "completed",
            result: result as object,
            error: null,
          },
        });
      } catch (error) {
        await this.prisma.aiJob.update({
          where: { id: job.id },
          data: {
            status: "failed",
            error:
              error instanceof Error ? error.message : "Unknown AI job error",
          },
        });
      }
    });

    return job;
  }

  getJob(id: string) {
    return this.prisma.aiJob.findUnique({ where: { id } });
  }

  listJobs(projectId: string) {
    return this.prisma.aiJob.findMany({
      where: { projectId },
      orderBy: { createdAt: "desc" },
      take: 25,
    });
  }
}
