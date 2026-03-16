"use client";

import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";
import { Textarea } from "@canon-lock/ui/lib/input";

export function StorylineTab() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary">Save</Button>
        <Button variant="system">Generate from project prompt</Button>
        <Button variant="system">Compare with project constitution</Button>
        <Button variant="canon">Lock storyline</Button>
        <Button variant="drift">Run storyline drift check</Button>
      </div>
      <p className="sm-body">
        Storyline summary — core project reference and canon anchor for AI.
      </p>
      <Card variant="imperial" className="p-4">
        <Textarea
          className="min-h-[260px]"
          placeholder="Storyline summary…"
        />
      </Card>
    </div>
  );
}
