"use client";

import { useProject } from "@/hooks/use-project";
import { Card } from "@canon-lock/ui/lib/card";

export function RevisionQueueDrawer({ projectId }: { projectId?: string }) {
  const { data: project } = useProject(projectId);
  if (!projectId) return null;

  const proposals = project?.revisionProposals ?? [];
  const pendingCount = proposals.filter((p) => p.status === "pending").length;

  return (
    <Card variant="workspace" className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="sm-h3 font-roman flex items-center gap-2">
          <img src="/ui/aurelius/canon-shield.svg" alt="" className="h-4 w-4 opacity-80" />
          Revision Queue
        </h4>
        {pendingCount > 0 && (
          <span className="sm-badge sm-badge-gold">
            {pendingCount} pending
          </span>
        )}
      </div>
      {proposals.length > 0 ? (
        <div className="space-y-2">
          {proposals.slice(0, 6).map((proposal) => (
            <div
              key={proposal.id}
              className="rounded-lg bg-white/5 px-3 py-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-neutral-200">
                  {proposal.targetType}
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider ${
                    proposal.status === "pending"
                      ? "text-amber-300"
                      : proposal.status === "approved"
                        ? "text-emerald-300"
                        : proposal.status === "rejected"
                          ? "text-red-300"
                          : "text-neutral-500"
                  }`}
                >
                  {proposal.status}
                </span>
              </div>
              <div className="mt-1 text-neutral-400">
                {proposal.instruction}
              </div>
            </div>
          ))}
          {proposals.length > 6 && (
            <div className="text-[10px] text-neutral-600">
              +{proposals.length - 6} more proposals
            </div>
          )}
        </div>
      ) : (
        <p className="text-xs text-[var(--sm-text-muted)]">
          No revision proposals for this project.
        </p>
      )}
    </Card>
  );
}
