"use client";

import { useAppShellStore } from "@/stores/app-shell.store";
import { useProject } from "@/hooks/use-project";
import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";

export function StoryboardTab() {
  const projectId = useAppShellStore((s) => s.projectId);
  const { data: project } = useProject(projectId);
  const scenes = project?.scenes ?? [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="system">Refresh</Button>
        <Button variant="ghost">Export beats</Button>
        <Button variant="primary">Generate scene card</Button>
        <Button variant="ghost">Duplicate scene card</Button>
        <Button variant="canon">Lock scene card</Button>
        <Button variant="ghost">View dependencies</Button>
      </div>

      {scenes.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scenes.map((scene) => (
            <Card
              key={scene.id}
              variant="workspace"
              className="group cursor-pointer p-4 transition hover:border-white/20"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="sm-badge sm-badge-gold">
                  Scene {scene.sceneNumber}
                </span>
                <span className="text-[10px] text-neutral-600 opacity-0 transition-opacity group-hover:opacity-100">
                  Click to edit
                </span>
              </div>
              <div className="mb-3 flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-8 w-8 text-neutral-700"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="2.18" />
                  <line x1="7" y1="2" x2="7" y2="22" />
                  <line x1="17" y1="2" x2="17" y2="22" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <line x1="2" y1="7" x2="7" y2="7" />
                  <line x1="2" y1="17" x2="7" y2="17" />
                  <line x1="17" y1="17" x2="22" y2="17" />
                  <line x1="17" y1="7" x2="22" y2="7" />
                </svg>
              </div>
              <div className="font-roman text-[13px] font-semibold uppercase tracking-[0.1em] text-[var(--sm-text-strong)]">
                {scene.title}
              </div>
              {scene.purpose && (
                <div className="mt-1 text-xs text-[var(--sm-text-soft)] line-clamp-2">
                  {scene.purpose}
                </div>
              )}
              {scene.coreBeats && (
                <div className="mt-2 sm-card-container px-2 py-1.5 text-[11px] text-[var(--sm-text-muted)] line-clamp-3">
                  {scene.coreBeats}
                </div>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <div className="sm-empty-state">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-10 w-10 text-neutral-600"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="7" height="9" rx="1.5" />
            <rect x="14" y="3" width="7" height="5" rx="1.5" />
            <rect x="14" y="12" width="7" height="9" rx="1.5" />
            <rect x="3" y="16" width="7" height="5" rx="1.5" />
          </svg>
          <div className="sm-h3 text-neutral-400">No scenes yet</div>
          <p className="max-w-xs text-sm text-neutral-500">
            {projectId
              ? "Create scenes in the Workspace tab to populate the storyboard."
              : "Select a project to view its storyboard."}
          </p>
        </div>
      )}
    </div>
  );
}
