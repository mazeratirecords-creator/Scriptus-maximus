"use client";

import { useState } from "react";

interface CreateFromPromptModalProps {
  onClose: () => void;
}

export function CreateFromPromptModal({ onClose }: CreateFromPromptModalProps) {
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Create from prompt</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>
        <p className="mb-4 text-sm text-neutral-400">
          Generate a project structure from an AI prompt. The AI will suggest storyline, characters, scenes, and tones.
        </p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="mb-4 w-full min-h-[200px] rounded-xl border border-white/10 bg-white/5 p-4 text-sm focus:border-white/20 focus:outline-none"
          placeholder="Paste or type your project prompt…"
        />
        {status && (
          <div className="mb-4 rounded-lg bg-white/5 px-3 py-2 text-sm text-neutral-300">
            {status}
          </div>
        )}
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => setStatus("Generating… (connect API to run)" )}
            className="rounded-xl bg-white/15 px-4 py-2 text-sm font-medium"
          >
            Generate project
          </button>
        </div>
      </div>
    </div>
  );
}
