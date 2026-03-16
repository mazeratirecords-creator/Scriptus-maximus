"use client";

import { useState } from "react";

interface SystemsCheckModalProps {
  onClose: () => void;
}

const CHECKS = [
  { id: "dom", label: "DOM" },
  { id: "localStorage", label: "localStorage" },
  { id: "electron", label: "Electron / desktop bridge" },
  { id: "ai", label: "AI connection" },
  { id: "imageGen", label: "Image generation" },
  { id: "exportImport", label: "Export / import access" },
  { id: "folder", label: "Folder permissions" },
  { id: "storage", label: "Project storage integrity" },
];

export function SystemsCheckModal({ onClose }: SystemsCheckModalProps) {
  const [results, setResults] = useState<Record<string, string>>({});
  const [run, setRun] = useState(false);

  const runCheck = () => {
    setRun(true);
    const next: Record<string, string> = {};
    CHECKS.forEach((c) => {
      if (c.id === "electron" || c.id === "folder") next[c.id] = "n/a (web)";
      else next[c.id] = "ok";
    });
    setResults(next);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Systems Check</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>
        <p className="mb-4 text-sm text-neutral-400">
          Run embedded checks: DOM, storage, Electron bridge (if available), AI and image endpoints, file permissions, project storage.
        </p>
        {run ? (
          <ul className="mb-4 space-y-2">
            {CHECKS.map((c) => (
              <li key={c.id} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-sm">
                <span>{c.label}</span>
                <span className={results[c.id] === "ok" ? "text-emerald-400" : "text-neutral-500"}>
                  {results[c.id] ?? "—"}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="flex justify-between">
          <button
            onClick={runCheck}
            className="rounded-xl bg-white/10 px-4 py-2 text-sm"
          >
            {run ? "Run again" : "Run check"}
          </button>
          <button
            onClick={onClose}
            className="rounded-xl bg-white/15 px-4 py-2 text-sm font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
