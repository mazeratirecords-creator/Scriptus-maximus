"use client";

import { Card } from "@canon-lock/ui/lib/card";

export default function DashboardPage() {
  return (
    <Card variant="workspace">
      <h2 className="mb-2 text-lg font-semibold">Workspace</h2>
      <p className="text-sm text-neutral-400">
        No project selected. Create a new project or load a sample from the header.
      </p>
    </Card>
  );
}
