"use client";

import { useMemo, useRef, useState } from "react";
import { useAppShellStore } from "@/stores/app-shell.store";
import { useProject } from "@/hooks/use-project";
import { getApiUrl } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";

type ProjectExportPayloadV1 = {
  version: 1;
  exportedAt: string;
  project: unknown;
};

function sanitizeFilenameBase(input: string | undefined | null): string {
  const raw = (input ?? "").trim();
  if (!raw) return "project";
  // Replace reserved chars; remove control chars; collapse whitespace.
  const withoutControls = Array.from(raw)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return !(code >= 0 && code < 32) && code !== 127;
    })
    .join("");
  const cleaned = withoutControls.replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim();
  return cleaned || "project";
}

async function readFileAsText(file: File): Promise<string> {
  return await file.text();
}

interface SimpleModalProps {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

function SimpleModal({ id, title, description, children }: SimpleModalProps) {
  const closeModal = useAppShellStore((s) => s.closeModal);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={() => closeModal(id)}
            className="rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>
        <p className="mb-4 text-sm text-neutral-400">{description}</p>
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
    <SimpleModal
      id="export-project"
      title="Export Project"
      description="Export the current Scriptus Maximus project as a portable JSON file."
    >
      <div className="space-y-3">
        <div className="rounded-xl bg-white/5 p-3 text-xs text-neutral-300">
          This will download a JSON file containing the project record and
          related entities. You can later re-import it on this machine or
          another Scriptus Maximus instance.
        </div>
        <button
          onClick={onExport}
          disabled={!projectId || downloading}
          className="w-full rounded-xl bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20 disabled:opacity-40"
        >
          {downloading
            ? "Preparing export…"
            : projectId
              ? "Download project export"
              : "Select a project first"}
        </button>
      </div>
    </SimpleModal>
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
        | { message?: string; error?: string; statusCode?: number; project?: { id: string; name: string } };
      if (!res.ok) {
        const msg =
          body?.message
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
        setSuccess(`Imported "${body?.project?.name ?? "project"}" successfully.`);
      } else {
        await qc.invalidateQueries({ queryKey: ["projects"] });
        setSuccess("Import succeeded.");
      }

      closeModal("import-project");
    } catch (error) {
      console.error(error);
      setError(
        error instanceof Error
          ? error.message
          : "Import failed. Please verify the JSON payload.",
      );
    } finally {
      setImporting(false);
    }
  };

  return (
    <SimpleModal
      id="import-project"
      title="Import Project"
      description="Paste a previously exported Scriptus Maximus project JSON and import it into this workspace."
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
          <div className="text-xs text-neutral-400">
            Paste JSON or upload a <code className="text-neutral-200">.scriptus-project.json</code> file.
          </div>
          <button
            type="button"
            className="rounded-xl bg-white/10 px-3 py-1.5 text-xs hover:bg-white/15"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload file
          </button>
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
                  err instanceof Error
                    ? err.message
                    : "Failed to read file.",
                );
              } finally {
                // allow re-uploading the same file
                e.target.value = "";
              }
            }}
          />
        </div>
        <textarea
          className="h-48 w-full rounded-xl border border-white/10 bg-black/20 p-2 text-xs text-neutral-100"
          placeholder="Paste project JSON here"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={onImport}
          disabled={!hasInput || importing}
          className="w-full rounded-xl bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20 disabled:opacity-40"
        >
          {importing ? "Importing…" : "Import project"}
        </button>
      </div>
    </SimpleModal>
  );
}

export function ExportFolderModal() {
  return (
    <SimpleModal
      id="export-folder"
      title="Export Folder"
      description="Export project assets and scripts to a local folder."
    >
      <div className="rounded-xl bg-white/5 p-3 text-xs text-neutral-300">
        Folder-based export is currently only supported in the desktop
        Electron app, where Scriptus Maximus can write to the filesystem.
      </div>
    </SimpleModal>
  );
}

export function ImportFolderModal() {
  return (
    <SimpleModal
      id="import-folder"
      title="Import Folder"
      description="Import assets or scripts from a local folder."
    >
      <div className="rounded-xl bg-white/5 p-3 text-xs text-neutral-300">
        Folder-based import is currently only supported in the desktop
        Electron app. Use project JSON import instead on the web.
      </div>
    </SimpleModal>
  );
}

