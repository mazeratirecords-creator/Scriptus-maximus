"use client";

import Image from "next/image";
import { useAppShellStore } from "@/stores/app-shell.store";
import { useProjects } from "@/hooks/use-projects";
import { Button } from "@canon-lock/ui/lib/button";

const APP_ACTIONS = [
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
    if (label === "Export") openModal("export-project");
    if (label === "Import") openModal("import-project");
    if (label === "Export folder") openModal("export-folder");
    if (label === "Import folder") openModal("import-folder");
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
          <button
            type="button"
            className="sm-header-logo-frame text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            onClick={() => openModal("about")}
            aria-label="About Scriptus Maximus"
            aria-haspopup="dialog"
          >
            <Image
              src="/logo.png"
              alt="Scriptus Maximus logo"
              width={36}
              height={36}
              className="h-9 w-auto object-contain"
              priority
            />
            <img
              src="/header-logo.png"
              alt="Scriptus Maximus"
              className="hidden h-8 w-auto object-contain sm:block"
            />
          </button>
          <img
            src="/ui/ornaments/laurel-divider.svg"
            alt=""
            className="hidden h-6 opacity-70 lg:block"
          />
        </div>

        <div className="sm-header-actions">
          <Button
            variant="primary"
            type="button"
            onClick={() => onAction("New project")}
          >
            New project
          </Button>
          <Button
            variant="system"
            type="button"
            onClick={() => onAction("Create from prompt")}
          >
            Create from prompt
          </Button>
          <div className="relative">
            <details className="group">
              <summary className="list-none">
                <Button
                  type="button"
                  variant="system"
                  className="ml-1"
                >
                  App tools ▾
                </Button>
              </summary>
              <div className="absolute right-0 z-20 mt-2 w-52 rounded-xl border border-white/10 bg-neutral-900/95 p-2 shadow-xl backdrop-blur">
                <ul className="space-y-1 text-sm">
                  {APP_ACTIONS.map((action) => (
                    <li key={action}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-neutral-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        onClick={() => onAction(action)}
                      >
                        <span>{action}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </div>
        </div>

        <div className="sm-header-status-row">
          <button
            type="button"
            className="sm-status-pill"
            onClick={() => setActiveTab("workspace")}
          >
            <span className="sm-status-pill-label">Project</span>
            <span className="sm-status-pill-value">{projectName}</span>
          </button>
          <button
            type="button"
            className="sm-status-pill sm-status-pill--aurelius"
            onClick={() => setActiveTab("workspace")}
          >
            <img
              src="/ui/aurelius/aurelius-glyph.svg"
              alt=""
              className="h-3 w-3 opacity-90"
            />
            <span className="sm-status-pill-label">Save</span>
            <span className="sm-status-pill-value">Synced</span>
          </button>
          <button
            type="button"
            className="sm-status-pill sm-status-pill--drift"
            onClick={() => setActiveTab("ai-assistant")}
          >
            <img
              src="/ui/driftus/drift-sigil.svg"
              alt=""
              className="h-3 w-3 opacity-90"
            />
            <span className="sm-status-pill-label">Drift</span>
            <span className="sm-status-pill-value">
              {projectId ? "Monitoring" : "Idle"}
            </span>
          </button>
          <button
            type="button"
            className="sm-status-pill sm-status-pill--aurelius"
            onClick={() => setActiveTab("ai-assistant")}
          >
            <span className="sm-status-pill-label">AI</span>
            <span className="sm-status-pill-value">Online</span>
          </button>
        </div>
      </div>
    </header>
  );
}
