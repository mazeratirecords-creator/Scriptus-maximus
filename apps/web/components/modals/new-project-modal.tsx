"use client";

import { useState } from "react";
import { useCreateProject } from "@/hooks/use-project-actions";
import { useAppShellStore } from "@/stores/app-shell.store";

interface NewProjectModalProps {
  onClose: () => void;
}

export function NewProjectModal({ onClose }: NewProjectModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const setProjectId = useAppShellStore((s) => s.setProjectId);
  const createProject = useCreateProject();

  const handleCreate = async () => {
    if (!name.trim()) return;
    try {
      const created = await createProject.mutateAsync({
        name: name.trim(),
        description: description.trim() || undefined,
      });
      const id = (created as { id?: string }).id;
      if (id) setProjectId(id);
      onClose();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">New project</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name (required)</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm focus:border-white/20 focus:outline-none"
              placeholder="Project name"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-sm focus:border-white/20 focus:outline-none"
              rows={3}
              placeholder="Brief description"
            />
          </div>
          <div className="text-xs text-neutral-500">
            Optional: genre, format type, tone preset, drift strictness (add in UI later).
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={!name.trim() || createProject.isPending}
            className="rounded-xl bg-white/15 px-4 py-2 text-sm font-medium disabled:opacity-50"
          >
            {createProject.isPending ? "Creating…" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
