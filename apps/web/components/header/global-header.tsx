"use client";

import { useAppShellStore } from "@/stores/app-shell.store";
import { useProjects } from "@/hooks/use-projects";
import { Button } from "@canon-lock/ui/lib/button";

const ACTIONS = [
  "Dashboard",
  "Tutorial",
  "Systems Check",
  "Create from prompt",
  "Load sample",
  "New project",
  "Export",
  "Import",
  "Export folder",
  "Import folder",
] as const;

export function GlobalHeader() {
  const projectId = useAppShellStore((s) => s.projectId);
  const setProjectId = useAppShellStore((s) => s.setProjectId);
  const openModal = useAppShellStore((s) => s.openModal);
  const setActiveTab = useAppShellStore((s) => s.setActiveTab);
  const { data: projects } = useProjects();
  const project = projects?.find((p) => p.id === projectId);
  const projectName = project?.name ?? "No project";

  const onAction = (label: string) => {
    if (label === "Tutorial") openModal("tutorial");
    if (label === "Systems Check") openModal("systems-check");
    if (label === "Create from prompt") openModal("create-from-prompt");
    if (label === "New project") openModal("new-project");
    if (label === "Dashboard") {
      // Just reset to the main Summary tab inside the app
      setActiveTab("summary");
      return;
    }
    if (label === "Load sample" && projects?.[0]) setProjectId(projects[0].id);
  };

  return (
    <header className="sm-header">
      <div className="sm-header-inner">
        <div className="flex items-center gap-3">
          <div className="sm-header-logo-frame">
          <img
            src="header-logo.png"
            alt="Scriptus Maximus"
              className="h-9 w-auto object-contain"
          />
            <span className="sm-header-logo-wordmark">
              Scriptus&nbsp;Maximus
            </span>
          </div>
          <img
            src="/ui/ornaments/laurel-divider.svg"
            alt=""
            className="hidden h-6 opacity-70 lg:block"
          />
        </div>

        <div className="sm-header-actions">
          {ACTIONS.map((action) => (
            <Button
              key={action}
              onClick={() => onAction(action)}
              variant={
                action === "New project" ||
                action === "Create from prompt" ||
                action === "Dashboard"
                  ? "primary"
                  : "system"
              }
            >
              {action}
            </Button>
          ))}
        </div>

        <div className="sm-header-status-row">
          <div className="sm-status-pill">
            <span className="sm-status-pill-label">Project</span>
            <span className="sm-status-pill-value">{projectName}</span>
          </div>
          <div className="sm-status-pill sm-status-pill--aurelius">
            <img
              src="/ui/aurelius/aurelius-glyph.svg"
              alt=""
              className="h-3 w-3 opacity-90"
            />
            <span className="sm-status-pill-label">Save</span>
            <span className="sm-status-pill-value">Synced</span>
          </div>
          <div className="sm-status-pill sm-status-pill--drift">
            <img
              src="/ui/driftus/drift-sigil.svg"
              alt=""
              className="h-3 w-3 opacity-90"
            />
            <span className="sm-status-pill-label">Drift</span>
            <span className="sm-status-pill-value">
              {projectId ? "Monitoring" : "Idle"}
            </span>
          </div>
          <div className="sm-status-pill sm-status-pill--aurelius">
            <span className="sm-status-pill-label">AI</span>
            <span className="sm-status-pill-value">Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}
