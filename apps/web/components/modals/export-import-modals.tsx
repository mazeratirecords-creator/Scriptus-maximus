"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAppShellStore } from "@/stores/app-shell.store";
import { useProject } from "@/hooks/use-project";
import { getApiUrl } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@canon-lock/ui/lib/button";
import { Textarea } from "@canon-lock/ui/lib/input";

type ProjectExportPayloadV1 = {
  version: 1;
  exportedAt: string;
  project: unknown;
};

function sanitizeFilenameBase(input: string | undefined | null): string {
  const raw = (input ?? "").trim();
  if (!raw) return "project";
  const withoutControls = Array.from(raw)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return !(code >= 0 && code < 32) && code !== 127;
    })
    .join("");
  const cleaned = withoutControls
    .replace(/[\\/:*?"<>|]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned || "project";
}

async function readFileAsText(file: File): Promise<string> {
  return await file.text();
}

function ModalShell({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const closeModal = useAppShellStore((s) => s.closeModal);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal(id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, closeModal]);

  const onBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeModal(id);
  };

  return (
    <div
      className="sm-modal-overlay"
      onMouseDown={onBackdrop}
      role="dialog"
      aria-modal="true"
    >
      <div className="sm-modal-panel max-w-lg p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="sm-h2 font-roman">{title}</h2>
          <Button variant="ghost" size="sm" onClick={() => closeModal(id)}>
            Close
          </Button>
        </div>
        <p className="mb-4 sm-body">{description}</p>
        {children}
      </div>
    </div>
  );
}

export function ExportProjectModal() {
  const projectId = useAppShellStore((s) => s.projectId);
  const { data } = useProject(projectId);
  const [downloading, setDownloading] = useState(false);
  const closeModal = useAppShellStore((s) => s.closeModal);

  const onExport = async () => {
    if (!projectId) return;
    try {
      setDownloading(true);
      const res = await fetch(
        `${getApiUrl()}/api/projects/${encodeURIComponent(projectId)}/export`,
      );
      if (!res.ok) throw new Error("Export failed");
      const json = await res.json();
      const blob = new Blob([JSON.stringify(json, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const base = sanitizeFilenameBase(data?.name);
      a.download = `${base}.scriptus-project.json`;
      a.click();
      URL.revokeObjectURL(url);
      closeModal("export-project");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ModalShell
      id="export-project"
      title="Export Project"
      description="Export the current project as a portable JSON file."
    >
      <div className="space-y-3">
        <div className="sm-card-container p-3 text-xs text-[var(--sm-text-soft)]">
          This downloads a JSON file containing the project and all related
          entities. You can re-import it on any Scriptus Maximus instance.
        </div>
        <Button
          variant="primary"
          className="w-full justify-center"
          onClick={onExport}
          loading={downloading}
          disabled={!projectId}
        >
          {projectId ? "Download project export" : "Select a project first"}
        </Button>
      </div>
    </ModalShell>
  );
}

export function ImportProjectModal() {
  const [text, setText] = useState("");
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeModal = useAppShellStore((s) => s.closeModal);
  const setProjectId = useAppShellStore((s) => s.setProjectId);
  const setActiveTab = useAppShellStore((s) => s.setActiveTab);
  const qc = useQueryClient();

  const hasInput = useMemo(() => Boolean(text.trim()), [text]);

  const parsePayload = (): ProjectExportPayloadV1 | unknown => {
    return JSON.parse(text);
  };

  const loadFromFile = async (file: File) => {
    setError(null);
    setSuccess(null);
    const content = await readFileAsText(file);
    setText(content);
  };

  const onImport = async () => {
    if (!text.trim()) return;
    try {
      setError(null);
      setSuccess(null);
      setImporting(true);
      const payload = parsePayload();
      const res = await fetch(`${getApiUrl()}/api/projects/import`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as
        | null
        | {
            message?: string;
            error?: string;
            statusCode?: number;
            project?: { id: string; name: string };
          };
      if (!res.ok) {
        const msg = body?.message
          ? Array.isArray(body.message)
            ? body.message.join("\n")
            : String(body.message)
          : body?.error
            ? String(body.error)
            : `Import failed (${res.status})`;
        setError(msg);
        return;
      }

      const newProjectId = body?.project?.id;
      if (newProjectId) {
        await qc.invalidateQueries({ queryKey: ["projects"] });
        setProjectId(newProjectId);
        await qc.invalidateQueries({ queryKey: ["project", newProjectId] });
        setActiveTab("workspace");
        setSuccess(
          `Imported "${body?.project?.name ?? "project"}" successfully.`,
        );
      } else {
        await qc.invalidateQueries({ queryKey: ["projects"] });
        setSuccess("Import succeeded.");
      }

      closeModal("import-project");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Import failed. Please verify the JSON payload.",
      );
    } finally {
      setImporting(false);
    }
  };

  return (
    <ModalShell
      id="import-project"
      title="Import Project"
      description="Paste exported JSON or upload a file to import a project."
    >
      <div className="space-y-3">
        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
            {success}
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs text-[var(--sm-text-muted)]">
            Paste JSON or upload a{" "}
            <code className="text-[var(--sm-text-soft)]">
              .scriptus-project.json
            </code>{" "}
            file.
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload file
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,.scriptus-project.json,application/json"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                await loadFromFile(file);
              } catch (err) {
                setError(
                  err instanceof Error ? err.message : "Failed to read file.",
                );
              } finally {
                e.target.value = "";
              }
            }}
          />
        </div>
        <Textarea
          className="min-h-[180px] font-mono text-xs"
          placeholder="Paste project JSON here"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button
          variant="primary"
          className="w-full justify-center"
          onClick={onImport}
          loading={importing}
          disabled={!hasInput}
        >
          Import project
        </Button>
      </div>
    </ModalShell>
  );
}

export function ExportFolderModal() {
  return (
    <ModalShell
      id="export-folder"
      title="Export Folder"
      description="Export project assets and scripts to a local folder."
    >
      <div className="sm-card-container p-3 text-xs text-[var(--sm-text-soft)]">
        Folder-based export is currently only supported in the desktop Electron
        app, where Scriptus Maximus can write to the filesystem.
      </div>
    </ModalShell>
  );
}

export function ImportFolderModal() {
  return (
    <ModalShell
      id="import-folder"
      title="Import Folder"
      description="Import assets or scripts from a local folder."
    >
      <div className="sm-card-container p-3 text-xs text-[var(--sm-text-soft)]">
        Folder-based import is currently only supported in the desktop Electron
        app. Use project JSON import instead on the web.
      </div>
    </ModalShell>
  );
}
