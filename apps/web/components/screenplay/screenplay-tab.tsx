"use client";

import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";

export function ScreenplayTab() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary">Assemble</Button>
        <Button variant="system">Download .fountain</Button>
        <Button variant="ghost">Save Draft Snapshot</Button>
        <Button variant="ghost">Compare Versions</Button>
        <Button variant="drift">Run Full Script Drift Scan</Button>
        <Button variant="canon">Generate Rewrite Proposal</Button>
        <Button variant="ghost">Import Script Fragment</Button>
        <Button variant="canon">Validate Continuity</Button>
      </div>
      <p className="sm-body">
        Assembled script text with scene breaks, drift markers, continuity flags.
      </p>
      <Card variant="workspace" className="min-h-[400px] p-6 font-mono text-sm">
        <div className="text-neutral-500">FADE IN:</div>
        <div className="mt-4 text-neutral-300">
          [Assembled screenplay appears here]
        </div>
      </Card>
    </div>
  );
}
