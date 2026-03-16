import { Injectable } from "@nestjs/common";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaService } from "../../prisma/prisma.service";

export type DriftResult = {
  status: "pass" | "warning" | "blocked" | "overridden";
  alerts: Array<{
    severity: "info" | "warning" | "critical";
    category:
      | "omission"
      | "compression"
      | "canon_conflict"
      | "dependency_conflict"
      | "tone_drift";
    message: string;
    blocked: boolean;
  }>;
};

@Injectable()
export class DriftService {
  constructor(private readonly prisma: PrismaService) {}

  private normalize(value: unknown): string {
    return JSON.stringify(value ?? {}, null, 2);
  }

  private getBaselineRules(): string[] {
    const docPath = resolve(process.cwd(), "..", "..", "docs", "DRIFT_RULES_V1.md");
    if (!existsSync(docPath)) return [];
    const raw = readFileSync(docPath, "utf-8");
    return raw
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("- "))
      .map((line) => line.slice(2));
  }

  private removedKeys(
    currentValue: Record<string, unknown>,
    proposedValue: Record<string, unknown>
  ) {
    return Object.keys(currentValue).filter((key) => {
      const current = currentValue[key];
      const next = proposedValue[key];
      return Boolean(current) && (next === undefined || next === null || next === "");
    });
  }

  private pushUniqueAlert(
    alerts: DriftResult["alerts"],
    alert: DriftResult["alerts"][number]
  ) {
    const exists = alerts.some(
      (item) => item.message === alert.message && item.category === alert.category
    );
    if (!exists) alerts.push(alert);
  }

  async scanProposal(input: {
    projectId: string;
    targetType: string;
    targetId: string;
    currentValue: unknown;
    proposedValue: unknown;
    strictness: "low" | "medium" | "high" | "strict";
  }): Promise<DriftResult> {
    const alerts: DriftResult["alerts"] = [];
    const current = (input.currentValue ?? {}) as Record<string, unknown>;
    const proposed = (input.proposedValue ?? {}) as Record<string, unknown>;

    const dbRules = await this.prisma.driftRule.findMany({
      where: { projectId: input.projectId, enabled: true },
      orderBy: [{ priority: "asc" }, { createdAt: "asc" }],
    });

    const baselineRules = this.getBaselineRules();
    const strictBlocking = input.strictness === "strict";

    const removed = this.removedKeys(current, proposed);
    if (removed.length) {
      this.pushUniqueAlert(alerts, {
        severity: strictBlocking ? "critical" : "warning",
        category: "omission",
        message: `Proposal removes or blanks fields: ${removed.join(", ")}`,
        blocked: strictBlocking,
      });
    }

    const currentText = this.normalize(current);
    const proposedText = this.normalize(proposed);
    if (
      currentText.length > 120 &&
      proposedText.length < currentText.length * 0.5
    ) {
      this.pushUniqueAlert(alerts, {
        severity: "warning",
        category: "compression",
        message:
          "Proposal appears substantially compressed compared with current canon.",
        blocked: strictBlocking,
      });
    }

    for (const rule of baselineRules) {
      const lower = rule.toLowerCase();

      if (
        lower.includes("locked character") &&
        input.targetType === "character"
      ) {
        const currentMotivation = String(current["primaryMotivation"] ?? "");
        const proposedMotivation = String(
          proposed["primaryMotivation"] ?? currentMotivation
        );
        if (currentMotivation && !proposedMotivation) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: rule,
            blocked: true,
          });
        }
      }

      if (lower.includes("location") && input.targetType === "scene") {
        const locationId = proposed["locationId"];
        if (locationId) {
          const exists = await this.prisma.location.findFirst({
            where: { id: String(locationId), projectId: input.projectId },
            select: { id: true },
          });
          if (!exists) {
            this.pushUniqueAlert(alerts, {
              severity: "critical",
              category: "dependency_conflict",
              message: rule,
              blocked: true,
            });
          }
        }
      }

      if (
        lower.includes("full origin") &&
        (input.targetType === "storyline" || input.targetType === "project")
      ) {
        const summary = `${String(proposed["summary"] ?? "")} ${String(proposed["constitutionText"] ?? "")}`.toLowerCase();
        if (summary.includes("full origin")) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: rule,
            blocked: true,
          });
        }
      }

      if (
        lower.includes("non-negotiable canon") &&
        ["character", "location", "tone", "storyline"].includes(input.targetType)
      ) {
        const currentCanon = String(
          current["nonNegotiableCanonRules"] ??
            current["nonNegotiableDetails"] ??
            current["nonNegotiableToneRule"] ??
            ""
        );
        const proposedCanon = String(
          proposed["nonNegotiableCanonRules"] ??
            proposed["nonNegotiableDetails"] ??
            proposed["nonNegotiableToneRule"] ??
            currentCanon
        );
        if (currentCanon && !proposedCanon) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: rule,
            blocked: true,
          });
        }
      }

      if (lower.includes("tone drift") && input.targetType === "tone") {
        const currentThreat = Number(current["threatWeight"] ?? 0);
        const nextThreat = Number(proposed["threatWeight"] ?? currentThreat);
        if (currentThreat >= 70 && nextThreat <= 30) {
          this.pushUniqueAlert(alerts, {
            severity: "warning",
            category: "tone_drift",
            message: rule,
            blocked: strictBlocking,
          });
        }
      }

      if (
        lower.includes("relationship") &&
        input.targetType === "relationship"
      ) {
        const currentTrust = Number(current["trust"] ?? 0);
        const nextTrust = Number(proposed["trust"] ?? currentTrust);
        if (currentTrust >= 60 && nextTrust <= 20) {
          this.pushUniqueAlert(alerts, {
            severity: "warning",
            category: "canon_conflict",
            message: rule,
            blocked: false,
          });
        }
      }
    }

    for (const rule of dbRules) {
      const lower = rule.ruleText.toLowerCase();
      if (rule.scope !== input.targetType && rule.scope !== "project") continue;

      if (lower.includes("motivation") && input.targetType === "character") {
        const currentMotivation = String(current["primaryMotivation"] ?? "");
        const proposedMotivation = String(
          proposed["primaryMotivation"] ?? currentMotivation
        );
        if (currentMotivation && !proposedMotivation) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: `Rule violation: ${rule.ruleText}`,
            blocked: true,
          });
        }
      }

      if (lower.includes("location") && input.targetType === "scene") {
        const locationId = proposed["locationId"];
        if (locationId) {
          const exists = await this.prisma.location.findFirst({
            where: { id: String(locationId), projectId: input.projectId },
            select: { id: true },
          });
          if (!exists) {
            this.pushUniqueAlert(alerts, {
              severity: "critical",
              category: "dependency_conflict",
              message: `Rule violation: ${rule.ruleText}`,
              blocked: true,
            });
          }
        }
      }
    }

    const changed = this.normalize(current) !== this.normalize(proposed);
    if (changed && alerts.length === 0) {
      alerts.push({
        severity: "info",
        category: "canon_conflict",
        message: `Change detected for ${input.targetType}; no direct conflicts found.`,
        blocked: false,
      });
    }

    const blocked = alerts.some((a) => a.blocked);
    return {
      status: blocked
        ? "blocked"
        : alerts.some((a) => a.severity !== "info")
          ? "warning"
          : changed
            ? "warning"
            : "pass",
      alerts,
    };
  }
}
