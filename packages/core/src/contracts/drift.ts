import type { DriftStatus } from "./domain.js";

/**
 * Aurelius = canon guardian (order, preservation, immutability).
 * Driftus  = drift force  (erosion, compression, contradiction).
 *
 * Every scan result carries a verdict: which force prevailed.
 */
export type CanonVerdict = "aurelius_holds" | "driftus_encroaches" | "driftus_breaches";

export type DriftResult = {
  status: DriftStatus;
  verdict: CanonVerdict;
  alerts: DriftAlertItem[];
};

export type DriftAlertItem = {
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
  /** Which force this alert serves */
  force: "aurelius" | "driftus";
};

export type DriftScanInput = {
  projectId: string;
  targetType: string;
  targetId: string;
  currentValue: unknown;
  proposedValue: unknown;
  strictness: "low" | "medium" | "high" | "strict";
};
