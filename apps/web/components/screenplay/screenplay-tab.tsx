"use client";

import { useMemo } from "react";
import { useAppShellStore } from "@/stores/app-shell.store";
import { useProject } from "@/hooks/use-project";
import { Button } from "@canon-lock/ui/lib/button";
import { Card } from "@canon-lock/ui/lib/card";

export function ScreenplayTab() {
  const projectId = useAppShellStore((s) => s.projectId);
  const { data: project } = useProject(projectId);

  const assembledScript = useMemo(() => {
    if (!project?.scenes?.length) return null;
    const scenes = [...(project.scenes ?? [])].sort(
      (a, b) => a.sceneNumber - b.sceneNumber,
    );
    const fragments = project.scriptFragments ?? [];

    return scenes.map((scene) => ({
      scene,
      fragments: fragments.filter((f) => f.sceneId === scene.id),
    }));
  }, [project]);

  const hasContent = assembledScript && assembledScript.length > 0;
  const totalFragments = project?.scriptFragments?.length ?? 0;

  return (
    <div className="space-y-5">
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

      {hasContent && (
        <div className="flex items-center gap-4 text-xs text-neutral-500">
          <span>{project?.scenes?.length ?? 0} scenes</span>
          <span className="h-1 w-1 rounded-full bg-neutral-700" />
          <span>{totalFragments} fragments</span>
        </div>
      )}

      <Card variant="workspace" className="sm-texture-marble relative min-h-[400px] p-6 font-mono text-sm">
        {hasContent ? (
          <div className="space-y-8">
            {assembledScript.map(({ scene, fragments }) => (
              <div key={scene.id}>
                <div className="mb-1 font-roman text-xs text-[var(--sm-accent-gold)] opacity-70">
                  SCENE {scene.sceneNumber}
                </div>
                <div className="mb-3 font-roman text-xs font-bold uppercase tracking-wider text-[var(--sm-text-strong)]">
                  {scene.title}
                </div>
                {fragments.length > 0 ? (
                  <div className="space-y-3 border-l border-[var(--sm-accent-gold-soft)] pl-4">
                    {fragments.map((f) => (
                      <div key={f.id}>
                        <div className="mb-0.5 text-[10px] uppercase tracking-wider text-[var(--sm-text-muted)]">
                          {f.fragmentType}
                        </div>
                        <div className="whitespace-pre-wrap text-[var(--sm-text-soft)]">
                          {f.fragmentContent}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs italic text-[var(--sm-text-muted)]">
                    No fragments for this scene.
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="sm-empty-state min-h-[300px]">
            <img src="/ui/icons/scroll.svg" alt="" className="h-10 w-10 opacity-20 brightness-0 invert-[0.5]" />
            <div className="font-roman text-[var(--sm-text-muted)]">FADE IN:</div>
            <div className="text-sm text-[var(--sm-text-muted)]">
              {projectId
                ? "Create scenes and script fragments to assemble the screenplay."
                : "Select a project to view its screenplay."}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
