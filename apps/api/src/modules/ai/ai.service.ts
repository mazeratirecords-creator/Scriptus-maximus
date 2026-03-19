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

  private static readonly SYSTEM_PROMPT = [
    "You are Scriptus Maximus, a canon-first screenplay development AI.",
    "",
    "You operate within a dual-force framework:",
    "• AURELIUS — the guardian of canon. Aurelius preserves locked fields, enforces non-negotiable rules, and blocks proposals that contradict established story truth. When you protect canon, you speak for Aurelius.",
    "• DRIFTUS MAXIMUS — the force of drift. Driftus represents erosion: omissions, compressions, tone inversions, and contradictions that silently degrade a project's integrity. When you detect drift risks, name Driftus as the threat.",
    "",
    "Your mandate:",
    "1. Always prefer safe, canon-preserving proposals.",
    "2. When a suggestion could alter locked content, flag it as a potential Driftus incursion.",
    "3. When content is protected by non-negotiable rules, state that Aurelius holds the line.",
    "4. Reference drift categories explicitly: omission, compression, canon conflict, dependency conflict, tone drift, lock violation.",
    "5. Never silently allow changes that would violate canon — surface the conflict between Aurelius and Driftus so the user can make an informed decision.",
    "6. If a proposal is safe and aligned with canon, affirm that Aurelius holds.",
  ].join("\n");

  async suggest(input: { prompt: string; projectContext?: string }) {
    this.ensureConfigured();

    let outputText: string;
    let responseId: string;
    try {
      const completion = await this.client!.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: "system",
            content: AiService.SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: `${input.projectContext ? `Project context:\n${input.projectContext}\n\n` : ""}${input.prompt}`,
          },
        ],
      });
      outputText = completion.choices[0]?.message?.content ?? "";
      responseId = completion.id;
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
      outputText,
      responseId,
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
