"use client";

import { useEffect, useState } from "react";
import { Button } from "@canon-lock/ui/lib/button";
import { Textarea } from "@canon-lock/ui/lib/input";

interface CreateFromPromptModalProps {
  onClose: () => void;
}

export function CreateFromPromptModal({ onClose }: CreateFromPromptModalProps) {
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const onBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="sm-modal-overlay" onMouseDown={onBackdrop} role="dialog" aria-modal="true">
      <div className="sm-modal-panel max-w-2xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="sm-h2 font-roman">Create from prompt</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
        <p className="mb-4 sm-body">
          Generate a project structure from an AI prompt. The AI will suggest
          storyline, characters, scenes, and tones.
        </p>
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="mb-4 min-h-[200px]"
          placeholder="Paste or type your project prompt..."
        />
        {status && (
          <div className="mb-4 sm-card-container px-3 py-2 text-sm text-[var(--sm-text-soft)]">
            {status}
          </div>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => setStatus("Generating... (connect API to run)")}
            disabled={!prompt.trim()}
          >
            Generate project
          </Button>
        </div>
      </div>
    </div>
  );
}
