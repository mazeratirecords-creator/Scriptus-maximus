"use client";

import { useAppShellStore } from "@/stores/app-shell.store";
import { useProject } from "@/hooks/use-project";
import { Card } from "@canon-lock/ui/lib/card";

export function SummaryTab() {
  const projectId = useAppShellStore((s) => s.projectId);
  const { data: project } = useProject(projectId);

  const storyline = project?.storylineSummary?.summary;

  return (
    <div className="space-y-4">
      <Card variant="imperial" className="p-5">
        <div className="space-y-3 text-sm leading-relaxed text-neutral-200">
          <div>
            <h2 className="text-xl font-semibold">Project summary</h2>
            <p className="sm-meta">
              This is the reference summary used to drive characters, scenes,
              locations, relationships, tones, and AI assistance.
            </p>
          </div>

          {!projectId && (
            <p className="text-neutral-400">
              Select or create a project in the left sidebar to see its
              summary.
            </p>
          )}

          {project && (
            <>
              <div>
                <div className="sm-meta">Project</div>
                <div className="sm-body text-base">{project.name}</div>
              </div>
              <div>
                <div className="sm-meta">Logline / description</div>
                <div className="sm-body">
                  {project.description || "No description yet."}
                </div>
              </div>
              <div>
                <div className="sm-meta">Storyline summary</div>
                <div className="sm-body whitespace-pre-wrap">
                  {storyline ||
                    "No storyline summary yet. You can generate or edit this from the workspace."}
                </div>
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}

