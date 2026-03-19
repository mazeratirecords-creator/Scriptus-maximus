"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppShellStore } from "@/stores/app-shell.store";
import { useProject } from "@/hooks/use-project";
import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";
import { Textarea } from "@canon-lock/ui/lib/input";

export function StorylineTab() {
  const projectId = useAppShellStore((s) => s.projectId);
  const { data: project } = useProject(projectId);
  const [text, setText] = useState("");

  const summary = project?.storylineSummary?.summary ?? "";

  useEffect(() => {
    setText(summary);
  }, [summary]);

  const wordCount = useMemo(() => {
    const trimmed = text.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [text]);

  const charCount = text.length;
  const isDirty = text !== summary;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={!isDirty}>
          {isDirty ? "Save" : "Saved"}
        </Button>
        <Button variant="system">Generate from project prompt</Button>
        <Button variant="system">Compare with constitution</Button>
        <Button variant="canon">Lock storyline</Button>
        <Button variant="drift">Run storyline drift check</Button>
      </div>

      <p className="sm-body">
        The storyline summary is the core project reference and canon anchor
        for AI. All characters, scenes, and tones are measured against this.
      </p>

      <Card variant="imperial" className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="sm-meta font-roman">Storyline Summary</div>
          <div className="flex items-center gap-3">
            {isDirty && (
              <span className="sm-badge sm-badge-gold">Unsaved</span>
            )}
            <span className="sm-meta">{wordCount} words</span>
            <span className="sm-meta">{charCount} chars</span>
          </div>
        </div>
        <Textarea
          className="min-h-[260px] font-mono text-sm"
          placeholder={
            projectId
              ? "Write your storyline summary here..."
              : "Select a project to edit its storyline."
          }
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!projectId}
        />
      </Card>
    </div>
  );
}
