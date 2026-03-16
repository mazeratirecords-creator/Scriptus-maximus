"use client";

import { useAppShellStore } from "@/stores/app-shell.store";
import { useProjects } from "@/hooks/use-projects";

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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src="header-logo.png"
            alt="Scriptus Maximus"
            className="h-24 w-auto object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {ACTIONS.map((action) => (
            <button
              key={action}
              onClick={() => onAction(action)}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            >
              {action}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-neutral-400">
          <span>Project: {projectName}</span>
          <span>Save: Synced</span>
          <span>Drift: {projectId ? "Monitoring" : "Idle"}</span>
          <span>AI: Online</span>
        </div>
      </div>
    </header>
  );
}
