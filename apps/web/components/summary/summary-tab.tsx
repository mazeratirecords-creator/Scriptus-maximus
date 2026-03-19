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
      <Card variant="marble" className="p-6">
        <div className="space-y-6 text-sm leading-relaxed">
          {/* Header */}
          <div className="border-b border-[rgba(184,134,11,0.2)] pb-4">
            <h2 className="font-roman text-xl font-semibold tracking-[0.12em] uppercase text-[#b8860b]">
              Project Summary
              {project && (
                <span className="text-[#6b5c3a]">
                  : {project.name}
                </span>
              )}
            </h2>
            <p className="mt-1 text-xs tracking-[0.08em] text-[#8a7d6a]">
              This is the reference summary used to drive characters, scenes,
              locations, relationships, tones, and AI assistance.
            </p>
          </div>

          {!projectId && (
            <p className="text-neutral-600">
              Select or create a project in the left sidebar to see its
              summary.
            </p>
          )}

          {project && (
            <div className="space-y-5">
              {/* Project Name */}
              <div>
                <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#b8860b]">
                  Project Name
                </div>
                <div className="font-roman text-lg font-semibold text-[#2d2a26]">
                  {project.name}
                </div>
              </div>

              {/* Logline */}
              <div>
                <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#b8860b]">
                  Logline
                </div>
                <div className="text-[#4a4540]">
                  {project.description || "No description yet."}
                </div>
              </div>

              {/* Storyline Summary */}
              <div>
                <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#b8860b]">
                  Storyline Summary
                </div>
                <div className="whitespace-pre-wrap text-[#4a4540]">
                  {storyline ||
                    "No storyline summary yet. You can generate or edit this from the workspace."}
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
