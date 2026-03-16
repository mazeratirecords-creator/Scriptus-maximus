"use client";

import { Card } from "@canon-lock/ui/lib/card";

export function DriftCenterDrawer({ projectId }: { projectId?: string }) {
  if (!projectId) return null;
  return (
    <Card className="p-4">
      <h4 className="mb-2 text-sm font-semibold">Drift Center</h4>
      <p className="text-xs text-neutral-400">
        Drift alerts and rule results for this project.
      </p>
    </Card>
  );
}
