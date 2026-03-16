"use client";

import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";

export function StoryboardTab() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="system">Refresh</Button>
        <Button variant="ghost">Export beats</Button>
        <Button variant="primary">Generate scene card from prompt</Button>
        <Button variant="ghost">Duplicate scene card</Button>
        <Button variant="canon">Lock scene card</Button>
        <Button variant="ghost">View dependencies</Button>
      </div>
      <p className="sm-body">
        Storyboard grid: scene cards with number, heading, location image, beats, tone markers.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <Card
            key={n}
            variant="workspace"
            className="p-4 transition hover:border-white/20"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="sm-meta">Scene {n}</span>
            </div>
            <div className="mb-3 aspect-video rounded-xl bg-white/5" />
            <div className="sm-body font-medium text-[13px] uppercase tracking-[0.12em]">
              Scene heading / title
            </div>
            <div className="mt-1 text-xs text-neutral-400">Core beats, tone markers</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
