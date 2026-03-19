"use client";

import { useProject } from "@/hooks/use-project";
import { Card } from "@canon-lock/ui/lib/card";

export function DriftCenterDrawer({ projectId }: { projectId?: string }) {
  const { data: project } = useProject(projectId);
  if (!projectId) return null;

  const alerts = project?.driftAlerts ?? [];
  const unresolvedCount = alerts.filter((a) => !a.resolved).length;

  return (
    <Card variant="workspace" className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="sm-h3 font-roman flex items-center gap-2">
          <img src="/ui/driftus/drift-sigil.svg" alt="" className="h-4 w-4 opacity-80" />
          Drift Center
        </h4>
        {unresolvedCount > 0 && (
          <span className="sm-badge sm-badge-crimson">
            {unresolvedCount} unresolved
          </span>
        )}
      </div>
      {alerts.length > 0 ? (
        <div className="space-y-2">
          {alerts.slice(0, 8).map((alert) => (
            <div
              key={alert.id}
              className={`rounded-lg px-3 py-2 text-xs ${
                alert.resolved
                  ? "bg-white/5 text-neutral-500"
                  : alert.severity === "critical"
                    ? "border border-red-500/20 bg-red-500/10 text-red-200"
                    : alert.severity === "warning"
                      ? "border border-amber-500/20 bg-amber-500/10 text-amber-200"
                      : "bg-white/5 text-neutral-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium uppercase tracking-wider">
                  {alert.category.replace(/_/g, " ")}
                </span>
                <span className="text-[10px] opacity-70">
                  {alert.severity}
                </span>
              </div>
              <div className="mt-1 text-neutral-300">{alert.message}</div>
            </div>
          ))}
          {alerts.length > 8 && (
            <div className="text-[10px] text-neutral-600">
              +{alerts.length - 8} more alerts
            </div>
          )}
        </div>
      ) : (
        <p className="text-xs text-[var(--sm-text-muted)]">
          No drift alerts for this project.
        </p>
      )}
    </Card>
  );
}
