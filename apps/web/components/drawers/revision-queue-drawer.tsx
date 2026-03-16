"use client";

import { Card } from "@canon-lock/ui/lib/card";

export function RevisionQueueDrawer({ projectId }: { projectId?: string }) {
  if (!projectId) return null;
  return (
    <Card className="p-4">
      <h4 className="mb-2 text-sm font-semibold">Revision Queue</h4>
      <p className="text-xs text-neutral-400">
        Pending revision proposals and apply status.
      </p>
    </Card>
  );
}
