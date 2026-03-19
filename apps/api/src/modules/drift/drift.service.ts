import { Injectable } from "@nestjs/common";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaService } from "../../prisma/prisma.service";

export type CanonVerdict =
  | "aurelius_holds"
  | "driftus_encroaches"
  | "driftus_breaches";

export type DriftResult = {
  status: "pass" | "warning" | "blocked" | "overridden";
  verdict: CanonVerdict;
  alerts: Array<{
    severity: "info" | "warning" | "critical";
    category:
      | "omission"
      | "compression"
      | "canon_conflict"
      | "dependency_conflict"
      | "tone_drift"
      | "lock_violation";
    message: string;
    blocked: boolean;
    force: "aurelius" | "driftus";
  }>;
};

@Injectable()
export class DriftService {
  constructor(private readonly prisma: PrismaService) {}

  private normalize(value: unknown): string {
    return JSON.stringify(value ?? {}, null, 2);
  }

  private getBaselineRules(): string[] {
    const docPath = resolve(
      process.cwd(),
      "..",
      "..",
      "docs",
      "DRIFT_RULES_V1.md",
    );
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
    proposedValue: Record<string, unknown>,
  ) {
    return Object.keys(currentValue).filter((key) => {
      const current = currentValue[key];
      const next = proposedValue[key];
      return (
        Boolean(current) &&
        (next === undefined || next === null || next === "")
      );
    });
  }

  private pushUniqueAlert(
    alerts: DriftResult["alerts"],
    alert: DriftResult["alerts"][number],
  ) {
    const exists = alerts.some(
      (item) =>
        item.message === alert.message && item.category === alert.category,
    );
    if (!exists) alerts.push(alert);
  }

  private deriveVerdict(alerts: DriftResult["alerts"]): CanonVerdict {
    if (alerts.some((a) => a.blocked)) return "driftus_breaches";
    if (alerts.some((a) => a.severity === "warning" || a.severity === "critical"))
      return "driftus_encroaches";
    return "aurelius_holds";
  }

  /**
   * Resolve lockState for the target entity.
   * Aurelius enforces: locked entities are immutable unless overridden.
   */
  private async resolveEntityLock(
    targetType: string,
    targetId: string,
  ): Promise<boolean> {
    const lockable: Record<string, string> = {
      character: "character",
      location: "location",
      relationship: "relationship",
      scene: "scene",
      tone: "tone",
      storyline: "storylineSummary",
      scriptFragment: "scriptFragment",
    };
    const model = lockable[targetType];
    if (!model) return false;

    try {
      const entity = await (this.prisma as any)[model].findUnique({
        where: { id: targetId },
        select: { lockState: true },
      });
      return entity?.lockState === "locked";
    } catch {
      return false;
    }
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

    // --- AURELIUS GATE: Lock enforcement ---
    const isLocked = await this.resolveEntityLock(
      input.targetType,
      input.targetId,
    );
    if (isLocked) {
      const currentText = this.normalize(current);
      const proposedText = this.normalize(proposed);
      if (currentText !== proposedText) {
        this.pushUniqueAlert(alerts, {
          severity: "critical",
          category: "lock_violation",
          message: `Aurelius blocks: ${input.targetType} is locked. Unlock or submit an override proposal.`,
          blocked: true,
          force: "aurelius",
        });
      }
    }

    // --- DRIFTUS CHECK: Omission ---
    const removed = this.removedKeys(current, proposed);
    if (removed.length) {
      this.pushUniqueAlert(alerts, {
        severity: strictBlocking ? "critical" : "warning",
        category: "omission",
        message: `Driftus detected: proposal removes or blanks fields: ${removed.join(", ")}`,
        blocked: strictBlocking,
        force: "driftus",
      });
    }

    // --- DRIFTUS CHECK: Compression ---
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
          "Driftus detected: proposal appears substantially compressed compared with canon.",
        blocked: strictBlocking,
        force: "driftus",
      });
    }

    // --- AURELIUS + DRIFTUS: Baseline rule evaluation ---
    for (const rule of baselineRules) {
      const lower = rule.toLowerCase();

      if (
        lower.includes("locked character") &&
        input.targetType === "character"
      ) {
        const currentMotivation = String(current["primaryMotivation"] ?? "");
        const proposedMotivation = String(
          proposed["primaryMotivation"] ?? currentMotivation,
        );
        if (currentMotivation && !proposedMotivation) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: `Aurelius enforces: ${rule}`,
            blocked: true,
            force: "aurelius",
          });
        }
      }

      if (
        lower.includes("non-negotiable canon") &&
        ["character", "location", "tone", "storyline"].includes(
          input.targetType,
        )
      ) {
        const canonFields = [
          "nonNegotiableCanonRules",
          "nonNegotiableDetails",
          "nonNegotiableToneRule",
        ];
        for (const field of canonFields) {
          const currentCanon = String(current[field] ?? "");
          const proposedCanon = String(proposed[field] ?? currentCanon);
          if (currentCanon && !proposedCanon) {
            this.pushUniqueAlert(alerts, {
              severity: "critical",
              category: "canon_conflict",
              message: `Aurelius enforces: ${rule} (field: ${field})`,
              blocked: true,
              force: "aurelius",
            });
          }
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
              message: `Aurelius enforces: ${rule}`,
              blocked: true,
              force: "aurelius",
            });
          }
        }
      }

      if (
        lower.includes("full origin") &&
        (input.targetType === "storyline" || input.targetType === "project")
      ) {
        const summary =
          `${String(proposed["summary"] ?? "")} ${String(proposed["constitutionText"] ?? "")}`.toLowerCase();
        if (summary.includes("full origin")) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: `Aurelius enforces: ${rule}`,
            blocked: true,
            force: "aurelius",
          });
        }
      }

      if (lower.includes("tone drift") && input.targetType === "tone") {
        const currentThreat = Number(current["threatWeight"] ?? 0);
        const nextThreat = Number(proposed["threatWeight"] ?? currentThreat);
        const swing = Math.abs(currentThreat - nextThreat);
        if (swing >= 40) {
          this.pushUniqueAlert(alerts, {
            severity: "warning",
            category: "tone_drift",
            message: `Driftus detected: tone threat weight swung ${swing} points (${rule})`,
            blocked: strictBlocking,
            force: "driftus",
          });
        }
      }

      if (
        lower.includes("relationship") &&
        input.targetType === "relationship"
      ) {
        const currentTrust = Number(current["trust"] ?? 0);
        const nextTrust = Number(proposed["trust"] ?? currentTrust);
        if (currentTrust - nextTrust > 40) {
          this.pushUniqueAlert(alerts, {
            severity: "warning",
            category: "canon_conflict",
            message: `Driftus detected: relationship trust dropped ${currentTrust - nextTrust} points (${rule})`,
            blocked: false,
            force: "driftus",
          });
        }
      }

      if (
        lower.includes("speech tone") &&
        input.targetType === "character" &&
        isLocked
      ) {
        const currentTone = String(current["speechTone"] ?? "");
        const proposedTone = String(proposed["speechTone"] ?? currentTone);
        if (currentTone && proposedTone && currentTone !== proposedTone) {
          this.pushUniqueAlert(alerts, {
            severity: "warning",
            category: "canon_conflict",
            message: `Aurelius warns: character speech tone changed on locked character (${rule})`,
            blocked: strictBlocking,
            force: "aurelius",
          });
        }
      }

      if (
        lower.includes("approved script") &&
        input.targetType === "scriptFragment"
      ) {
        const approvalState = String(current["approvalState"] ?? "");
        if (approvalState === "approved") {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: `Aurelius enforces: ${rule}`,
            blocked: true,
            force: "aurelius",
          });
        }
      }

      if (lower.includes("humor weight") && input.targetType === "tone") {
        const humor = Number(proposed["humorWeight"] ?? 0);
        const threat = Number(proposed["threatWeight"] ?? 0);
        if (humor > threat && threat > 0) {
          this.pushUniqueAlert(alerts, {
            severity: "warning",
            category: "tone_drift",
            message: `Driftus detected: humor exceeds threat on threat-dominant tone (${rule})`,
            blocked: false,
            force: "driftus",
          });
        }
      }

      if (
        lower.includes("locked storyline") &&
        input.targetType === "storyline" &&
        isLocked
      ) {
        const currentSummary = String(current["summary"] ?? "");
        const proposedSummary = String(proposed["summary"] ?? currentSummary);
        if (currentSummary !== proposedSummary) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "lock_violation",
            message: `Aurelius enforces: ${rule}`,
            blocked: true,
            force: "aurelius",
          });
        }
      }

      if (
        lower.includes("role type") &&
        input.targetType === "character" &&
        isLocked
      ) {
        const currentRole = String(current["roleType"] ?? "");
        const proposedRole = String(proposed["roleType"] ?? currentRole);
        if (currentRole && proposedRole && currentRole !== proposedRole) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "lock_violation",
            message: `Aurelius enforces: ${rule}`,
            blocked: true,
            force: "aurelius",
          });
        }
      }
    }

    // --- DB RULES: Project-specific enforcement ---
    for (const rule of dbRules) {
      const lower = rule.ruleText.toLowerCase();
      if (rule.scope !== input.targetType && rule.scope !== "project") continue;

      if (lower.includes("motivation") && input.targetType === "character") {
        const currentMotivation = String(current["primaryMotivation"] ?? "");
        const proposedMotivation = String(
          proposed["primaryMotivation"] ?? currentMotivation,
        );
        if (currentMotivation && !proposedMotivation) {
          this.pushUniqueAlert(alerts, {
            severity: "critical",
            category: "canon_conflict",
            message: `Rule violation: ${rule.ruleText}`,
            blocked: true,
            force: "aurelius",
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
              force: "aurelius",
            });
          }
        }
      }
    }

    // --- VERDICT ---
    const changed = this.normalize(current) !== this.normalize(proposed);
    if (changed && alerts.length === 0) {
      alerts.push({
        severity: "info",
        category: "canon_conflict",
        message: `Aurelius acknowledges: change detected for ${input.targetType}; no conflicts found.`,
        blocked: false,
        force: "aurelius",
      });
    }

    const blocked = alerts.some((a) => a.blocked);
    const verdict = this.deriveVerdict(alerts);

    return {
      status: blocked
        ? "blocked"
        : alerts.some((a) => a.severity !== "info")
          ? "warning"
          : changed
            ? "warning"
            : "pass",
      verdict,
      alerts,
    };
  }
}
