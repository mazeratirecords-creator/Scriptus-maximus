"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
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

interface GlobalHeaderProps {
  onToggleSidebar?: () => void;
  sidebarOpen?: boolean;
}

export function GlobalHeader({ onToggleSidebar, sidebarOpen }: GlobalHeaderProps) {
  const projectId = useAppShellStore((s) => s.projectId);
  const setProjectId = useAppShellStore((s) => s.setProjectId);
  const openModal = useAppShellStore((s) => s.openModal);
  const setActiveTab = useAppShellStore((s) => s.setActiveTab);
  const { data: projects } = useProjects();
  const project = projects?.find((p) => p.id === projectId);
  const projectName = project?.name ?? "No project";

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        closeMenu();
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [menuOpen, closeMenu]);

  const onAction = (label: string) => {
    closeMenu();
    if (label === "Tutorial") openModal("tutorial");
    if (label === "Systems Check") openModal("systems-check");
    if (label === "Create from prompt") openModal("create-from-prompt");
    if (label === "New project") openModal("new-project");
    if (label === "Export") openModal("export-project");
    if (label === "Import") openModal("import-project");
    if (label === "Export folder") openModal("export-folder");
    if (label === "Import folder") openModal("import-folder");
    if (label === "Dashboard") {
      setActiveTab("summary");
      return;
    }
    if (label === "Load sample" && projects?.[0]) setProjectId(projects[0].id);
  };

  return (
    <header className="sm-header">
      <div className="sm-header-inner">
        {/* ── Left: Toggle + Logo with text ── */}
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <button
              type="button"
              onClick={onToggleSidebar}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--sm-text-muted)] transition hover:bg-[var(--sm-accent-gold-soft)] hover:text-[var(--sm-accent-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sm-accent-gold)]"
              aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className={`h-4 w-4 transition-transform duration-200 ${sidebarOpen ? "" : "rotate-180"}`}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
            </button>
          )}

          <button
            type="button"
            className="sm-header-logo-expanded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sm-accent-gold)]"
            onClick={() => openModal("about")}
            aria-label="About Scriptus Maximus"
            aria-haspopup="dialog"
          >
            <Image
              src="/assets/roman/logo/roman-crest.png"
              alt="Scriptus Maximus"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span className="font-roman text-xs font-semibold tracking-[0.18em] uppercase text-[rgba(248,243,232,0.9)]">
              Scriptus Maximus
            </span>
          </button>

          <img
            src="/ui/ornaments/laurel-divider.svg"
            alt=""
            className="hidden h-6 opacity-70 lg:block"
          />
        </div>

        {/* ── Center: Action buttons ── */}
        <div className="sm-header-actions">
          <Button
            variant="primary"
            type="button"
            onClick={() => onAction("New project")}
          >
            + New Project
          </Button>
          <Button
            variant="system"
            type="button"
            onClick={() => onAction("Create from prompt")}
            className="hidden sm:inline-flex"
          >
            + Create from prompt
          </Button>

          <div className="relative">
            <Button
              ref={triggerRef}
              type="button"
              variant="system"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
            >
              App Tools
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className={`-mr-0.5 h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </Button>

            {menuOpen && (
              <div
                ref={menuRef}
                className="sm-dropdown right-0 w-52"
                role="menu"
              >
                {APP_ACTIONS.map((action) => (
                  <button
                    key={action}
                    type="button"
                    role="menuitem"
                    className="sm-dropdown-item"
                    onClick={() => onAction(action)}
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Status badges + user avatar ── */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            className="sm-status-badge"
            onClick={() => setActiveTab("workspace")}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--sm-text-muted)]">
              Project:
            </span>
            <span className="font-medium text-[var(--sm-text-strong)]">
              {projectName}
            </span>
            <span className="text-[10px] text-[var(--sm-text-muted)]">
              (Saved 2m ago)
            </span>
          </button>

          <button
            type="button"
            className="sm-status-badge"
            onClick={() => setActiveTab("ai-assistant")}
          >
            <span className="sm-status-dot sm-status-dot--green" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--sm-text-muted)]">
              Drift AI:
            </span>
            <span className="font-medium text-[var(--sm-text-strong)]">
              {projectId ? "Ready" : "Idle"}
            </span>
            <span className="text-[10px] text-[var(--sm-text-muted)]">(v3.2)</span>
          </button>

          <div className="sm-user-avatar" aria-label="User avatar">
            BH
          </div>

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--sm-text-muted)] transition hover:bg-[var(--sm-accent-gold-soft)] hover:text-[var(--sm-accent-gold)]"
            onClick={() => openModal("about")}
            aria-label="Settings"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
