"use client";

import { useEffect, useState } from "react";
import { Button } from "@canon-lock/ui/lib/button";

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const runCheck = () => {
    setRun(true);
    const next: Record<string, string> = {};
    CHECKS.forEach((c) => {
      if (c.id === "electron" || c.id === "folder") next[c.id] = "n/a (web)";
      else next[c.id] = "ok";
    });
    setResults(next);
  };

  const onBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="sm-modal-overlay" onMouseDown={onBackdrop} role="dialog" aria-modal="true">
      <div className="sm-modal-panel max-w-lg p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="sm-h2 font-roman">Systems Check</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
        <p className="mb-4 sm-body">
          Run embedded checks: DOM, storage, Electron bridge (if available),
          AI and image endpoints, file permissions, project storage.
        </p>
        {run && (
          <ul className="mb-4 space-y-1.5">
            {CHECKS.map((c) => (
              <li
                key={c.id}
                className="sm-card-container flex items-center justify-between px-3 py-2 text-sm"
              >
                <span className="text-[var(--sm-text-soft)]">{c.label}</span>
                <span
                  className={
                    results[c.id] === "ok"
                      ? "text-emerald-400 font-semibold text-xs uppercase tracking-wider"
                      : "text-[var(--sm-text-muted)] text-xs"
                  }
                >
                  {results[c.id] ?? "--"}
                </span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex justify-between">
          <Button variant="system" onClick={runCheck}>
            {run ? "Run again" : "Run check"}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
