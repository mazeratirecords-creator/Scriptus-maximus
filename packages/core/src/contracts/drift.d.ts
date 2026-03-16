import type { DriftStatus } from "./domain.js";
export type DriftResult = {
    status: DriftStatus;
    alerts: DriftAlertItem[];
};
export type DriftAlertItem = {
    severity: "info" | "warning" | "critical";
    category: "omission" | "compression" | "canon_conflict" | "dependency_conflict" | "tone_drift";
    message: string;
    blocked: boolean;
};
export type DriftScanInput = {
    projectId: string;
    targetType: string;
    targetId: string;
    currentValue: unknown;
    proposedValue: unknown;
    strictness: "low" | "medium" | "high" | "strict";
};
//# sourceMappingURL=drift.d.ts.map